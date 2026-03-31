import { computed, reactive, ref } from 'vue';
import type { RoomDetail, RoomParticipantInfo } from '@/components/interview/types';
import { api } from '@/utils/user';
import { mediaService } from '@/components/interview/MediaService';
import MediasoupSocketClient from '@/utils/mediasoupSocket';

type ParticipantRole = 'interviewer' | 'interviewee';

export const useRoomManager = (serverUrl: string, router: { push: (path: string) => void }) => {
  const currentRoom = ref<RoomDetail | null>(null);
  const participants = ref<RoomParticipantInfo[]>([]);
  const myRole = ref<ParticipantRole | null>(null);
  const currentUsername = ref<string>('我');
  const currentUserId = ref<number>(0);
  const localStream = ref<MediaStream | null>(null);
  const remoteStreams = reactive(new Map<string, MediaStream>());
  const remoteStreamsVersion = ref(0);
  const remoteStreamEntries = computed(() => {
    remoteStreamsVersion.value;
    return Array.from(remoteStreams.entries());
  });
  const remoteStreamNames = reactive(new Map<string, string>());
  const screenShareStream = ref<MediaStream | null>(null);
  const remoteScreenShareStream = ref<MediaStream | null>(null);
  const showScreenShareDialog = ref(false);
  const logs = ref<Array<{ time: string; message: string; type: 'info' | 'success' | 'error' | 'warn' }>>([]);
  const socketClient = ref<MediasoupSocketClient | null>(null);
  const isConnecting = ref(false);
  const isDisconnecting = ref(false);
  const roomInfoTimer = ref<number | null>(null);
  const roomStartTime = ref<string | null>(null);
  const producerPeers = new Map<string, string>();
  const pendingProducers = new Map<string, { producerId: string; kind: 'audio' | 'video' | 'screen'; peerId: string }>();
  let flushPendingProducers: (() => Promise<void>) | null = null;

  const addLog = (message: string, type: 'info' | 'success' | 'error' | 'warn' = 'info') => {
    const now = new Date();
    const time = `${now.getHours().toString().padStart(2, '0')}:${now
      .getMinutes()
      .toString()
      .padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    logs.value.unshift({ time, message, type });
    if (logs.value.length > 50) {
      logs.value = logs.value.slice(0, 50);
    }
    console.debug('[RoomManager]', message);
  };

  const clearLogs = () => {
    logs.value = [];
  };

  const sendMessage = (message: string) => {
    addLog(`我: ${message}`, 'info');
  };

  const getUserIdFromStorage = (): number => {
    const storedUser = localStorage.getItem('user-store');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        const user = parsed?.user;
        if (user?.id) return user.id;
      } catch {
        return 0;
      }
    }
    const legacyUser = localStorage.getItem('user');
    if (!legacyUser) return 0;
    try {
      const user = JSON.parse(legacyUser);
      return user.id || 0;
    } catch {
      return 0;
    }
  };

  const parseUserIdFromPeerId = (peerId: string): number => {
    const match = peerId.match(/peer-(\d+)-/);
    if (match && match[1]) return Number(match[1]);
    return Number(peerId) || 0;
  };

  const resolveDisplayNameByPeerId = (peerId: string): string => {
    const userId = parseUserIdFromPeerId(peerId);
    if (!currentRoom.value || !userId) return '对方';
    const participant = currentRoom.value.participants.find((p) => p.user_id === userId);
    return participant?.username || `用户${userId}`;
  };

  const refreshRemoteStreamNames = () => {
    producerPeers.forEach((peerId, producerId) => {
      remoteStreamNames.set(producerId, resolveDisplayNameByPeerId(peerId));
    });
  };

  const setRemoteStream = (producerId: string, stream: MediaStream) => {
    remoteStreams.set(producerId, stream);
    remoteStreamsVersion.value += 1;
    console.debug('[RoomManager] setRemoteStream', {
      producerId,
      streamId: stream.id,
      videoTracks: stream.getVideoTracks().length,
      audioTracks: stream.getAudioTracks().length,
      version: remoteStreamsVersion.value,
    });
  };

  const deleteRemoteStream = (producerId: string) => {
    const deleted = remoteStreams.delete(producerId);
    if (deleted) {
      remoteStreamsVersion.value += 1;
      console.debug('[RoomManager] deleteRemoteStream', {
        producerId,
        version: remoteStreamsVersion.value,
      });
    }
  };

  const clearRemoteStreams = () => {
    if (remoteStreams.size > 0) {
      remoteStreams.clear();
      remoteStreamsVersion.value += 1;
      console.debug('[RoomManager] clearRemoteStreams', {
        version: remoteStreamsVersion.value,
      });
    }
  };

  const identifyCurrentUserFromRoom = () => {
    if (!currentRoom.value) return 0;
    const storageId = getUserIdFromStorage();
    if (storageId) {
      currentUserId.value = storageId;
      const participant = currentRoom.value.participants.find((p) => p.user_id === storageId);
      currentUsername.value = participant?.username || '我';
      return storageId;
    }
    const myParticipant = currentRoom.value.participants.find(
      (p) => p.role === currentRoom.value?.my_role
    );
    if (myParticipant) {
      currentUserId.value = myParticipant.user_id;
      currentUsername.value = myParticipant.username || '我';
      return myParticipant.user_id;
    }
    return 0;
  };

  const loadRoomInfo = async (roomId: string) => {
    try {
      const response = await api.get(`/room/${roomId}`);
      if (response.data.success) {
        if (response.data.data?.status === 'ended') {
          await handleRoomEnded('会议已结束');
          return;
        }
        console.debug('[RoomManager] loadRoomInfo', {
          roomId,
          participants: response.data.data?.participants?.length,
          status: response.data.data?.status,
          isScreenSharing: response.data.data?.is_screen_sharing,
        });
        const nextRoom = response.data.data as RoomDetail;
        if (screenShareStream.value && currentUserId.value) {
          nextRoom.is_screen_sharing = true;
          nextRoom.screen_sharer_id = currentUserId.value;
        }
        currentRoom.value = nextRoom;
        myRole.value = response.data.data.my_role || null;
        participants.value = response.data.data.participants;
        identifyCurrentUserFromRoom();
        refreshRemoteStreamNames();
        addLog(`成功加载房间信息: ${response.data.data.room_name || roomId}`, 'success');
      } else {
        throw new Error(response.data.message || '获取房间信息失败');
      }
    } catch (error) {
      const message =
        (error as { response?: { data?: { detail?: string } } })?.response?.data?.detail ||
        (error as Error).message ||
        '获取房间信息失败';
      addLog(`加载房间信息失败: ${message}`, 'error');
      if (message.includes('房间不存在') || message.includes('面试已结束')) {
        await handleRoomEnded(message);
      }
    }
  };

  const handleRoomEnded = async (message: string) => {
    if (isDisconnecting.value) return;
    addLog(message, 'warn');
    await disconnectMedia();
  };

  const startRoomInfoPolling = () => {
    if (roomInfoTimer.value) return;
    console.debug('[RoomManager] startRoomInfoPolling');
    roomInfoTimer.value = window.setInterval(() => {
      if (currentRoom.value) {
        loadRoomInfo(currentRoom.value.room_id);
      }
    }, 3000);
  };

  const stopRoomInfoPolling = () => {
    if (roomInfoTimer.value) {
      window.clearInterval(roomInfoTimer.value);
      roomInfoTimer.value = null;
      console.debug('[RoomManager] stopRoomInfoPolling');
    }
  };

  const updateParticipantPeerId = (peerId: string) => {
    if (!currentRoom.value) return;
    const userId = parseUserIdFromPeerId(peerId) || currentUserId.value;
    const myParticipant = currentRoom.value.participants.find((p) => p.user_id === userId);
    if (myParticipant) {
      myParticipant.peer_id = peerId;
      participants.value = currentRoom.value.participants.filter(
        (p) => p.user_id !== currentUserId.value
      );
    }
  };

  const isCurrentUserScreenSharing = computed(() => {
    if (!currentRoom.value) return false;
    return (
      currentRoom.value.is_screen_sharing &&
      currentRoom.value.screen_sharer_id === currentUserId.value
    );
  });

  const isRemoteScreenSharing = computed(() => {
    if (!currentRoom.value) return false;
    return (
      currentRoom.value.is_screen_sharing &&
      currentRoom.value.screen_sharer_id !== currentUserId.value
    );
  });

  const remoteScreenSharerName = computed(() => {
    const room = currentRoom.value;
    if (!room || !room.screen_sharer_id) return '';
    const sharer = room.participants.find((p) => p.user_id === room.screen_sharer_id);
    return sharer?.username || '对方';
  });

  const allParticipants = computed(() => {
    if (!currentRoom.value) return [];
    return currentRoom.value.participants;
  });

  const setProducerPeer = (producerId: string, peerId: string) => {
    producerPeers.set(producerId, peerId);
    remoteStreamNames.set(producerId, resolveDisplayNameByPeerId(peerId));
  };

  const clearProducer = (producerId: string) => {
    producerPeers.delete(producerId);
    remoteStreamNames.delete(producerId);
    deleteRemoteStream(producerId);
  };

  const setupSocketListeners = (myPeerId: string) => {
    if (!socketClient.value) return;
    const creatingConsumers = new Set<string>();
    const createdConsumers = new Set<string>();

    socketClient.value.onUserJoined(async (data) => {
      addLog(`用户 ${data.peerId} 加入了房间`, 'info');
      console.debug('[RoomManager] onUserJoined', data);
      await loadRoomInfo(currentRoom.value?.room_id || '');
    });

    socketClient.value.onUserLeft(async (data) => {
      addLog(`用户 ${data.peerId} 离开了房间`, 'info');
      console.debug('[RoomManager] onUserLeft', data);
      for (const [producerId, peerId] of producerPeers.entries()) {
        if (peerId === data.peerId) {
          clearProducer(producerId);
          createdConsumers.delete(producerId);
          creatingConsumers.delete(producerId);
        }
      }
      await loadRoomInfo(currentRoom.value?.room_id || '');
    });

    socketClient.value.onServerLog((data) => {
      addLog(`[后端] ${data.message}`, data.type);
    });

    const createConsumerSafely = async (
      producerId: string,
      kind: 'audio' | 'video' | 'screen',
      peerId: string
    ) => {
      if (createdConsumers.has(producerId) || creatingConsumers.has(producerId)) {
        return null;
      }
      creatingConsumers.add(producerId);
      try {
        if (!currentRoom.value) return null;
        const remoteStreamData = await mediaService.createConsumer(
          producerId,
          kind,
          currentRoom.value.room_id,
          myPeerId
        );
        creatingConsumers.delete(producerId);
        createdConsumers.add(producerId);
        return remoteStreamData;
      } catch (error) {
        creatingConsumers.delete(producerId);
        throw error;
      }
    };

    const handleProducer = async (producerId: string, kind: 'audio' | 'video' | 'screen', peerId: string) => {
      if (peerId === myPeerId) {
        return;
      }
      setProducerPeer(producerId, peerId);
      try {
        const remoteStreamData = await createConsumerSafely(
          producerId,
          kind,
          peerId
        );
        if (remoteStreamData) {
          if (kind === 'video') {
            setRemoteStream(producerId, remoteStreamData);
            addLog('已接收对方视频流', 'success');
          } else if (kind === 'audio') {
            addLog('已接收对方音频流', 'success');
          } else if (kind === 'screen') {
            remoteScreenShareStream.value = remoteStreamData;
            addLog('已接收对方屏幕共享', 'success');
          }
        }
      } catch (error) {
        addLog(`创建消费者失败: ${(error as Error).message || error}`, 'error');
      }
    };

    const enqueueProducer = (producerId: string, kind: 'audio' | 'video' | 'screen', peerId: string) => {
      if (producerId && !pendingProducers.has(producerId)) {
        pendingProducers.set(producerId, { producerId, kind, peerId });
      }
    };

    flushPendingProducers = async () => {
      if (!mediaService.getRecvTransport()) {
        return;
      }
      if (pendingProducers.size === 0) {
        return;
      }
      const items = Array.from(pendingProducers.values());
      pendingProducers.clear();
      for (const item of items) {
        await handleProducer(item.producerId, item.kind, item.peerId);
      }
    };

    socketClient.value.onRoomInfo(async (data) => {
      console.debug('[RoomManager] onRoomInfo', {
        roomId: data.roomId,
        peers: data.peers?.length,
        producers: data.producers?.length,
      });
      if (!data.producers || data.producers.length === 0) {
        return;
      }
      addLog(`房间内有 ${data.producers.length} 个媒体流`, 'info');
      if (!mediaService.getRecvTransport()) {
        for (const producer of data.producers) {
          if (producer.peerId !== myPeerId) {
            enqueueProducer(producer.producerId, producer.kind, producer.peerId);
          }
        }
        addLog('接收传输未就绪，稍后将补拉已有媒体流', 'warn');
        return;
      }
      for (const producer of data.producers) {
        await handleProducer(producer.producerId, producer.kind, producer.peerId);
      }
    });

    socketClient.value.onNewProducer(async (data) => {
      addLog(`用户 ${data.peerId} 开始发送 ${data.kind} 流`, 'info');
      console.debug('[RoomManager] onNewProducer', data);
      if (!mediaService.getRecvTransport()) {
        enqueueProducer(data.producerId, data.kind, data.peerId);
        return;
      }
      await handleProducer(data.producerId, data.kind, data.peerId);
    });

    socketClient.value.onProducerClosed((data) => {
      addLog(`用户 ${data.peerId} 停止发送流`, 'info');
      console.debug('[RoomManager] onProducerClosed', data);
      clearProducer(data.producerId);
      createdConsumers.delete(data.producerId);
      creatingConsumers.delete(data.producerId);
    });

    socketClient.value.onNewConsumer((data) => {
      addLog(`消费者已创建: ${data.kind}`, 'info');
      console.debug('[RoomManager] onNewConsumer', data);
      socketClient.value?.notifyConsumerCreated(data.consumerId, data.producerId, data.kind);
    });

    socketClient.value.onConsumerClosed((data) => {
      addLog(`停止接收用户 ${data.peerId} 的流`, 'info');
      console.debug('[RoomManager] onConsumerClosed', data);
      clearProducer(data.producerId);
    });

    socketClient.value.onScreenShareStarted(async (data) => {
      addLog(`用户 ${data.peerId} 开始屏幕共享`, 'info');
      if (currentRoom.value) {
        currentRoom.value.is_screen_sharing = true;
        currentRoom.value.screen_sharer_id = parseUserIdFromPeerId(data.peerId) || undefined;
      }
      try {
        if (!currentRoom.value) throw new Error('Room information not available');
        const screenShareStreamData = await mediaService.createConsumer(
          data.producerId,
          'screen',
          currentRoom.value.room_id,
          myPeerId
        );
        if (screenShareStreamData) {
          remoteScreenShareStream.value = screenShareStreamData;
        }
      } catch (error) {
        addLog(`创建屏幕共享消费者失败: ${(error as Error).message || error}`, 'error');
      }
    });

    socketClient.value.onScreenShareStopped((data) => {
      addLog(`用户 ${data.peerId} 停止屏幕共享`, 'info');
      if (currentRoom.value) {
        currentRoom.value.is_screen_sharing = false;
        currentRoom.value.screen_sharer_id = undefined;
      }
      remoteScreenShareStream.value = null;
    });
  };

  const connectMedia = async () => {
    if (!currentRoom.value || isConnecting.value) return;
    isConnecting.value = true;
    roomStartTime.value = new Date().toISOString();
    try {
      await mediaService.initialize();
      const userId = currentUserId.value || getUserIdFromStorage() || 0;
      const peerId = `peer-${userId}-${Date.now()}`;
      console.debug('[RoomManager] connectMedia', { roomId: currentRoom.value.room_id, userId, peerId });
      socketClient.value = new MediasoupSocketClient(serverUrl);
      await socketClient.value.connect({
        roomId: currentRoom.value.room_id,
        userId: userId,
        peerId: peerId,
        verifyRoom: true,
        autoJoin: false,
      });
      setupSocketListeners(peerId);
      socketClient.value.joinRoom(currentRoom.value.room_id, peerId);
      updateParticipantPeerId(peerId);
      mediaService.setProducerCreatedCallback((producerId, kind) => {
        console.debug('[RoomManager] producerCreated', { producerId, kind });
        socketClient.value?.notifyProducerCreated(producerId, kind);
      });
      await mediaService.createSendTransport(currentRoom.value.room_id, peerId);
      await mediaService.createRecvTransport(currentRoom.value.room_id, peerId);
      if (flushPendingProducers) {
        await flushPendingProducers();
      }
      await mediaService.startAudio();
      await mediaService.startVideo();
      localStream.value = mediaService.getLocalStream();
      startRoomInfoPolling();
      addLog('媒体连接成功', 'success');
    } catch (error) {
      addLog(`连接失败: ${(error as Error).message || error}`, 'error');
    } finally {
      isConnecting.value = false;
    }
  };

  const disconnectMedia = async () => {
    if (isDisconnecting.value) return;
    isDisconnecting.value = true;
    try {
      stopRoomInfoPolling();
      if (isCurrentUserScreenSharing.value && currentRoom.value) {
        await stopScreenShare();
      }
      if (currentRoom.value) {
        try {
          await api.post('/room/leave', { room_id: currentRoom.value.room_id });
        } catch {
          addLog('离开房间失败', 'error');
        }
      }
      console.debug('[RoomManager] disconnectMedia', { roomId: currentRoom.value?.room_id });
      socketClient.value?.disconnect();
      socketClient.value = null;
      await mediaService.closeAll();
      localStream.value = null;
      screenShareStream.value = null;
      remoteScreenShareStream.value = null;
      clearRemoteStreams();
      remoteStreamNames.clear();
      producerPeers.clear();
      roomStartTime.value = null;
      router.push('/interview/room-manager');
    } finally {
      isDisconnecting.value = false;
    }
  };

  const toggleAudio = async () => {
    try {
      const producer = mediaService.getAudioProducer();
      await mediaService.toggleAudio();
      if (!mediaService.hasAudio() && producer) {
        socketClient.value?.notifyProducerClosed(producer.id);
      }
      addLog(mediaService.hasAudio() ? '麦克风已打开' : '麦克风已关闭', 'info');
      if (currentRoom.value) {
        await api.post(`/room/${currentRoom.value.room_id}/update-media-status`, null, {
          params: {
            has_camera: mediaService.hasVideo(),
            has_microphone: mediaService.hasAudio(),
          },
        });
      }
    } catch (error) {
      addLog(`操作失败: ${(error as Error).message || error}`, 'error');
    }
  };

  const toggleVideo = async () => {
    try {
      const producer = mediaService.getVideoProducer();
      await mediaService.toggleVideo();
      if (!mediaService.hasVideo() && producer) {
        socketClient.value?.notifyProducerClosed(producer.id);
      }
      addLog(mediaService.hasVideo() ? '摄像头已打开' : '摄像头已关闭', 'info');
      if (currentRoom.value) {
        await api.post(`/room/${currentRoom.value.room_id}/update-media-status`, null, {
          params: {
            has_camera: mediaService.hasVideo(),
            has_microphone: mediaService.hasAudio(),
          },
        });
      }
    } catch (error) {
      addLog(`操作失败: ${(error as Error).message || error}`, 'error');
    }
  };

  const toggleScreenShare = () => {
    if (isCurrentUserScreenSharing.value) {
      stopScreenShare();
    } else {
      showScreenShareDialog.value = true;
    }
  };

  const startScreenShare = async (_type: 'screen' | 'window') => {
    showScreenShareDialog.value = false;
    try {
      const screenProducer = await mediaService.startScreenShare();
      if (!screenProducer) {
        throw new Error('Screen share producer creation failed');
      }
      screenShareStream.value = mediaService.getScreenShareStream();
      if (currentRoom.value) {
        currentRoom.value.is_screen_sharing = true;
        currentRoom.value.screen_sharer_id = currentUserId.value;
      }
      const producerId = mediaService.getScreenProducerId();
      if (producerId) {
        socketClient.value?.notifyScreenShareStarted(producerId);
      }
      addLog('屏幕共享已开始', 'success');
    } catch (error) {
      addLog(`屏幕共享失败: ${(error as Error).message || error}`, 'error');
    }
  };

  const stopScreenShare = async () => {
    try {
      await mediaService.stopScreenShare();
      screenShareStream.value = null;
      if (currentRoom.value) {
        currentRoom.value.is_screen_sharing = false;
        currentRoom.value.screen_sharer_id = undefined;
      }
      socketClient.value?.notifyScreenShareStopped();
      addLog('屏幕共享已停止', 'info');
    } catch (error) {
      addLog(`停止屏幕共享失败: ${(error as Error).message || error}`, 'error');
    }
  };

  const cancelScreenShare = () => {
    showScreenShareDialog.value = false;
  };

  const endMeeting = async () => {
    if (!currentRoom.value) return;
    if (!confirm('确定要结束会议吗？所有参与者将被移出房间。')) {
      return;
    }
    try {
      addLog('正在结束会议...', 'info');
      const recordPayload = {
        candidate_name: currentRoom.value?.title || '面试',
        position: currentRoom.value?.title || '面试',
        start_time: roomStartTime.value,
        end_time: new Date().toISOString()
      };
      const response = await api.delete(`/room/${currentRoom.value.room_id}`, { data: recordPayload });
      if (response.data.success) {
        addLog('会议已结束', 'success');
        await disconnectMedia();

        // 从响应中获取面试记录ID
        const createdRecordId = response.data.record_id;

        // 跳转到Dashboard，带上reviewId参数让Dashboard自动弹出评价窗口
        if (createdRecordId) {
          addLog('真实面试记录已创建', 'success');
          router.push({ path: '/interview/dashboard', query: { reviewId: String(createdRecordId) } });
        } else {
          router.push('/interview/dashboard');
        }
      } else {
        addLog(response.data.message || '结束会议失败', 'error');
      }
    } catch {
      addLog('结束会议失败', 'error');
    }
  };

  const enterRoom = async (roomId: string) => {
    await loadRoomInfo(roomId);
    await connectMedia();
  };

  const dispose = async () => {
    socketClient.value?.disconnect();
    await mediaService.closeAll();
  };

  return {
    currentRoom,
    participants,
    myRole,
    currentUsername,
    currentUserId,
    localStream,
    remoteStreams,
    remoteStreamEntries,
    remoteStreamNames,
    screenShareStream,
    remoteScreenShareStream,
    showScreenShareDialog,
    logs,
    isCurrentUserScreenSharing,
    isRemoteScreenSharing,
    remoteScreenSharerName,
    allParticipants,
    addLog,
    clearLogs,
    sendMessage,
    loadRoomInfo,
    connectMedia,
    disconnectMedia,
    toggleAudio,
    toggleVideo,
    toggleScreenShare,
    startScreenShare,
    stopScreenShare,
    cancelScreenShare,
    endMeeting,
    enterRoom,
    dispose,
  };
};

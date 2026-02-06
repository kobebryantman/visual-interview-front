<template>
  <div class="interview-room">
    <!-- 中间：视频区域 -->
    <div class="center-panel">
      <!-- 视频区域组件 -->
      <VideoArea 
        :currentRoom="currentRoom" 
        :isRemoteScreenSharing="isRemoteScreenSharing" 
        :isCurrentUserScreenSharing="isCurrentUserScreenSharing"
        :remoteScreenSharerName="remoteScreenSharerNameComputed"
        :remoteUsername="remoteUsernameComputed"
        :mediaStream="localStream"
        :remoteStream="remoteStream"
        :screenShareStream="screenShareStream"
        :remoteScreenShareStream="remoteScreenShareStream"
        @watch-screen-share="watchScreenShare"
        @stop-watching-screen="stopWatchingScreen"
      />

      <!-- 控制栏组件 -->
      <ControlBar 
        :currentRoom="currentRoom" 
        :isRemoteScreenSharing="isRemoteScreenSharing" 
        :isCurrentUserScreenSharing="isCurrentUserScreenSharing"
        @toggle-audio="toggleAudio"
        @toggle-video="toggleVideo"
        @toggle-screen-share="toggleScreenShare"
        @end-meeting="endMeeting"
        @leave-meeting="disconnectMedia"
      />
    </div>

    <!-- 右侧：参与者列表和日志 -->
    <div class="right-panel">
      <!-- 参与者列表组件 -->
      <ParticipantsList 
        :currentRoom="currentRoom" 
        :participants="allParticipants"
      />

      <!-- 事件日志组件 -->
      <EventLog 
        :logs="logs" 
        :currentUserId="getCurrentUserId()"
        :currentUsername="currentUsername"
        @clear-logs="clearLogs"
        @send-message="sendMessage"
      />
    </div>

    <!-- 屏幕共享对话框 -->
    <ScreenShareDialog 
      :visible="showScreenShareDialog"
      @start-screen-share="startScreenShare"
      @cancel="cancelScreenShare"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, onUnmounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { mediaService } from "@/components/interview/MediaService";
import MediasoupSocketClient from "@/utils/mediasoupSocket";
import { api } from "@/utils/user";
import { mediasoupService } from "@/utils/mediasoupApi";

// 导入子组件
import VideoArea from "@/components/interview/VideoArea.vue";
import ControlBar from "@/components/interview/ControlBar.vue";
import ParticipantsList from "@/components/interview/ParticipantsList.vue";
import EventLog from "@/components/interview/EventLog.vue";
import ScreenShareDialog from "@/components/interview/ScreenShareDialog.vue";

// 导入类型
import type { RoomDetail, RoomParticipantInfo } from "@/components/interview/types";

type ParticipantRole = "interviewer" | "interviewee";

const route = useRoute();
const router = useRouter();

// ==================== 响应式数据 ====================
const currentRoom = ref<RoomDetail | null>(null);
const participants = ref<RoomParticipantInfo[]>([]);
const myRole = ref<ParticipantRole | null>(null);
const currentUsername = ref<string>("我");

// 视频流
const localStream = ref<MediaStream | null>(null);
const remoteStream = ref<MediaStream | null>(null);
const screenShareStream = ref<MediaStream | null>(null);
const remoteScreenShareStream = ref<MediaStream | null>(null);

// 监听 remoteStream 变化（用于调试）
watch(remoteStream, (newVal, oldVal) => {
  console.log('🔍 [DEBUG WATCH] remoteStream changed:');
  console.log('  old:', oldVal?.id || oldVal);
  console.log('  new:', newVal?.id || newVal);
  console.log('  has video tracks:', newVal?.getVideoTracks().length);
  console.log('  video tracks enabled:', newVal?.getVideoTracks().map(t => t.enabled));
}, { immediate: true });

// 屏幕共享状态
const showScreenShareDialog = ref(false);

// 计算属性：当前用户是否正在屏幕共享
const isCurrentUserScreenSharing = computed(() => {
  if (!currentRoom.value) return false;
  const currentUserId = getCurrentUserId();
  return currentRoom.value.is_screen_sharing && 
         currentRoom.value.screen_sharer_id === currentUserId;
});

// 计算属性：是否有远程用户正在屏幕共享
const isRemoteScreenSharing = computed(() => {
  if (!currentRoom.value) return false;
  const currentUserId = getCurrentUserId();
  return currentRoom.value.is_screen_sharing && 
         currentRoom.value.screen_sharer_id !== currentUserId;
});

// 计算属性：远程屏幕共享者名称
const remoteScreenSharerNameComputed = computed(() => {
  const room = currentRoom.value;
  if (!room || !room.screen_sharer_id) return "";
  const sharer = room.participants.find(
    (p) => p.user_id === room.screen_sharer_id
  );
  return sharer?.username || "对方";
});

// 计算属性：对方的名字
const remoteUsernameComputed = computed(() => {
  const room = currentRoom.value;
  if (!room) return "对方";
  const currentUserId = getCurrentUserId();
  const otherParticipant = room.participants.find(
    (p) => p.user_id !== currentUserId
  );
  return otherParticipant?.username || "对方";
});

// 计算属性：所有参与者（包括自己）
const allParticipants = computed(() => {
  if (!currentRoom.value) return [];
  return currentRoom.value.participants;
});

// 日志
const logs = ref<Array<{ time: string; message: string; type: "info" | "success" | "error" | "warn" }>>([]);

// 管理器
const socketClient = ref<MediasoupSocketClient | null>(null);

// ==================== 方法 ====================

const addLog = (message: string, type: "info" | "success" | "error" | "warn" = "info") => {
  const now = new Date();
  const time = `${now.getHours().toString().padStart(2, "0")}:${now
    .getMinutes()
    .toString().padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}`;

  logs.value.unshift({ time, message, type });

  if (logs.value.length > 50) {
    logs.value = logs.value.slice(0, 50);
  }
};

const clearLogs = () => {
  logs.value = [];
};

const sendMessage = (message: string) => {
  addLog(`我: ${message}`, "info");
  // 这里可以添加发送消息到后端的逻辑
};

const currentUserId = ref<number>(0);

const getCurrentUserId = (): number => {
  return currentUserId.value;
};

// 获取房间信息
const loadRoomInfo = async () => {
  const roomId = route.params.id as string;
  try {
    const response = await api.get(`/room/${roomId}`);
    if (response.data.success) {
      currentRoom.value = response.data.data;
      myRole.value = response.data.data.my_role || null;
      participants.value = response.data.data.participants;
      
      // 确定当前用户
      identifyCurrentUserFromRoom();
      
      addLog(`成功加载房间信息: ${response.data.data.room_name || roomId}`, "success");
    } else {
      throw new Error(response.data.message || "获取房间信息失败");
    }
  } catch (error) {
    addLog(`加载房间信息失败: ${(error as Error).message || error}`, "error");
  }
};

// 获取房间信息并为已存在的 producers 创建 consumers
const fetchRoomAndCreateConsumers = async (myPeerId: string) => {
  if (!currentRoom.value) return;
  
  try {
    console.log('🔍 [DEBUG] Fetching room info for existing producers...');
    const response = await mediasoupService.getRoomInfo(currentRoom.value.room_id);
    console.log('🔍 [DEBUG] Room info response:', response);
    
    if (response?.data?.success && response.data.data?.producers) {
      const producers = response.data.data.producers;
      console.log('🔍 [DEBUG] Existing producers from API:', producers);
      
      if (producers.length === 0) {
        console.log('🔍 [DEBUG] No existing producers in room');
        return;
      }
      
      addLog(`房间内有 ${producers.length} 个媒体流`, 'info');
      
      // 为每个已存在的 producer 创建 consumer（排除自己的）
      for (const producer of producers) {
        // 跳过自己创建的 producer
        if (producer.peerId === myPeerId) {
          console.log('🔍 [DEBUG] Skipping own producer:', producer.producerId);
          continue;
        }
        
        try {
          console.log('🔍 [DEBUG] Creating consumer for existing producer:', producer);
          const remoteStreamData = await mediaService.createConsumer(
            producer.producerId,
            producer.kind,
            currentRoom.value!.room_id,
            myPeerId
          );
          
          console.log('🔍 [DEBUG] Consumer created for existing producer:', remoteStreamData);
          
          // 根据类型更新对应的流状态
          if (remoteStreamData) {
            if (producer.kind === 'video') {
              remoteStream.value = remoteStreamData;
              addLog('已接收对方视频流', 'success');
            } else if (producer.kind === 'audio') {
              addLog('已接收对方音频流', 'success');
            } else if (producer.kind === 'screen') {
              remoteScreenShareStream.value = remoteStreamData;
              addLog('已接收对方屏幕共享', 'success');
            }
          }
        } catch (error) {
          console.error('❌ [DEBUG] Failed to create consumer for existing producer:', error);
        }
      }
    }
  } catch (error) {
    console.error('❌ [DEBUG] Failed to fetch room info:', error);
  }
};

// 在加载房间信息后确定当前用户（通过 my_role）
const identifyCurrentUserFromRoom = () => {
  if (!currentRoom.value) return 0;
  
  // 根据 my_role 找到当前用户
  const myParticipant = currentRoom.value.participants.find(
    (p) => p.role === currentRoom.value?.my_role
  );
  
  if (myParticipant) {
    currentUserId.value = myParticipant.user_id;
    currentUsername.value = myParticipant.username || '我';
    console.log('🔍 [DEBUG] Current user identified from room:', myParticipant.username, 'user_id:', myParticipant.user_id);
    return myParticipant.user_id;
  }
  
  console.warn('🔍 [DEBUG] Could not identify current user by role:', currentRoom.value.my_role);
  return 0;
};

// socket 连接后更新 peer_id 和过滤参与者
const updateParticipantPeerId = (peerId: string) => {
  if (!currentRoom.value) return;
  
  // 找到当前用户并更新 peer_id
  const myParticipant = currentRoom.value.participants.find(
    (p) => p.user_id === currentUserId.value
  );
  
  if (myParticipant) {
    myParticipant.peer_id = peerId;
    console.log('🔍 [DEBUG] Updated peer_id for current user:', myParticipant.username, 'peer_id:', peerId);
    
    // 过滤掉自己，保留其他参与者
    participants.value = currentRoom.value.participants.filter(
      (p) => p.user_id !== currentUserId.value
    );
  }
};

// 连接媒体
const connectMedia = async () => {
  if (!currentRoom.value) return;

  try {
    // 初始化 mediasoup 设备
    addLog("正在初始化媒体设备...", "info");
    await mediaService.initialize();
    addLog("媒体设备初始化成功", "success");

    // 连接 WebSocket
    addLog("正在连接信令服务器...", "info");
    const userId = getCurrentUserId() || 0;
    const peerId = `peer-${userId}-${Date.now()}`;

    socketClient.value = new MediasoupSocketClient("http://localhost:3000");

    await socketClient.value.connect({
      roomId: currentRoom.value.room_id,
      userId: userId,
      peerId: peerId,
      verifyRoom: true,
    });

    addLog("信令服务器连接成功", "success");
    
    // connect 成功后立即设置监听器
    setupSocketListeners(peerId);
    
    // 更新当前用户的 peer_id 并过滤参与者
    updateParticipantPeerId(peerId);
    
    // 手动获取 room 信息（处理已存在的 producers）
    await fetchRoomAndCreateConsumers(peerId);

    // 创建传输
    addLog("正在创建媒体传输...", "info");
    if (!currentRoom.value) throw new Error('Room information not available');
    await mediaService.createSendTransport(currentRoom.value.room_id, peerId);
    await mediaService.createRecvTransport(currentRoom.value.room_id, peerId);
    addLog("媒体传输创建成功", "success");

    // 开始音视频流
    addLog("正在启动本地媒体流...", "info");
    await mediaService.startAudio();
    await mediaService.startVideo();
    // 从媒体服务获取本地流
    localStream.value = mediaService.getLocalStream();
    addLog("本地媒体流启动成功", "success");
  } catch (error) {
    addLog(`连接失败: ${(error as Error).message || error}`, "error");
  }
};

// 断开媒体连接
const disconnectMedia = async () => {
  // 如果正在屏幕共享，先停止
  if (isCurrentUserScreenSharing.value && currentRoom.value) {
    await stopScreenShare();
  }

  if (socketClient.value) {
    socketClient.value.disconnect();
    socketClient.value = null;
  }

  await mediaService.closeAll();
  localStream.value = null;
  screenShareStream.value = null;

  // 跳转回房间管理页面
  router.push('/interview/room-manager');
};

// 结束会议（仅面试官可用）
const endMeeting = async () => {
  if (!currentRoom.value) return;

  if (!confirm("确定要结束会议吗？所有参与者将被移出房间。")) {
    return;
  }

  try {
    addLog("正在结束会议...", "info");

    // 调用后端 API 结束会议
    const response = await api.delete(`/room/${currentRoom.value.room_id}`);

    if (response.data.success) {
      addLog("会议已结束", "success");

      // 跳转回房间管理页面
      router.push('/interview/room-manager');
    } else {
      addLog(response.data.message || "结束会议失败", "error");
    }
  } catch {
    addLog("结束会议失败", "error");
  }
};

// 切换音频
const toggleAudio = async () => {
  try {
    await mediaService.toggleAudio();
    addLog(mediaService.hasAudio() ? "麦克风已打开" : "麦克风已关闭", "info");

    // 更新媒体状态到后端
    if (currentRoom.value) {
      await api.post(`/room/${currentRoom.value.room_id}/update-media-status`, null, {
        params: {
          has_camera: mediaService.hasVideo(),
          has_microphone: mediaService.hasAudio(),
        },
      });
    }
  } catch (error) {
    addLog(`操作失败: ${(error as Error).message || error}`, "error");
  }
};

// 切换视频
const toggleVideo = async () => {
  try {
    await mediaService.toggleVideo();
    addLog(mediaService.hasVideo() ? "摄像头已打开" : "摄像头已关闭", "info");

    // 更新媒体状态到后端
    if (currentRoom.value) {
      await api.post(`/room/${currentRoom.value.room_id}/update-media-status`, null, {
        params: {
          has_camera: mediaService.hasVideo(),
          has_microphone: mediaService.hasAudio(),
        },
      });
    }
  } catch (error) {
    addLog(`操作失败: ${(error as Error).message || error}`, "error");
  }
};

// 切换屏幕共享
const toggleScreenShare = () => {
  if (isCurrentUserScreenSharing.value) {
    stopScreenShare();
  } else {
    showScreenShareDialog.value = true;
  }
};

// 开始屏幕共享
const startScreenShare = async (_type: 'screen' | 'window') => {
  showScreenShareDialog.value = false;

  try {
    addLog("正在开始屏幕共享...", "info");
    const screenProducer = await mediaService.startScreenShare();
    
    console.log('🔍 [DEBUG] startScreenShare returned:', screenProducer);
    console.log('🔍 [DEBUG] screenProducer.id:', screenProducer?.id);
    
    // 检查 producer 是否成功创建
    if (!screenProducer) {
      throw new Error('Screen share producer creation failed');
    }
    
    // 从媒体服务获取屏幕共享流
    screenShareStream.value = mediaService.getScreenShareStream();
    
    // 更新房间状态，标记当前用户正在屏幕共享
    if (currentRoom.value) {
      currentRoom.value.is_screen_sharing = true;
      currentRoom.value.screen_sharer_id = getCurrentUserId();
    }
    
    addLog("屏幕共享已开始", "success");

    // 通知后端开始屏幕共享（使用实际的 producer ID）
    if (currentRoom.value && socketClient.value) {
      const producerId = mediaService.getScreenProducerId();
      console.log('🔍 [DEBUG] Sending screen-share-started with producerId:', producerId);
      if (producerId) {
        socketClient.value.notifyScreenShareStarted(producerId);
      } else {
        console.error('❌ [DEBUG] Producer ID is null, cannot notify screen share started');
      }
    }
  } catch (error) {
    addLog(`屏幕共享失败: ${(error as Error).message || error}`, "error");
  }
};

// 停止屏幕共享
const stopScreenShare = async () => {
  try {
    await mediaService.stopScreenShare();
    // 清空屏幕共享流
    screenShareStream.value = null;
    
    // 更新房间状态，标记当前用户停止屏幕共享
    if (currentRoom.value) {
      currentRoom.value.is_screen_sharing = false;
      currentRoom.value.screen_sharer_id = undefined;
    }
    
    addLog("屏幕共享已停止", "info");

    // 通知后端停止屏幕共享
    if (currentRoom.value && socketClient.value) {
      // 这里可以添加调用后端 API 通知屏幕共享停止的逻辑
      socketClient.value.notifyScreenShareStopped();
    }
  } catch (error) {
    addLog(`停止屏幕共享失败: ${(error as Error).message || error}`, "error");
  }
};

// 取消屏幕共享
const cancelScreenShare = () => {
  showScreenShareDialog.value = false;
};

// 观看屏幕共享
const watchScreenShare = () => {
  addLog("开始观看屏幕共享", "info");
};

// 停止观看屏幕共享
const stopWatchingScreen = () => {
  addLog("停止观看屏幕共享", "info");
};

// 设置 Socket 监听器
const setupSocketListeners = (myPeerId: string) => {
  if (!socketClient.value) return;
  
  console.log('🔍 [DEBUG] Setting up socket listeners, my peerId:', myPeerId);

  // 用户加入
  socketClient.value.onUserJoined((data) => {
    addLog(`用户 ${data.peerId} 加入了房间`, "info");
  });

  // 监听用户离开
  socketClient.value.onUserLeft((data) => {
    addLog(`用户 ${data.peerId} 离开了房间`, "info");
  });

  // 监听后端日志
  socketClient.value.onServerLog((data) => {
    addLog(`[后端] ${data.message}`, data.type);
  });

  // 监听房间信息（仅作为日志记录，实际的 consumer 创建在 fetchRoomAndCreateConsumers 中处理）
  socketClient.value.onRoomInfo(async (data) => {
    console.log('🔍 [DEBUG] Room info received via socket:', data);
    console.log('🔍 [DEBUG] Existing producers:', data.producers);
    // 注意：实际的 consumer 创建在 fetchRoomAndCreateConsumers 中处理，避免重复
  });

  // 监听新的producer
  socketClient.value.onNewProducer(async (data) => {
    addLog(`用户 ${data.peerId} 开始发送 ${data.kind} 流`, "info");
    console.log('🔍 [DEBUG] onNewProducer received:', data);
    
    // 为自己创建的 producer 不处理（避免重复）
    if (data.peerId === myPeerId) {
      console.log('🔍 [DEBUG] Ignoring own producer');
      return;
    }
    
    try {
      if (!currentRoom.value) throw new Error('Room information not available');
      
      // 创建消费者并获取远程流
      console.log('🔍 [DEBUG] Creating consumer for new producer:', data.producerId, 'kind:', data.kind);
      const remoteStreamData = await mediaService.createConsumer(
        data.producerId,
        data.kind,
        currentRoom.value.room_id,
        myPeerId
      );
      
      console.log('🔍 [DEBUG] Consumer created successfully, stream:', remoteStreamData);
      
      // 根据类型更新对应的流状态
      if (remoteStreamData) {
        if (data.kind === 'video') {
          remoteStream.value = remoteStreamData;
          addLog('已接收对方视频流', 'success');
        } else if (data.kind === 'audio') {
          // audio 流可以绑定到隐藏的 audio 元素或合并到视频流中
          addLog('已接收对方音频流', 'success');
        } else if (data.kind === 'screen') {
          remoteScreenShareStream.value = remoteStreamData;
          addLog('已接收对方屏幕共享', 'success');
        }
      }
    } catch (error) {
      console.error('❌ [DEBUG] Failed to create consumer for new producer:', error);
      addLog(`创建消费者失败: ${(error as Error).message || error}`, "error");
    }
  });

  // 生产者关闭
  socketClient.value.onProducerClosed((data) => {
    addLog(`用户 ${data.peerId} 停止发送流`, "info");
  });

  // 新的消费者（用于处理其他场景下的 consumer 通知，目前主要通过 onNewProducer 处理）
  socketClient.value.onNewConsumer(async (data) => {
    addLog(`消费者已创建: ${data.kind}`, "info");
    console.log('🔍 [DEBUG] onNewConsumer received:', data);
    // 注意：主要的 consumer 创建逻辑已移到 onNewProducer 中
    // 这里可以添加额外的处理逻辑，如通知服务器 consumer 已创建
    if (socketClient.value) {
      socketClient.value.notifyConsumerCreated(data.consumerId, data.producerId, data.kind);
    }
  });

  // 消费者关闭
  socketClient.value.onConsumerClosed((data) => {
    addLog(`停止接收用户 ${data.peerId} 的流`, "info");
    // 清除远程流
    if (remoteStream.value) {
      remoteStream.value = null;
    }
  });

  // 屏幕共享开始
  socketClient.value.onScreenShareStarted(async (data) => {
    addLog(`用户 ${data.peerId} 开始屏幕共享`, "info");
    // 更新房间状态，标记远程用户正在屏幕共享
    if (currentRoom.value) {
      currentRoom.value.is_screen_sharing = true;
      // 注意：这里我们暂时将 peerId 转换为数字，实际应该从参与者列表中查找对应的 user_id
      // 但为了快速修复，我们先这样处理
      currentRoom.value.screen_sharer_id = parseInt(data.peerId) || undefined;
    }
    try {
      if (!currentRoom.value) throw new Error('Room information not available');
      // 创建屏幕共享流的消费者
      const screenShareStreamData = await mediaService.createConsumer(
        data.producerId,
        'screen',
        currentRoom.value.room_id,
        myPeerId
      );
      console.log('🔍 [DEBUG] Remote screen share stream created:', screenShareStreamData);
      console.log('🔍 [DEBUG] Remote screen share stream tracks:', screenShareStreamData?.getTracks());
      
      // 检查视频轨道的状态
      if (screenShareStreamData) {
        const tracks = screenShareStreamData.getTracks();
        tracks.forEach((track, index) => {
          console.log(`🔍 [DEBUG] Track ${index}:`, {
            kind: track.kind,
            id: track.id,
            enabled: track.enabled,
            muted: track.muted,
            readyState: track.readyState,
            label: track.label
          });
          
          // 监听轨道事件
          track.addEventListener('ended', () => {
            console.log(`🔍 [DEBUG] Track ${index} ended`);
          });
          track.addEventListener('mute', () => {
            console.log(`🔍 [DEBUG] Track ${index} muted`);
          });
          track.addEventListener('unmute', () => {
            console.log(`🔍 [DEBUG] Track ${index} unmuted`);
          });
        });
        
        // 更新远程屏幕共享流状态
        remoteScreenShareStream.value = screenShareStreamData;
        console.log('🔍 [DEBUG] remoteScreenShareStream.value updated');
      }
    } catch (error) {
      addLog(`创建屏幕共享消费者失败: ${(error as Error).message || error}`, "error");
    }
  });

  // 屏幕共享停止
  socketClient.value.onScreenShareStopped((data) => {
    addLog(`用户 ${data.peerId} 停止屏幕共享`, "info");
    // 更新房间状态，标记屏幕共享已停止
    if (currentRoom.value) {
      currentRoom.value.is_screen_sharing = false;
      currentRoom.value.screen_sharer_id = undefined;
    }
    // 清除远程屏幕共享流
    if (remoteScreenShareStream.value) {
      remoteScreenShareStream.value = null;
    }
  });
};

// 监听路由参数变化
watch(() => route.params.id, async (newId) => {
  if (newId) {
    // 重新加载房间信息
    await loadRoomInfo();
    // 重新连接媒体
    await connectMedia();
  }
});

// 生命周期
onMounted(async () => {
  addLog("面试房间页面已加载", "info");
  // 页面加载时获取房间信息并连接媒体
  await loadRoomInfo();
  await connectMedia();
});

onUnmounted(async () => {
  if (socketClient.value) {
    socketClient.value.disconnect();
  }
  await mediaService.closeAll();
});
</script>

<style scoped>
.interview-room {
  display: flex;
  height: 100%;
  background-color: #f5f7fa;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  padding: 16px;
  box-sizing: border-box;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: row;
  gap: 16px;
  max-width: 100%;
}

.panel {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin: auto;
  max-width: 600px;
  width: 100%;
  text-align: center;
}

.center-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
}

.right-panel {
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding-left: 16px;
  flex-shrink: 0;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .right-panel {
    width: 280px;
    padding-left: 12px;
  }
}

@media (max-width: 1024px) {
  .interview-room {
    flex-direction: column;
    padding: 12px;
  }
  
  .main-content {
    flex-direction: column;
  }
  
  .center-panel {
    order: 1;
  }
  
  .right-panel {
    order: 2;
    width: 100%;
    padding-left: 0;
    max-height: 400px;
    flex-direction: row;
  }
  
  .right-panel > * {
    flex: 1;
    min-width: 200px;
  }
}

@media (max-width: 768px) {
  .interview-room {
    padding: 8px;
  }
  
  .main-content {
    gap: 12px;
  }
  
  .panel {
    padding: 20px;
    margin: 20px auto;
  }
  
  .center-panel {
    gap: 12px;
  }
  
  .right-panel {
    flex-direction: column;
    max-height: 350px;
  }
  
  .right-panel > * {
    min-width: 100%;
  }
}

@media (max-width: 480px) {
  .interview-room {
    padding: 4px;
  }
  
  .panel {
    padding: 16px;
    margin: 16px auto;
  }
  
  .right-panel {
    max-height: 300px;
  }
}
</style>
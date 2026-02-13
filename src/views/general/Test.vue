<template>
  <div class="interview-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-icon">🎥</div>
        <div class="header-text">
          <h1 class="page-title">视频面试</h1>
          <p class="page-subtitle">一对一面试房间</p>
        </div>
        <div v-if="currentRoom" class="room-info-badge">
          <span class="room-id">{{ currentRoom.room_id }}</span>
          <span :class="['role-badge', currentRoom.my_role]">
            {{ currentRoom.my_role === 'interviewer' ? '面试官' : '面试者' }}
          </span>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 左侧：房间管理 -->
      <div class="left-panel">
        <RoomManager 
          @room-joined="onRoomJoined"
          @room-left="onRoomLeft"
        />
      </div>

      <!-- 中间：视频区域 -->
      <div class="center-panel" v-if="isInRoom">
        <!-- 主视频区（对方视频或屏幕共享） -->
        <div class="main-video-area">
          <!-- 对方视频 -->
          <div v-if="!isScreenSharingRemote" class="remote-video-container">
            <div class="video-label">
              {{ currentRoom?.my_role === 'interviewer' ? '面试者' : '面试官' }}
            </div>
            <div class="video-placeholder">
              <div class="avatar">👤</div>
              <p>等待对方加入...</p>
            </div>
          </div>
          
          <!-- 远程屏幕共享 -->
          <div v-if="isScreenSharingRemote" class="screen-share-container">
            <div class="screen-share-label">
              <span>🖥️ {{ remoteScreenSharerName }} 正在屏幕共享</span>
              <button @click="stopWatchingScreen" class="close-screen-btn">✕</button>
            </div>
            <video 
              ref="remoteScreenVideo" 
              autoplay 
              playsinline
              class="screen-share-video"
            ></video>
          </div>
        </div>

        <!-- 本地视频小窗 -->
        <div class="local-video-container">
          <div class="video-label">
            我 ({{ currentRoom?.my_role === 'interviewer' ? '面试官' : '面试者' }})
          </div>
          <video 
            v-if="mediaManager.hasVideo()" 
            ref="localVideo" 
            autoplay 
            muted 
            playsinline
            class="local-video"
          ></video>
          <div v-else class="video-placeholder small">
            <div class="avatar">👤</div>
          </div>
          
          <!-- 本地屏幕共享预览 -->
          <video 
            v-if="isScreenSharingLocal"
            ref="localScreenPreview" 
            autoplay 
            muted 
            playsinline
            class="local-screen-preview"
          ></video>
        </div>

        <!-- 控制栏 -->
        <div class="control-bar">
          <button 
            @click="toggleAudio"
            :class="['control-btn', { active: mediaManager.hasAudio(), muted: !mediaManager.hasAudio() }]"
            :title="mediaManager.hasAudio() ? '关闭麦克风' : '开启麦克风'"
          >
            <span class="icon">{{ mediaManager.hasAudio() ? '🎤' : '🎤❌' }}</span>
          </button>
          
          <button 
            @click="toggleVideo"
            :class="['control-btn', { active: mediaManager.hasVideo(), muted: !mediaManager.hasVideo() }]"
            :title="mediaManager.hasVideo() ? '关闭摄像头' : '开启摄像头'"
          >
            <span class="icon">{{ mediaManager.hasVideo() ? '📹' : '📹❌' }}</span>
          </button>
          
          <!-- 屏幕共享按钮 -->
          <button 
            v-if="currentRoom?.my_role === 'interviewer'"
            @click="toggleScreenShare"
            :class="['control-btn', 'screen-btn', { active: isScreenSharingLocal }]"
            :disabled="isScreenSharingRemote"
            :title="isScreenSharingLocal ? '停止共享' : '屏幕共享'"
          >
            <span class="icon">{{ isScreenSharingLocal ? '🖥️' : '📺' }}</span>
          </button>
          
          <button 
            @click="disconnectMedia"
            class="control-btn hangup"
            title="离开面试"
          >
            <span class="icon">📞</span>
          </button>
        </div>
      </div>

      <!-- 右侧：参与者列表和日志 -->
      <div class="right-panel" v-if="isInRoom">
        <!-- 参与者列表 -->
        <div class="participants-section">
          <h3>👥 参与者</h3>
          <div class="participant-list">
            <!-- 我 -->
            <div class="participant-item me">
              <div class="participant-avatar">👤</div>
              <div class="participant-info">
                <span class="participant-name">我</span>
                <span class="participant-role">{{ currentRoom?.my_role === 'interviewer' ? '面试官' : '面试者' }}</span>
              </div>
              <div class="participant-status">
                <span v-if="mediaManager.hasAudio()" class="status-icon">🎤</span>
                <span v-if="mediaManager.hasVideo()" class="status-icon">📹</span>
                <span v-if="isScreenSharingLocal" class="status-icon">🖥️</span>
              </div>
            </div>
            
            <!-- 对方 -->
            <div 
              v-for="p in participants" 
              :key="p.user_id"
              class="participant-item"
            >
              <div class="participant-avatar">
                <img v-if="p.avatar_url" :src="p.avatar_url" alt="avatar" />
                <span v-else>👤</span>
              </div>
              <div class="participant-info">
                <span class="participant-name">{{ p.username || `用户${p.user_id}` }}</span>
                <span class="participant-role">{{ p.role === 'interviewer' ? '面试官' : '面试者' }}</span>
              </div>
              <div class="participant-status">
                <span v-if="p.has_microphone" class="status-icon">🎤</span>
                <span v-if="p.has_camera" class="status-icon">📹</span>
                <span v-if="p.is_screen_sharing" class="status-icon active">🖥️</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 屏幕共享提示 -->
        <div v-if="isScreenSharingRemote" class="screen-share-notice">
          <p>🖥️ {{ remoteScreenSharerName }} 正在屏幕共享</p>
          <button @click="watchScreenShare" class="btn btn-primary btn-sm">
            查看屏幕
          </button>
        </div>

        <!-- 日志区域 -->
        <div class="log-section">
          <div class="log-header">
            <h3>📋 事件日志</h3>
            <button @click="clearLogs" class="clear-btn">清空</button>
          </div>
          <div class="log-container" ref="logContainer">
            <div 
              v-for="(log, index) in logs" 
              :key="index" 
              :class="['log-item', log.type]"
            >
              <span class="log-time">{{ log.time }}</span>
              <span class="log-message">{{ log.message }}</span>
            </div>
            <div v-if="logs.length === 0" class="empty-logs">暂无日志</div>
          </div>
        </div>
      </div>

      <!-- 未加入房间提示 -->
      <div v-if="!isInRoom" class="empty-state">
        <div class="empty-icon">🎥</div>
        <h3>准备开始视频面试</h3>
        <p>在左侧面板创建面试房间（面试官）或加入已有房间（面试者）</p>
      </div>
    </div>

    <!-- 屏幕共享选择对话框 -->
    <div v-if="showScreenShareDialog" class="modal-overlay">
      <div class="modal">
        <h3>🖥️ 选择共享内容</h3>
        <p>请选择要共享的屏幕或窗口</p>
        <div class="modal-actions">
          <button @click="startScreenShare('screen')" class="btn btn-primary">
            📺 整个屏幕
          </button>
          <button @click="startScreenShare('window')" class="btn btn-secondary">
            📑 应用窗口
          </button>
          <button @click="showScreenShareDialog = false" class="btn btn-text">
            取消
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import RoomManager from '@/components/interview/RoomManager.vue';
import MediasoupMediaManager from '@/utils/mediasoupMediaManager';
import { DEFAULT_CONFIG } from '@/utils/mediasoupConfig';
import MediasoupSocketClient from '@/utils/mediasoupSocket';
import { api } from '@/utils/user';

type ParticipantRole = 'interviewer' | 'interviewee';

export interface RoomParticipantInfo {
  user_id: number;
  username?: string;
  avatar_url?: string;
  role: ParticipantRole;
  is_online: boolean;
  joined_at: string;
  peer_id?: string;
  is_screen_sharing: boolean;
  has_camera: boolean;
  has_microphone: boolean;
}

export interface RoomDetail {
  id: number;
  room_id: string;
  title?: string;
  description?: string;
  host_id: number;
  host_name?: string;
  host_avatar?: string;
  room_type: 'interview' | 'meeting';
  max_participants: number;
  status: 'waiting' | 'active' | 'ended';
  current_participants: number;
  has_password: boolean;
  created_at: string;
  started_at?: string;
  ended_at?: string;
  screen_sharer_id?: number;
  screen_share_started_at?: string;
  is_screen_sharing: boolean;
  participants: RoomParticipantInfo[];
  is_host: boolean;
  is_interviewer: boolean;
  is_interviewee: boolean;
  my_role?: ParticipantRole;
}

// ==================== 响应式数据 ====================
const isInRoom = ref(false);
const isMediaConnected = ref(false);
const isConnecting = ref(false);
const currentRoom = ref<RoomDetail | null>(null);
const participants = ref<RoomParticipantInfo[]>([]);
const myRole = ref<ParticipantRole | null>(null);

// 视频元素
const localVideo = ref<HTMLVideoElement>();
const localScreenPreview = ref<HTMLVideoElement>();
const remoteScreenVideo = ref<HTMLVideoElement>();
const logContainer = ref<HTMLElement>();

// 屏幕共享状态
const isScreenSharingLocal = ref(false);
const isScreenSharingRemote = ref(false);
const remoteScreenSharerName = ref('');
const showScreenShareDialog = ref(false);

// 日志
const logs = ref<Array<{ time: string; message: string; type: 'info' | 'success' | 'error' }>>([]);

// 管理器
const mediaManager = ref(new MediasoupMediaManager(DEFAULT_CONFIG));
const socketClient = ref<MediasoupSocketClient | null>(null);

// ==================== 方法 ====================

const addLog = (message: string, type: 'info' | 'success' | 'error' = 'info') => {
  const now = new Date();
  const time = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
  
  logs.value.unshift({ time, message, type });
  
  if (logs.value.length > 50) {
    logs.value = logs.value.slice(0, 50);
  }
  
  nextTick(() => {
    if (logContainer.value) {
      logContainer.value.scrollTop = 0;
    }
  });
};

const clearLogs = () => {
  logs.value = [];
};

// 获取当前用户ID
const getCurrentUserId = (): number => {
  const userStr = localStorage.getItem('user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      return user.id || 0;
    } catch {
      return 0;
    }
  }
  return 0;
};

// 房间加入回调
const onRoomJoined = async (room: RoomDetail) => {
  currentRoom.value = room;
  myRole.value = room.my_role || null;
  participants.value = room.participants.filter(p => p.user_id !== getCurrentUserId());
  isInRoom.value = true;
  
  addLog(`成功加入面试房间: ${room.room_id}`, 'success');
  addLog(`您的角色: ${room.my_role === 'interviewer' ? '面试官' : '面试者'}`, 'info');
  
  // 检查是否有远程屏幕共享
  if (room.is_screen_sharing && room.screen_sharer_id !== getCurrentUserId()) {
    const sharer = room.participants.find(p => p.user_id === room.screen_sharer_id);
    if (sharer) {
      isScreenSharingRemote.value = true;
      remoteScreenSharerName.value = sharer.username || '对方';
      addLog(`${remoteScreenSharerName.value} 正在屏幕共享`, 'info');
    }
  }
  
  // 自动连接媒体
  await connectMedia();
};

// 房间离开回调
const onRoomLeft = () => {
  disconnectMedia();
  isInRoom.value = false;
  currentRoom.value = null;
  participants.value = [];
  myRole.value = null;
  isScreenSharingLocal.value = false;
  isScreenSharingRemote.value = false;
};

// 连接媒体
const connectMedia = async () => {
  if (!currentRoom.value || isConnecting.value) return;
  
  isConnecting.value = true;
  
  try {
    addLog('正在获取本地媒体流...', 'info');
    const stream = await mediaManager.value.getLocalStream();
    addLog('本地媒体流获取成功', 'success');
    
    if (localVideo.value) {
      localVideo.value.srcObject = stream;
    }
    
    // 更新媒体状态到后端
    await api.post(`/room/${currentRoom.value.room_id}/update-media-status`, null, {
      params: { 
        has_camera: mediaManager.value.hasVideo(),
        has_microphone: mediaManager.value.hasAudio() 
      },
    });
    
    // 连接 WebSocket
    addLog('正在连接信令服务器...', 'info');
    const userId = getCurrentUserId();
    const peerId = `peer-${userId}-${Date.now()}`;
    
    socketClient.value = new MediasoupSocketClient('http://localhost:3000');
    
    await socketClient.value.connect({
      roomId: currentRoom.value.room_id,
      userId: userId,
      peerId: peerId,
      verifyRoom: true,
    });
    
    addLog('信令服务器连接成功', 'success');
    
    setupSocketListeners();
    
    isMediaConnected.value = true;
    
  } catch (error: any) {
    addLog(`连接失败: ${error.message || error}`, 'error');
  } finally {
    isConnecting.value = false;
  }
};

// 断开媒体连接
const disconnectMedia = async () => {
  // 如果正在屏幕共享，先停止
  if (isScreenSharingLocal.value && currentRoom.value) {
    await stopScreenShare();
  }
  
  if (socketClient.value) {
    socketClient.value.disconnect();
    socketClient.value = null;
  }
  
  mediaManager.value.cleanup();
  
  if (localVideo.value) {
    localVideo.value.srcObject = null;
  }
  
  isMediaConnected.value = false;
  addLog('媒体连接已断开', 'info');
};

// 设置 Socket 事件监听
const setupSocketListeners = () => {
  if (!socketClient.value) return;
  
  socketClient.value.onUserJoined((data) => {
    addLog(`用户加入房间: ${data.peerId}`, 'info');
    refreshParticipants();
  });
  
  socketClient.value.onUserLeft((data) => {
    addLog(`用户离开房间: ${data.peerId}`, 'info');
    refreshParticipants();
  });
};

// 刷新参与者列表
const refreshParticipants = async () => {
  if (!currentRoom.value) return;
  
  try {
    const response = await api.get(`/room/${currentRoom.value.room_id}`);
    if (response.data.success && response.data.data) {
      participants.value = response.data.data.participants.filter(
        (p: RoomParticipantInfo) => p.user_id !== getCurrentUserId()
      );
      
      // 检查屏幕共享状态
      if (response.data.data.is_screen_sharing) {
        const sharer = response.data.data.participants.find(
          (p: RoomParticipantInfo) => p.user_id === response.data.data?.screen_sharer_id
        );
        if (sharer && sharer.user_id !== getCurrentUserId()) {
          isScreenSharingRemote.value = true;
          remoteScreenSharerName.value = sharer.username || '对方';
        }
      } else {
        isScreenSharingRemote.value = false;
      }
    }
  } catch (error) {
    console.error('Failed to refresh participants:', error);
  }
};

// ==================== 媒体控制 ====================

const toggleAudio = async () => {
  const enabled = mediaManager.value.toggleAudio();
  addLog(enabled ? '麦克风已开启' : '麦克风已关闭', 'info');
  
  // 同步到后端
  if (currentRoom.value) {
    await api.post(`/room/${currentRoom.value.room_id}/update-media-status`, null, {
      params: { 
        has_camera: mediaManager.value.hasVideo(),
        has_microphone: enabled 
      },
    });
  }
};

const toggleVideo = async () => {
  const enabled = mediaManager.value.toggleVideo();
  addLog(enabled ? '摄像头已开启' : '摄像头已关闭', 'info');
  
  // 同步到后端
  if (currentRoom.value) {
    await api.post(`/room/${currentRoom.value.room_id}/update-media-status`, null, {
      params: { 
        has_camera: enabled,
        has_microphone: mediaManager.value.hasAudio() 
      },
    });
  }
};

// ==================== 屏幕共享 ====================

const toggleScreenShare = () => {
  if (isScreenSharingLocal.value) {
    stopScreenShare();
  } else {
    showScreenShareDialog.value = true;
  }
};

const startScreenShare = async (type: 'screen' | 'window') => {
  showScreenShareDialog.value = false;
  
  if (!currentRoom.value) return;
  
  try {
    addLog('正在开始屏幕共享...', 'info');
    const stream = await mediaManager.value.startScreenShare();
    
    // 显示本地预览
    if (localScreenPreview.value) {
      localScreenPreview.value.srcObject = stream;
    }
    
    isScreenSharingLocal.value = true;
    
    // 通知后端
    // TODO: 获取 screenProducerId 后传递给后端
    await api.post(`/room/${currentRoom.value.room_id}/screen-share`, {
      action: 'start'
    });
    
    addLog('屏幕共享已开始', 'success');
    
    // 监听屏幕共享结束
    const checkScreenShare = setInterval(() => {
      if (!mediaManager.value.isScreenSharing()) {
        clearInterval(checkScreenShare);
        isScreenSharingLocal.value = false;
        if (currentRoom.value) {
          api.post(`/room/${currentRoom.value.room_id}/screen-share`, {
            action: 'stop'
          });
        }
      }
    }, 1000);
    
  } catch (error: any) {
    addLog(`屏幕共享失败: ${error.message}`, 'error');
    isScreenSharingLocal.value = false;
  }
};

const stopScreenShare = async () => {
  if (!currentRoom.value) return;
  
  mediaManager.value.stopScreenShare();
  isScreenSharingLocal.value = false;
  
  if (localScreenPreview.value) {
    localScreenPreview.value.srcObject = null;
  }
  
  await api.post(`/room/${currentRoom.value.room_id}/screen-share`, {
    action: 'stop'
  });
  addLog('屏幕共享已停止', 'info');
};

const watchScreenShare = () => {
  // 显示远程屏幕共享
  // TODO: 从 Mediasoup 获取远程屏幕共享流并显示在 remoteScreenVideo 中
  addLog('正在查看远程屏幕共享...', 'info');
};

const stopWatchingScreen = () => {
  isScreenSharingRemote.value = false;
  if (remoteScreenVideo.value) {
    remoteScreenVideo.value.srcObject = null;
  }
};

// ==================== 生命周期 ====================

onMounted(() => {
  addLog('视频面试页面已加载', 'info');
});

onUnmounted(() => {
  disconnectMedia();
});
</script>

<style scoped>
.interview-page {
  min-height: 100vh;
  background: #0f172a;
  padding: 16px;
}

.page-header {
  margin-bottom: 16px;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(255, 255, 255, 0.1);
  padding: 16px 24px;
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.header-icon {
  font-size: 2rem;
}

.header-text {
  flex: 1;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: white;
  margin: 0;
}

.page-subtitle {
  margin: 4px 0 0 0;
  color: #94a3b8;
  font-size: 0.9rem;
}

.room-info-badge {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}

.room-id {
  font-family: 'Courier New', monospace;
  font-size: 1.2rem;
  font-weight: 700;
  color: #10b981;
  letter-spacing: 2px;
}

.role-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}

.role-badge.interviewer {
  background: #dbeafe;
  color: #1e40af;
}

.role-badge.interviewee {
  background: #dcfce7;
  color: #166534;
}

.main-content {
  max-width: 1600px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 360px 1fr 280px;
  gap: 16px;
  height: calc(100vh - 120px);
}

.left-panel {
  overflow-y: auto;
}

.center-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
}

.main-video-area {
  flex: 1;
  background: #1e293b;
  border-radius: 12px;
  overflow: hidden;
  position: relative;
  min-height: 0;
}

.remote-video-container,
.screen-share-container {
  width: 100%;
  height: 100%;
  position: relative;
}

.video-label {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 6px 12px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  border-radius: 6px;
  font-size: 0.85rem;
  z-index: 10;
}

.video-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #64748b;
}

.video-placeholder.small {
  padding: 20px;
}

.video-placeholder .avatar {
  font-size: 4rem;
  margin-bottom: 16px;
}

.video-placeholder.small .avatar {
  font-size: 2rem;
  margin-bottom: 8px;
}

.screen-share-label {
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  background: rgba(16, 185, 129, 0.9);
  color: white;
  border-radius: 8px;
  font-weight: 600;
  z-index: 10;
}

.close-screen-btn {
  background: none;
  border: none;
  color: white;
  font-size: 1.2rem;
  cursor: pointer;
}

.screen-share-video {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.local-video-container {
  position: relative;
  width: 200px;
  height: 150px;
  background: #1e293b;
  border-radius: 12px;
  overflow: hidden;
  align-self: flex-end;
}

.local-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.local-screen-preview {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: rgba(0, 0, 0, 0.8);
}

.control-bar {
  display: flex;
  justify-content: center;
  gap: 16px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
}

.control-btn {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.control-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.05);
}

.control-btn.muted {
  background: #ef4444;
}

.control-btn.muted:hover {
  background: #dc2626;
}

.control-btn.screen-btn.active {
  background: #10b981;
}

.control-btn.hangup {
  background: #ef4444;
  transform: rotate(135deg);
}

.control-btn.hangup:hover {
  background: #dc2626;
}

.right-panel {
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
}

.participants-section {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 16px;
  backdrop-filter: blur(10px);
}

.participants-section h3 {
  margin: 0 0 12px 0;
  color: white;
  font-size: 1rem;
}

.participant-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.participant-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 10px;
}

.participant-item.me {
  background: rgba(102, 126, 234, 0.3);
}

.participant-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #334155;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  overflow: hidden;
}

.participant-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.participant-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.participant-name {
  font-weight: 600;
  color: white;
  font-size: 0.9rem;
}

.participant-role {
  font-size: 0.75rem;
  color: #94a3b8;
}

.participant-status {
  display: flex;
  gap: 4px;
}

.status-icon {
  font-size: 0.9rem;
  opacity: 0.5;
}

.status-icon.active {
  opacity: 1;
}

.screen-share-notice {
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid rgba(16, 185, 129, 0.5);
  border-radius: 10px;
  padding: 12px;
  text-align: center;
}

.screen-share-notice p {
  margin: 0 0 8px 0;
  color: #10b981;
  font-size: 0.9rem;
}

.log-section {
  flex: 1;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 16px;
  backdrop-filter: blur(10px);
  display: flex;
  flex-direction: column;
  min-height: 200px;
}

.log-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.log-header h3 {
  margin: 0;
  color: white;
  font-size: 1rem;
}

.clear-btn {
  padding: 4px 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 0.75rem;
  cursor: pointer;
}

.log-container {
  flex: 1;
  overflow-y: auto;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  padding: 12px;
}

.log-item {
  display: flex;
  gap: 8px;
  padding: 6px 0;
  font-size: 0.8rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.log-item:last-child {
  border-bottom: none;
}

.log-time {
  color: #64748b;
  font-family: monospace;
  min-width: 60px;
}

.log-message {
  color: #e2e8f0;
  flex: 1;
}

.log-item.success .log-message {
  color: #4ade80;
}

.log-item.error .log-message {
  color: #f87171;
}

.empty-logs {
  text-align: center;
  padding: 20px;
  color: #64748b;
  font-size: 0.85rem;
}

.empty-state {
  grid-column: 2 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  padding: 60px;
  text-align: center;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 16px;
}

.empty-state h3 {
  margin: 0 0 8px 0;
  color: white;
  font-size: 1.3rem;
}

.empty-state p {
  margin: 0;
  color: #64748b;
}

/* 模态框 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  padding: 24px;
  border-radius: 16px;
  max-width: 400px;
  width: 90%;
  text-align: center;
}

.modal h3 {
  margin: 0 0 8px 0;
  color: #1f2937;
}

.modal p {
  margin: 0 0 20px 0;
  color: #64748b;
}

.modal-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.modal-actions .btn {
  width: 100%;
}

.btn-sm {
  padding: 8px 16px;
  font-size: 0.85rem;
}

.btn-text {
  background: transparent;
  color: #64748b;
}

@media (max-width: 1200px) {
  .main-content {
    grid-template-columns: 1fr;
    height: auto;
  }
  
  .center-panel {
    min-height: 500px;
  }
}
</style>

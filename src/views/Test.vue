<template>
  <div class="mediasoup-test-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
            <path d="M15 10l4.553-2.276A1 1 0 0 1 21 8.618v-1.026a1 1 0 0 1-.961-.809l-5.839-3.419a1 1 0 0 1-.22-.367l-.416-1.077a2 2 0 0 1-.191-.518c-.359-.095-.74-.188-1.125-.274A1.001 1.001 0 0 1 12 2.058a1.001 1.001 0 0 1-.562-.145 1.001 1.001 0 0 1-.561.145c-.359.095-.74.188-1.124.274A1.001 1.001 0 0 1 12 14.058a1.001 1.001 0 0 1 .561.145 1.001 1.001 0 0 1 .562-.145c.359-.095.74-.188 1.124-.274A1.001 1.001 0 0 1 15 12.058V14.058z" stroke="#3B82F6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <div class="header-text">
          <h1 class="page-title">Mediasoup 音视频测试</h1>
          <p class="page-subtitle">使用 DEFAULT_CONFIG 进行完整音视频通信</p>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 控制面板 -->
      <div class="control-panel">
        <div class="panel-section">
          <h3 class="section-title">🎛️ 连接控制</h3>
          <div class="input-group">
            <label class="input-label">房间 ID</label>
            <input 
              v-model="roomId" 
              type="text" 
              placeholder="输入房间 ID" 
              class="form-input"
              :disabled="isConnected"
            />
          </div>
          <div class="input-group">
            <label class="input-label">用户 ID</label>
            <input 
              v-model="peerId" 
              type="text" 
              placeholder="输入用户 ID" 
              class="form-input"
              :disabled="isConnected"
            />
          </div>
          <div class="button-group">
            <button 
              @click="connect" 
              :disabled="isConnected" 
              class="btn btn-primary"
            >
              {{ isConnected ? '已连接' : '连接房间' }}
            </button>
            <button 
              @click="disconnect" 
              :disabled="!isConnected" 
              class="btn btn-secondary"
            >
              断开连接
            </button>
          </div>
        </div>

        <div class="panel-section">
          <h3 class="section-title">📹 媒体控制</h3>
          <div class="mode-selector">
            <button 
              @click="switchToAudioOnly" 
              :class="{ active: currentMode === 'audio' }"
              class="mode-btn"
            >
              🎤 仅音频
            </button>
            <button 
              @click="switchToFull" 
              :class="{ active: currentMode === 'full' }"
              class="mode-btn"
            >
              📹 完整模式
            </button>
          </div>
          <div class="toggle-group">
            <button 
              @click="toggleVideo" 
              :disabled="!isConnected"
              class="toggle-btn"
            >
              {{ mediaManager.hasVideo() ? '关闭视频' : '开启视频' }}
            </button>
            <button 
              @click="toggleAudio" 
              :disabled="!isConnected"
              class="toggle-btn"
            >
              {{ mediaManager.hasAudio() ? '关闭音频' : '开启音频' }}
            </button>
          </div>
        </div>

        <div class="panel-section">
          <h3 class="section-title">📊 状态信息</h3>
          <div class="status-grid">
            <div class="status-item">
              <span class="status-label">连接状态</span>
              <span :class="['status-value', isConnected ? 'connected' : 'disconnected']">
                {{ isConnected ? '已连接' : '未连接' }}
              </span>
            </div>
            <div class="status-item">
              <span class="status-label">当前模式</span>
              <span class="status-value">{{ currentMode === 'full' ? '完整模式' : '仅音频' }}</span>
            </div>
            <div class="status-item">
              <span class="status-label">音频</span>
              <span :class="['status-value', mediaManager.hasAudio() ? 'enabled' : 'disabled']">
                {{ mediaManager.hasAudio() ? '已启用' : '已禁用' }}
              </span>
            </div>
            <div class="status-item">
              <span class="status-label">视频</span>
              <span :class="['status-value', mediaManager.hasVideo() ? 'enabled' : 'disabled']">
                {{ mediaManager.hasVideo() ? '已启用' : '已禁用' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 媒体预览区域 -->
      <div class="media-preview-section">
        <div class="preview-header">
          <h3>📺 本地预览</h3>
          <div class="preview-status">
            <span v-if="mediaManager.hasAudio()" class="audio-indicator">🎤</span>
            <span v-if="mediaManager.hasVideo()" class="video-indicator">📹</span>
          </div>
        </div>
        <div class="video-container">
          <video 
            v-if="mediaManager.hasVideo()" 
            ref="localVideo" 
            autoplay 
            muted 
            playsinline
            class="local-video"
          ></video>
          <div v-else class="audio-only-placeholder">
            <div class="audio-wave">
              <div class="wave-bar"></div>
              <div class="wave-bar"></div>
              <div class="wave-bar"></div>
              <div class="wave-bar"></div>
              <div class="wave-bar"></div>
            </div>
            <p>仅音频模式</p>
          </div>
        </div>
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
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import MediasoupMediaManager from '@/utils/mediasoupMediaManager';
import { DEFAULT_CONFIG, AUDIO_ONLY_CONFIG } from '@/utils/mediasoupConfig';
import MediasoupSocketClient from '@/utils/mediasoupSocket';

const roomId = ref('');
const peerId = ref(`peer-${Date.now()}`);
const isConnected = ref(false);
const currentMode = ref<'audio' | 'full'>('full');
const localVideo = ref<HTMLVideoElement>();
const logContainer = ref<HTMLElement>();

const logs = ref<Array<{ time: string; message: string; type: 'info' | 'success' | 'error' }>>([]);

const mediaManager = ref(new MediasoupMediaManager(DEFAULT_CONFIG));
const socketClient = ref<MediasoupSocketClient | null>(null);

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

const connect = async () => {
  if (!roomId.value.trim()) {
    addLog('请输入房间 ID', 'error');
    return;
  }

  try {
    addLog('正在连接 WebSocket...', 'info');
    
    socketClient.value = new MediasoupSocketClient('http://localhost:3000');
    await socketClient.value.connect();
    
    addLog('WebSocket 连接成功', 'success');
    
    socketClient.value.onUserJoined((data) => {
      addLog(`用户 ${data.peerId} 加入房间`, 'info');
    });
    
    socketClient.value.onUserLeft((data) => {
      addLog(`用户 ${data.peerId} 离开房间`, 'info');
    });
    
    socketClient.value.onNewProducer((data) => {
      addLog(`新 Producer: ${data.producerId} (${data.kind})`, 'info');
    });
    
    socketClient.value.onProducerClosed((data) => {
      addLog(`Producer 关闭: ${data.producerId}`, 'info');
    });
    
    socketClient.value.joinRoom(roomId.value, peerId.value);
    addLog(`加入房间: ${roomId.value}`, 'success');
    
    isConnected.value = true;
    
    await mediaManager.value.getLocalStream();
    
    if (localVideo.value) {
      localVideo.value.srcObject = mediaManager.value.getVideoTrack() || null;
    }
    
    addLog('媒体流获取成功', 'success');
    addLog(`当前模式: ${currentMode.value === 'full' ? '完整模式（音频+视频）' : '仅音频模式'}`, 'info');
  } catch (error) {
    addLog(`连接失败: ${error}`, 'error');
    console.error('Connection error:', error);
  }
};

const disconnect = () => {
  if (socketClient.value) {
    socketClient.value.leaveRoom(roomId.value, peerId.value);
    socketClient.value.disconnect();
    mediaManager.value.cleanup();
    isConnected.value = false;
    addLog('已断开连接', 'info');
  }
};

const switchToAudioOnly = async () => {
  if (!isConnected.value) {
    addLog('请先连接房间', 'error');
    return;
  }
  
  try {
    addLog('切换到仅音频模式...', 'info');
    await mediaManager.value.switchToAudioOnly();
    currentMode.value = 'audio';
    
    if (localVideo.value) {
      localVideo.value.srcObject = null;
    }
    
    addLog('已切换到仅音频模式', 'success');
  } catch (error) {
    addLog(`切换失败: ${error}`, 'error');
  }
};

const switchToFull = async () => {
  if (!isConnected.value) {
    addLog('请先连接房间', 'error');
    return;
  }
  
  try {
    addLog('切换到完整模式...', 'info');
    await mediaManager.value.switchToFull();
    currentMode.value = 'full';
    
    const stream = await mediaManager.value.getLocalStream();
    
    if (localVideo.value && mediaManager.value.getVideoTrack()) {
      localVideo.value.srcObject = stream;
    }
    
    addLog('已切换到完整模式（音频+视频）', 'success');
  } catch (error) {
    addLog(`切换失败: ${error}`, 'error');
  }
};

const toggleVideo = async () => {
  if (!isConnected.value) {
    addLog('请先连接房间', 'error');
    return;
  }
  
  try {
    if (mediaManager.value.hasVideo()) {
      addLog('关闭视频...', 'info');
      await mediaManager.value.switchToAudioOnly();
      currentMode.value = 'audio';
      
      if (localVideo.value) {
        localVideo.value.srcObject = null;
      }
      
      addLog('视频已关闭', 'success');
    } else {
      addLog('开启视频...', 'info');
      await mediaManager.value.switchToFull();
      currentMode.value = 'full';
      
      const stream = await mediaManager.value.getLocalStream();
      
      if (localVideo.value && mediaManager.value.getVideoTrack()) {
        localVideo.value.srcObject = stream;
      }
      
      addLog('视频已开启', 'success');
    }
  } catch (error) {
    addLog(`操作失败: ${error}`, 'error');
  }
};

const toggleAudio = async () => {
  if (!isConnected.value) {
    addLog('请先连接房间', 'error');
    return;
  }
  
  try {
    if (mediaManager.value.hasAudio()) {
      addLog('关闭音频...', 'info');
      mediaManager.value.updateConfig({ enableAudio: false });
      addLog('音频已关闭', 'success');
    } else {
      addLog('开启音频...', 'info');
      mediaManager.value.updateConfig({ enableAudio: true });
      addLog('音频已开启', 'success');
    }
  } catch (error) {
    addLog(`操作失败: ${error}`, 'error');
  }
};

onMounted(() => {
  addLog('页面已加载，请连接房间开始测试', 'info');
});

onUnmounted(() => {
  disconnect();
});
</script>

<style scoped>
.mediasoup-test-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.page-header {
  margin-bottom: 30px;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background: rgba(255, 255, 255, 0.95);
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.header-icon {
  background: linear-gradient(135deg, #3B82F6, #2563EB);
  border-radius: 50%;
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-text {
  text-align: center;
}

.page-title {
  font-size: 2rem;
  font-weight: 700;
  background: linear-gradient(135deg, #3B82F6, #2563EB);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  margin-bottom: 8px;
}

.page-subtitle {
  font-size: 1rem;
  color: #64748B;
  font-weight: 400;
}

.main-content {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 350px 1fr 300px;
  gap: 20px;
}

.control-panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.panel-section {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.section-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #1E293B;
  margin-bottom: 15px;
}

.input-group {
  margin-bottom: 15px;
}

.input-label {
  display: block;
  font-weight: 600;
  color: #475569;
  margin-bottom: 8px;
  font-size: 0.9rem;
}

.form-input {
  width: 100%;
  padding: 10px 14px;
  border: 2px solid #E2E8F0;
  border-radius: 8px;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  background: #F8FAFC;
}

.form-input:focus {
  outline: none;
  border-color: #3B82F6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input:disabled {
  background: #F1F5F9;
  cursor: not-allowed;
}

.button-group {
  display: flex;
  gap: 10px;
  margin-top: 10px;
}

.btn {
  flex: 1;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-primary {
  background: linear-gradient(135deg, #3B82F6, #2563EB);
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(59, 130, 246, 0.4);
}

.btn-secondary {
  background: #F1F5F9;
  color: #475569;
  border: 2px solid #E2E8F0;
}

.btn-secondary:hover:not(:disabled) {
  background: #E2E8F0;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.mode-selector {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.mode-btn {
  flex: 1;
  padding: 12px;
  border: 2px solid #E2E8F0;
  border-radius: 8px;
  background: #F8FAFC;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.mode-btn.active {
  background: linear-gradient(135deg, #3B82F6, #2563EB);
  color: white;
  border-color: #3B82F6;
}

.mode-btn:hover:not(.active) {
  background: #E2E8F0;
}

.toggle-group {
  display: flex;
  gap: 10px;
}

.toggle-btn {
  flex: 1;
  padding: 10px;
  border: 2px solid #E2E8F0;
  border-radius: 8px;
  background: #F8FAFC;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.toggle-btn:hover:not(:disabled) {
  background: #E2E8F0;
  transform: translateY(-1px);
}

.toggle-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.status-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.status-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px;
  background: #F8FAFC;
  border-radius: 8px;
}

.status-label {
  font-size: 0.85rem;
  color: #64748B;
  font-weight: 500;
}

.status-value {
  font-size: 0.95rem;
  font-weight: 600;
}

.status-value.connected {
  color: #10B981;
}

.status-value.disconnected {
  color: #EF4444;
}

.status-value.enabled {
  color: #10B981;
}

.status-value.disabled {
  color: #64748B;
}

.media-preview-section {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.preview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
}

.preview-header h3 {
  font-size: 1.2rem;
  font-weight: 600;
  color: #1E293B;
  margin: 0;
}

.preview-status {
  display: flex;
  gap: 8px;
}

.audio-indicator, .video-indicator {
  font-size: 1.2rem;
}

.video-container {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #000000;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.local-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.audio-only-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  color: #64748B;
}

.audio-wave {
  display: flex;
  align-items: center;
  gap: 4px;
}

.wave-bar {
  width: 4px;
  height: 30px;
  background: linear-gradient(135deg, #3B82F6, #2563EB);
  border-radius: 2px;
  animation: wave 1s ease-in-out infinite;
}

.wave-bar:nth-child(1) { animation-delay: 0s; }
.wave-bar:nth-child(2) { animation-delay: 0.1s; }
.wave-bar:nth-child(3) { animation-delay: 0.2s; }
.wave-bar:nth-child(4) { animation-delay: 0.3s; }
.wave-bar:nth-child(5) { animation-delay: 0.4s; }

@keyframes wave {
  0%, 100% { height: 10px; }
  50% { height: 30px; }
}

.audio-only-placeholder p {
  font-size: 1rem;
  font-weight: 600;
}

.log-section {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  max-height: 600px;
  display: flex;
  flex-direction: column;
}

.log-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 15px;
}

.log-header h3 {
  font-size: 1.2rem;
  font-weight: 600;
  color: #1E293B;
  margin: 0;
}

.clear-btn {
  padding: 6px 12px;
  border: 2px solid #E2E8F0;
  border-radius: 6px;
  background: #F8FAFC;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.clear-btn:hover {
  background: #E2E8F0;
}

.log-container {
  flex: 1;
  overflow-y: auto;
  background: #F8FAFC;
  border-radius: 8px;
  padding: 10px;
}

.log-item {
  display: flex;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 6px;
  margin-bottom: 8px;
  font-size: 0.9rem;
  line-height: 1.4;
}

.log-item.info {
  background: #EFF6FF;
  border-left: 3px solid #3B82F6;
}

.log-item.success {
  background: #D1FAE5;
  border-left: 3px solid #10B981;
}

.log-item.error {
  background: #FEE2E2;
  border-left: 3px solid #EF4444;
}

.log-time {
  font-family: 'Courier New', monospace;
  color: #64748B;
  font-weight: 500;
  min-width: 80px;
}

.log-message {
  flex: 1;
  color: #1E293B;
}

.log-container::-webkit-scrollbar {
  width: 6px;
}

.log-container::-webkit-scrollbar-track {
  background: #F1F5F9;
  border-radius: 3px;
}

.log-container::-webkit-scrollbar-thumb {
  background: #CBD5E1;
  border-radius: 3px;
}

.log-container::-webkit-scrollbar-thumb:hover {
  background: #94A3B8;
}

@media (max-width: 1200px) {
  .main-content {
    grid-template-columns: 1fr;
  }
}
</style>

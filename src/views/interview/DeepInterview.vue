<template>
  <div class="page-wrapper">
    <div class="deep-interview-container">
      <!-- Main Content Area -->
      <div class="main-stage">
        <!-- Stage: Video Area -->
        <div class="stage-center">
          <!-- Primary Interviewer (Host) -->
          <div class="video-card primary-feed">
            <div class="feed-content">
              <!-- 虚拟人视频容器 -->
              <div :ref="(el) => avatarWrapper = el as HTMLDivElement" class="avatar-wrapper wrapper">
                <div v-if="!avatarConnected" class="avatar-placeholder">
                  主
                </div>
              </div>
              <div class="feed-status">
                <span class="status-icon" :class="{ active: avatarConnected }">🎙️</span>
              </div>
            </div>
            
            <div class="feed-info bottom-left">
              <span class="participant-name">技术面试官</span>
            </div>
          </div>
          
          <!-- Self View (PIP) -->
          <div class="video-card self-feed">
            <GetCaremaVue class="camera-video" />
            <div class="feed-info bottom-left">
              <span class="participant-name">我</span>
              <span class="mic-status" :class="{ muted: isMuted }">
                {{ isMuted ? '🔇' : '🎙️' }}
              </span>
            </div>
          </div>
        </div>

        <!-- Right Sidebar: Participants -->
        <div class="sidebar-panel">
          <div class="sidebar-header">
            <span class="title">参会人员</span>
            <span class="count">{{ interviewers.length + 1 }}</span>
          </div>
          
          <div class="participants-list">
            <!-- Host -->
            <div class="participant-row">
              <div class="avatar small">主</div>
              <div class="info">
                <span class="name">技术面试官</span>
                <span class="role">主持人</span>
              </div>
              <div class="status">
                <span class="icon active">🎙️</span>
              </div>
            </div>

            <!-- Other Interviewers -->
            <div 
              v-for="(person, index) in interviewers" 
              :key="index"
              class="participant-row"
            >
              <div class="avatar small" :class="{ 'offline': !person.cameraEnabled }">
                {{ person.name.charAt(0) }}
              </div>
              <div class="info">
                <span class="name">{{ person.name }}</span>
                <span class="role">{{ person.role }}</span>
              </div>
              <div class="status">
                <span class="icon" :class="{ active: person.isSpeaking }">
                  {{ person.isSpeaking ? '🎙️' : '🔇' }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    
      <!-- Control Bar -->
      <div class="control-bar-wrapper">
        <div class="control-bar">
          <div class="control-group left">
            <div class="time-display">00:12:45</div>
          </div>
          
          <div class="control-group center">
            <button class="control-btn" @click="toggleMute" :class="{ 'off': isMuted }">
              <span class="btn-icon">{{ isMuted ? '🔇' : '🎙️' }}</span>
            </button>
            <button class="control-btn" @click="toggleCamera" :class="{ 'off': !localCameraEnabled }">
              <span class="btn-icon">{{ localCameraEnabled ? '📹' : '🚫' }}</span>
            </button>
            <button class="control-btn" @click="toggleChat" :class="{ 'active': chatVisible }">
              <span class="btn-icon">💬</span>
            </button>
            <button class="control-btn danger">
              <span class="btn-icon">📞</span>
            </button>
          </div>
          
          <div class="control-group right">
            <button class="text-btn">设置</button>
          </div>
        </div>
      </div>
    
      <!-- Chat Drawer -->
      <transition name="slide-right">
        <div class="chat-drawer" v-show="chatVisible">
          <div class="drawer-header">
            <h3>聊天</h3>
            <button class="close-btn" @click="chatVisible = false">×</button>
          </div>
          <div class="drawer-content">
            <DifyChatBoxWithVoiceVue
              ref="difyChatBoxRef"
              :messageHistory="messages"
              :apiKeyId="2"
              :visible="chatVisible"
              :autoSend="true"
              :enableVoice="true"
              @stream-chunk="handleStreamChunk"
            />
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, onMounted, onUnmounted } from "vue";
import GetCaremaVue from "@/components/media/GetCarema.vue";
import DifyChatBoxWithVoiceVue from "@/components/chat/DifyChatBoxWithVoice.vue";
import VisualHuman from "@/utils/visualHuman";

// Interfaces
interface DifyFile {
  id: string;
  name: string;
  size: number;
  mime_type: string;
}

interface Message {
  role: 'user' | 'ai';
  content: string;
  time?: string;
  files?: DifyFile[];
  [key: string]: any;
}

// State
const messages = ref<Message[]>([]);
const chatVisible = ref(false);
const difyChatBoxRef = ref<InstanceType<typeof DifyChatBoxWithVoiceVue>>();
const localCameraEnabled = ref(true);
const isMuted = ref(true);

// 虚拟人相关状态
const avatarWrapper = ref<HTMLDivElement>();
const avatarConnected = ref(false);
const avatarError = ref<string | null>(null);
let visualHuman: VisualHuman | null = null;

// Mock Interviewers Data
const interviewers = ref([
  { name: 'Sarah', role: '产品经理', cameraEnabled: true, isSpeaking: false },
  { name: 'Mike', role: '技术主管', cameraEnabled: false, isSpeaking: true },
  { name: 'David', role: '人力资源', cameraEnabled: true, isSpeaking: false },
]);

// Methods
const toggleChat = () => {
  chatVisible.value = !chatVisible.value;
};

const toggleCamera = () => {
  localCameraEnabled.value = !localCameraEnabled.value;
};

// 记录上一次发送的文字，用于判断是否需要新段落
let lastChunkTime = 0;
const CHUNK_INTERVAL = 2000; // 2秒内的片段认为是同一段落

const handleStreamChunk = (chunk: string) => {
  if (!visualHuman || !chunk) return;

  const now = Date.now();
  const isFirst = now - lastChunkTime > CHUNK_INTERVAL;
  lastChunkTime = now;

  // 驱动虚拟人动作
  visualHuman.setTextStream(chunk, isFirst);
};

const toggleMute = () => {
  if (isMuted.value) {
    difyChatBoxRef.value?.startRecording();
    isMuted.value = false;
  } else {
    difyChatBoxRef.value?.stopRecording();
    isMuted.value = true;
  }
};

// Sync mute state with recording status
watch(() => difyChatBoxRef.value?.isRecording, (isRecording) => {
  if (isRecording !== undefined) {
    isMuted.value = !isRecording;
  }
});

// 启动虚拟人
const startAvatar = () => {
  if (!avatarWrapper.value) {
    console.error("avatarWrapper未定义");
    return;
  }

  console.log("准备启动虚拟人, wrapper:", avatarWrapper.value);

  try {
    console.log("VisualHuman 模块:", VisualHuman);
    visualHuman = new VisualHuman();
    console.log("visualHuman 实例:", visualHuman);
    console.log("avatarPlatform:", visualHuman.avatarPlatform);

    visualHuman.start(avatarWrapper.value);
    avatarConnected.value = true;
    avatarError.value = null;
  } catch (e: any) {
    console.error("虚拟人启动失败:", e);
    avatarError.value = e?.message || e?.toString() || "虚拟人启动失败";
    avatarConnected.value = false;
  }
};

// 停止虚拟人
const stopAvatar = () => {
  if (visualHuman) {
    try {
      visualHuman.stop();
      visualHuman.destroy();
      visualHuman = null;
      avatarConnected.value = false;
    } catch (e: any) {
      console.error("虚拟人停止失败:", e);
    }
  }
};

// 页面加载时启动虚拟人
onMounted(() => {
  // 延迟启动，确保DOM渲染完成
  setTimeout(() => {
    startAvatar();
  }, 500);
});

// 页面卸载时停止虚拟人
onUnmounted(() => {
  stopAvatar();
});
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  background-color: #0f172a; /* Slate-900 */
  overflow: hidden;
  font-family: 'Inter', -apple-system, sans-serif;
  color: #f8fafc;
}

.deep-interview-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  position: relative;
}

/* Main Stage Layout */
.main-stage {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.stage-center {
  flex: 1;
  position: relative;
  background: #000;
  display: flex;
  align-items: stretch;
  justify-content: stretch;
  padding: 0;
}

/* Video Cards */
.video-card {
  position: relative;
  overflow: hidden;
  background: #1e293b;
  margin: 0;
  padding: 0;
}

.primary-feed {
  width: 100%;
  height: 100%;
  display: block;
  margin: 0;
  padding: 0;
}

.feed-content {
  display: block;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  position: relative;
}

.avatar-placeholder {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: #334155;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 600;
  color: #e2e8f0;
}

.avatar-wrapper {
  width: 100%;
  height: 100%;
  min-height: 500px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: #000;
  position: relative;
  overflow: hidden;
}

.avatar-wrapper :deep(video) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: relative;
  z-index: 1;
}

.feed-status {
  height: 24px;
}

.status-icon {
  font-size: 16px;
  opacity: 0.5;
}

.status-icon.active {
  opacity: 1;
}

/* Self Feed (PIP) */
.self-feed {
  position: absolute;
  bottom: 24px;
  right: 24px;
  width: 280px;
  aspect-ratio: 16/9;
  border-radius: 8px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: #1e293b;
  z-index: 10;
}

.camera-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Feed Info Overlays */
.feed-info {
  position: absolute;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 5;
  background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
  width: 100%;
}

.feed-info.bottom-left { bottom: 0; left: 0; }

.participant-name {
  font-size: 13px;
  font-weight: 500;
  color: white;
  text-shadow: 0 1px 2px rgba(0,0,0,0.5);
}

.mic-status {
  font-size: 14px;
  margin-left: auto;
}

.mic-status.muted {
  opacity: 0.7;
}

/* Sidebar */
.sidebar-panel {
  width: 320px;
  background: #1e293b;
  border-left: 1px solid #334155;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  height: 56px;
  padding: 0 20px;
  border-bottom: 1px solid #334155;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sidebar-header .title {
  font-size: 14px;
  font-weight: 600;
  color: #f1f5f9;
}

.sidebar-header .count {
  background: #334155;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  color: #cbd5e1;
}

.participants-list {
  flex: 1;
  overflow-y: auto;
}

.participant-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  transition: background 0.2s;
}

.participant-row:hover {
  background: rgba(255, 255, 255, 0.02);
}

.avatar.small {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #475569;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: #f1f5f9;
}

.info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.info .name {
  font-size: 14px;
  color: #f1f5f9;
}

.info .role {
  font-size: 12px;
  color: #94a3b8;
}

.status .icon {
  font-size: 14px;
  opacity: 0.3;
}

.status .icon.active {
  opacity: 1;
}

/* Control Bar */
.control-bar-wrapper {
  height: 80px;
  background: #0f172a;
  border-top: 1px solid #334155;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 20;
}

.control-bar {
  width: 100%;
  max-width: 1200px;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.control-group {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
}

.control-group.center {
  justify-content: center;
}

.control-group.right {
  justify-content: flex-end;
}

.time-display {
  font-family: 'Roboto Mono', monospace;
  color: #cbd5e1;
  font-size: 14px;
}

.control-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid #334155;
  background: #1e293b;
  color: #f1f5f9;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.control-btn:hover {
  background: #334155;
}

.control-btn.active {
  background: #3b82f6;
  border-color: #3b82f6;
  color: white;
}

.control-btn.off {
  background: #ef4444;
  border-color: #ef4444;
  color: white;
}

.control-btn.danger {
  background: #ef4444;
  border-color: #ef4444;
  color: white;
}

.btn-icon {
  font-size: 20px;
}

.text-btn {
  background: none;
  border: none;
  color: #cbd5e1;
  font-size: 14px;
  cursor: pointer;
}

.text-btn:hover {
  color: white;
}

/* Chat Drawer */
.chat-drawer {
  position: absolute;
  top: 0;
  right: 0;
  width: 360px;
  height: 100%;
  background: #ffffff;
  z-index: 100;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
}

.drawer-header {
  height: 56px;
  padding: 0 20px;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.drawer-header h3 {
  margin: 0;
  font-size: 16px;
  color: #1e293b;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  color: #94a3b8;
  cursor: pointer;
  padding: 0;
  line-height: 1;
}

.close-btn:hover {
  color: #64748b;
}

.drawer-content {
  flex: 1;
  overflow: hidden;
}

/* Transitions */
.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.3s ease;
}

.slide-right-enter-from,
.slide-right-leave-to {
  transform: translateX(100%);
}

@media (max-width: 1024px) {
  .sidebar-panel {
    display: none; /* Hide sidebar on smaller screens */
  }
}
</style>

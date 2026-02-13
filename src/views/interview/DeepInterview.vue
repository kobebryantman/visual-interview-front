<template>
  <div class="page-wrapper">
    <div class="deep-interview-container">
      <!-- 主内容区域 -->
      <div class="main-content">
        <!-- 左侧摄像头区域 -->
        <div class="camera-section">
          <!-- 对面摄像头（预留虚拟形象位置） -->
          <div class="camera-container remote-camera">
            <div class="camera-placeholder">
              <div class="camera-icon">📷</div>
              <div class="camera-label">面试官</div>
            </div>
            <div class="camera-controls">
              <span class="camera-status online">在线</span>
            </div>
          </div>
          
          <!-- 自己的摄像头 -->
          <div class="camera-container local-camera">
            <GetCaremaVue class="camera-video" />
          <div class="camera-controls">
            <span class="camera-status online">我的摄像头</span>
            <button class="control-btn toggle-btn" @click="toggleCamera">
              {{ localCameraEnabled ? '📹' : '🔴' }}
            </button>
          </div>
        </div>
      </div>
      
      <!-- 右侧面试官列表 -->
      <div class="interviewers-section">
        <div class="section-title">其他面试官</div>
        <div class="interviewers-list">
          <div 
            v-for="(interviewer, index) in interviewers" 
            :key="index"
            class="interviewer-item"
          >
            <div class="interviewer-camera" :class="{ 'camera-off': !interviewer.cameraEnabled }">
              <div class="camera-placeholder">
                <div class="camera-icon">👤</div>
                <div class="interviewer-name">{{ interviewer.name }}</div>
              </div>
            </div>
            <div class="interviewer-status">
              <span class="mic-status muted">🔇 闭麦</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 底部工具栏 -->
    <div class="toolbar">
      <button class="toolbar-btn" @click="toggleMute">
        {{ isMuted ? '🔇 闭麦' : '🎤 开麦' }}
      </button>
      <button class="toolbar-btn" @click="toggleCamera">
        {{ localCameraEnabled ? '📹 摄像头开' : '🔴 摄像头关' }}
      </button>
      <button class="toolbar-btn">
        📝 记录
      </button>
      <button class="toolbar-btn">
        🎧 耳麦
      </button>
      <button class="toolbar-btn">
        ⚙️ 设置
      </button>
      <button class="toolbar-btn" @click="toggleChat">
        {{ chatVisible ? '💬 关闭对话' : '💬 打开对话' }}
      </button>
      <button class="toolbar-btn end-btn">
        📞 结束面试
      </button>
    </div>
    
    <!-- 语音对话框 -->
    <div class="chat-overlay" v-show="chatVisible">
      <DifyChatBoxWithVoiceVue 
        ref="difyChatBoxRef"
        :messageHistory="messages"
        :apiKeyId="1"
        :visible="chatVisible"
        :autoSend="true"
        :enableVoice="true"
      />
    </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch, nextTick } from "vue";
import GetCaremaVue from "@/components/media/GetCarema.vue";
import DifyChatBoxWithVoiceVue from "@/components/chat/DifyChatBoxWithVoice.vue";

// 消息列表
interface DifyFile {
  id: string;
  name: string;
  size: number;
  url: string;
}

interface Message {
  role: 'user' | 'ai';
  content: string;
  time?: string;
  files?: DifyFile[];
  [key: string]: any;
}

const messages = ref<Message[]>([]);
const chatVisible = ref(false);
const difyChatBoxRef = ref<InstanceType<typeof DifyChatBoxWithVoiceVue>>();

const toggleChat = () => {
  chatVisible.value = !chatVisible.value;
};

// 摄像头状态
const localCameraEnabled = ref(true);
const isMuted = ref(true);

// 其他面试官列表
const interviewers = ref([
  { name: '张经理', cameraEnabled: true },
  { name: '李总监', cameraEnabled: false },
  { name: '王顾问', cameraEnabled: true },
  { name: '刘HR', cameraEnabled: false },
  { name: '陈技术', cameraEnabled: true },
]);

// 切换摄像头
const toggleCamera = () => {
  localCameraEnabled.value = !localCameraEnabled.value;
  // 实际项目中这里应该调用摄像头控制API
};

// 切换麦克风
const toggleMute = () => {
  if (isMuted.value) {
    // 开启麦克风 -> 开始录音
    difyChatBoxRef.value?.startRecording();
    isMuted.value = false;
  } else {
    // 关闭麦克风 -> 停止录音
    difyChatBoxRef.value?.stopRecording();
    isMuted.value = true;
  }
};

// 监听录音状态变化，同步到 isMuted
watch(() => difyChatBoxRef.value?.isRecording, (isRecording) => {
  if (isRecording !== undefined) {
    isMuted.value = !isRecording;
  }
});
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.deep-interview-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  background-color: #f5f7fa;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.main-content {
  display: flex;
  flex: 1;
  padding: 20px;
  gap: 20px;
  overflow: hidden;
}

/* 左侧摄像头区域 */
.camera-section {
  flex: 3;
  display: flex;
  gap: 20px;
  flex-direction: column;
}

.camera-container {
  position: relative;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  border: 1px solid #e4e7ed;
}

.remote-camera {
  flex: 2;
  min-height: 400px;
}

.local-camera {
  flex: 1;
  min-height: 200px;
}

.camera-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.camera-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #333333 0%, #666666 100%);
  color: white;
}

.camera-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.camera-label,
.interviewer-name {
  font-size: 18px;
  font-weight: 500;
}

.camera-controls {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
}

.camera-status {
  font-size: 14px;
  font-weight: 500;
}

.camera-status.online {
  color: #000000;
}

.control-btn {
  background: transparent;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.control-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* 右侧面试官区域 */
.interviewers-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border: 1px solid #e4e7ed;
  overflow: hidden;
}

.section-title {
  padding: 16px;
  font-size: 16px;
  font-weight: 600;
  border-bottom: 1px solid #e4e7ed;
  background-color: #fafafa;
}

.interviewers-list {
  flex: 1;
  padding: 16px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 12px;
  overflow-y: auto;
}

.interviewer-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.interviewer-camera {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  background-color: #f0f2f5;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e4e7ed;
}

/* 摄像头关闭样式（非纯黑色） */
.interviewer-camera.camera-off {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  filter: grayscale(0.8);
}

.interviewer-camera.camera-off .camera-icon {
  opacity: 0.6;
}

.interviewer-status {
  display: flex;
  justify-content: center;
  font-size: 12px;
  color: #606266;
}

.mic-status.muted {
  color: #666666;
}

/* 底部工具栏 */
.toolbar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background-color: #fff;
  border-top: 1px solid #e4e7ed;
  box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.05);
}

.toolbar-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background-color: #f0f2f5;
  border: 1px solid #dcdfe6;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #606266;
  cursor: pointer;
  transition: all 0.3s ease;
}

.toolbar-btn:hover {
  background-color: #e4e7ed;
  border-color: #c6e2ff;
  color: #000000;
}

.toolbar-btn:active {
  transform: translateY(1px);
}

.toolbar-btn.end-btn {
  background-color: #000000;
  border-color: #000000;
  color: white;
}

.toolbar-btn.end-btn:hover {
  background-color: #333333;
  border-color: #333333;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .camera-section {
    flex-direction: column;
  }
  
  .interviewers-list {
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  }
}

@media (max-width: 768px) {
  .main-content {
    flex-direction: column;
  }
  
  .remote-camera {
    min-height: 300px;
  }
  
  .local-camera {
    min-height: 150px;
  }
  
  .toolbar {
    flex-wrap: wrap;
    gap: 8px;
  }
  
  .toolbar-btn {
    padding: 8px 16px;
    font-size: 13px;
  }
}

/* 滚动条样式 */
.interviewers-list::-webkit-scrollbar {
  width: 6px;
}

.interviewers-list::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.interviewers-list::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.interviewers-list::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

.chat-overlay {
  position: absolute;
  bottom: 90px;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  z-index: 100;
}
</style>
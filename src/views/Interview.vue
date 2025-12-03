<template>
  <div class="interview-container">
    <!-- 顶部区域：标题和计时器 -->
    <div class="header-section">
      <h1 class="page-title">多模态面试系统</h1>
      <div class="timer-container">
        <div class="timer-display">
          <span class="time-label">剩余时间</span>
          <span class="time-value">29:58</span>
        </div>
      </div>
    </div>

    <!-- 主内容区域 -->
    <div class="main-content">
      <!-- 左侧区域：摄像头和情绪检测 -->
      <div class="left-panel">
        <div class="camera-section card">
          <div class="section-header">
            <h2>摄像头反馈</h2>
            <div class="controls">
              <button class="control-btn">📷</button>
              <button class="control-btn">🔇</button>
            </div>
          </div>
          <div class="camera-feed">
            <GetCaremaVue class="camera-view" />
          </div>
        </div>

        <div class="scoring-section card">
          <h2>实时评分</h2>
          <div class="score-grid">
            <div class="score-item">
              <div class="score-label">综合评分</div>
              <div class="score-value">86</div>
            </div>
            <div class="score-item">
              <div class="score-label">完成度</div>
              <div class="score-value">90%</div>
            </div>
            <div class="score-item">
              <div class="score-label">情绪稳定</div>
              <div class="score-value">75%</div>
            </div>
            <div class="score-item">
              <div class="score-label">流畅度</div>
              <div class="score-value">88</div>
            </div>
            <div class="score-item">
              <div class="score-label">内容质量</div>
              <div class="score-value">82</div>
            </div>
            <div class="score-item">
              <div class="score-label">逻辑性</div>
              <div class="score-value">91</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 中间区域：对话和问题 -->
      <div class="center-panel">
        <div class="current-question card">
          <CurrentQuestionVue :messages="messages" />
        </div>

        <div class="conversation-section card">
          <h2>实时对话</h2>
          <div class="chat-container">
            <ConversationVue :messages="messages" />
          </div>
        </div>
      </div>

      <!-- 右侧区域：输入和评分 -->
      <div class="right-panel">
        <div class="input-section card">
          <h2>回答输入</h2>
          <textarea 
            class="response-input" 
            placeholder="在此输入你的回答..."
            rows="4"
          ></textarea>
          <div class="input-footer">
            <span class="char-count">0/500</span>
            <button class="submit-btn">提交回答</button>
          </div>
        </div>

       

        <div class="voice-section card">
          <h2>语音输入</h2>
          <div class="waveform-display">
            <div class="wave-bar" style="height: 20%"></div>
            <div class="wave-bar" style="height: 60%"></div>
            <div class="wave-bar" style="height: 40%"></div>
            <div class="wave-bar" style="height: 80%"></div>
            <div class="wave-bar" style="height: 30%"></div>
            <div class="wave-bar" style="height: 50%"></div>
            <div class="wave-bar" style="height: 70%"></div>
            <div class="wave-bar" style="height: 40%"></div>
            <div class="wave-bar" style="height: 30%"></div>
             <div class="wave-bar" style="height: 30%"></div>
            <div class="wave-bar" style="height: 50%"></div>
            <div class="wave-bar" style="height: 70%"></div>
            <div class="wave-bar" style="height: 40%"></div>
            <div class="wave-bar" style="height: 30%"></div>
            <div class="wave-bar" style="height: 60%"></div>
             <div class="wave-bar" style="height: 30%"></div>
            <div class="wave-bar" style="height: 50%"></div>
            <div class="wave-bar" style="height: 70%"></div>
            <div class="wave-bar" style="height: 40%"></div>
            <div class="wave-bar" style="height: 30%"></div>
            <div class="wave-bar" style="height: 60%"></div>
             <div class="wave-bar" style="height: 30%"></div>
            <div class="wave-bar" style="height: 50%"></div>
            <div class="wave-bar" style="height: 70%"></div>
            <div class="wave-bar" style="height: 40%"></div>
            <div class="wave-bar" style="height: 30%"></div>
            <div class="wave-bar" style="height: 60%"></div>
          </div>
          <TestView />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { TestView } from ".";
import { GetCaremaVue, ConversationVue, CurrentQuestionVue } from "@/components";
import type { Message } from "@/components/Conversation.vue";

// 模板页面，数据和逻辑后续可接真实接口
const audioData = ref(null);
const cameraData = ref(null);
const textData = ref([]);
const emotionData = ref({
  happy: 0.75,
  neutral: 0.2,
  nervous: 0.05,
});
const remainingTime = ref("29:58");
const currentQuestion = ref("请介绍一下你在项目中遇到的技术挑战以及你是如何解决的？");
const userResponse = ref("");
const charCount = ref(0);

// 模拟对话数据
const messages = ref<Array<Message>>([
  {
    role: 'ai',
    content: '你好！欢迎参加今天的面试。我是你的面试官AI，让我们开始吧。',
    time: '10:30'
  },
  {
    role: 'user',
    content: '你好！我很高兴能参加这次面试。',
    time: '10:31'
  },
  {
    role: 'ai',
    content: '请介绍一下你在项目中遇到的技术挑战以及你是如何解决的？',
    time: '10:31'
  }
]);

// 格式化时间显示
const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};
</script>

<style scoped>
.interview-container {
  max-height: 90vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #f6f6f6 100%);
  border-radius: 16px;
  padding: 10px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  overflow: hidden;
}

.header-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 0 10px;
}

.page-title {
  font-size: 25px;
  font-weight: 700;
  color: #2d3748;
  margin: 0;
}

.timer-container {
  background: white;
  border-radius: 12px;
  padding: 12px 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.timer-display {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.time-label {
  font-size: 14px;
  color: #718096;
  margin-bottom: 4px;
}

.time-value {
  font-size: 20px;
  font-weight: 700;
  color: #e53e3e;
}

.main-content {
  display: grid;
  grid-template-columns: 1fr 1.5fr 1fr;
  grid-template-rows: 1fr auto;
  gap: 20px;
  height: calc(100vh - 150px);
  overflow-y: hidden;
}

.left-panel,
.center-panel,
.right-panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
  height: 100%;
}

.card {
  background: rgb(255, 255, 255);
  border-radius: 10px;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
  padding: 10px;
  transition: all 0.3s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-header h2 {
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
  margin: 0;
}

.controls {
  display: flex;
  gap: 8px;
}

.control-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f7fafc;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.control-btn:hover {
  background: #ebf8ff;
  border-color: #bee3f8;
}

.camera-feed {
  min-height: 0;
  height: 40%;
  background: #f0f4f8;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.camera-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: 40vh;
}

.camera-section .camera-feed {
  flex: 1;
  min-height: 0;
}

.camera-view {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.emotion-section h2 {
  margin-bottom: 20px;
}

.emotion-meter {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.emotion-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.emotion-icon {
  font-size: 24px;
  width: 40px;
  text-align: center;
}

.emotion-info {
  flex: 1;
}

.emotion-name {
  font-size: 14px;
  font-weight: 500;
  color: #4a5568;
  display: block;
  margin-bottom: 6px;
}

.progress-bar {
  height: 8px;
  background: #e2e8f0;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #48bb78, #38a169);
  border-radius: 4px;
}

.progress-fill.neutral {
  background: linear-gradient(90deg, #ecc94b, #d69e2e);
}

.progress-fill.nervous {
  background: linear-gradient(90deg, #e53e3e, #c53030);
}

.emotion-percent {
  font-size: 14px;
  font-weight: 600;
  color: #2d3748;
  width: 40px;
  text-align: right;
}

.current-question h2 {
  margin-bottom: 16px;
}

.question-text {
  font-size: 16px;
  line-height: 1.6;
  color: #4a5568;
  margin: 0;
  padding: 16px;
  background: #f7fafc;
  border-radius: 12px;
  border-left: 4px solid #4299e1;
}

.conversation-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.conversation-section h2 {
  margin-bottom: 16px;
}

.chat-container {
  flex: 1;
  overflow-y: hidden;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  background: #f7fafc;
  border-radius: 12px;
  min-height: 0;
}

.message {
  display: flex;
  gap: 12px;
  max-width: 90%;
}

.ai-message {
  align-self: flex-start;
}

.user-message {
  align-self: flex-end;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #4299e1;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.user-message .avatar {
  background: #48bb78;
}

.message-content {
  padding: 12px 16px;
  border-radius: 18px;
  font-size: 14px;
  line-height: 1.5;
}

.ai-message .message-content {
  background: white;
  border: 1px solid #e2e8f0;
  border-top-left-radius: 4px;
}

.user-message .message-content {
  background: #ebf8ff;
  border: 1px solid #bee3f8;
  border-top-right-radius: 4px;
}

.input-section {
  flex: 0 0 auto;
}

.input-section h2 {
  margin-bottom: 16px;
}

.response-input {
  width: 100%;
  padding: 16px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  font-family: inherit;
  font-size: 14px;
  resize: none;
  margin-bottom: 16px;
  transition: border-color 0.2s;
}

.response-input:focus {
  outline: none;
  border-color: #4299e1;
  box-shadow: 0 0 0 3px rgba(66, 153, 225, 0.1);
}

.input-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.char-count {
  font-size: 14px;
  color: #718096;
}

.submit-btn {
  background: #4299e1;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px 24px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.submit-btn:hover {
  background: #3182ce;
}

.scoring-section {
  flex: 1;
  height: 70%;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.scoring-section h2 {
  margin-bottom: 16px;
}

.scoring-section .score-grid {
  flex: 1;
  overflow-y: auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.score-item {
  background: #f7fafc;
  border-radius: 12px;
  padding: 16px;
  text-align: center;
  transition: transform 0.2s;
}

.score-item:hover {
  transform: scale(1.03);
}

.score-label {
  font-size: 13px;
  color: #718096;
  margin-bottom: 8px;
}

.score-value {
  font-size: 20px;
  font-weight: 700;
  color: #2d3748;
}

.voice-section {
  flex: 0 0 auto;
}

.voice-section h2 {
  margin-bottom: 16px;
}

.waveform-display {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 4px;
  height: 80px;
  background: #f0f4f8;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}

.wave-bar {
  width: 6px;
  background: linear-gradient(to top, #4299e1, #63b3ed);
  border-radius: 3px;
  transition: height 0.2s ease;
}

@media (max-width: 1400px) {
  .main-content {
    grid-template-columns: 1fr 1fr 1fr;
  }
  
  .camera-feed {
    min-height: 220px;
  }
  
  .chat-container {
    min-height: 280px;
  }
}

@media (max-width: 1200px) {
  .main-content {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    height: auto;
  }
  
  .left-panel, .center-panel, .right-panel {
    grid-column: 1;
  }
}
</style>

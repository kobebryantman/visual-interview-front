<template>
  <div class="ai-interviewer-chat">
    <div class="chat-container">
      <!-- AI机器人消息 -->
      <div class="message ai-message">
        <div class="avatar ai-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="#007bff" stroke-width="2">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8"/>
          </svg>
        </div>
        <div class="message-content">
          <div class="message-bubble ai-bubble">
            <p>请介绍你的项目经验</p>
          </div>
        </div>
      </div>

      <!-- 用户消息 -->
      <div class="message user-message">
        <div class="message-content">
          <div class="message-bubble user-bubble">
            <p>我在XX项目中负责核心开发，主要使用Vue3和TypeScript构建前端架构，实现了组件化开发...</p>
          </div>
        </div>
        <div class="avatar user-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="2">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8"/>
          </svg>
        </div>
      </div>

      <!-- AI机器人消息2 -->
      <div class="message ai-message">
        <div class="avatar ai-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="#007bff" stroke-width="2">
            <circle cx="12" cy="8" r="4"/>
            <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8"/>
          </svg>
        </div>
        <div class="message-content">
          <div class="message-bubble ai-bubble">
            <p>很好！能详细说说你在项目中遇到的最大挑战是什么？</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({ name: 'AIInterviewerChat' })
</script>

<style scoped>
.ai-interviewer-chat {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.chat-container {
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.message {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.ai-message {
  flex-direction: row;
}

.user-message {
  flex-direction: row-reverse;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ai-avatar {
  background: #e3f2fd;
}

.user-avatar {
  background: #f5f5f5;
}

.ai-avatar svg,
.user-avatar svg {
  width: 24px;
  height: 24px;
}

.message-content {
  flex: 1;
  max-width: calc(100% - 52px);
}

.message-bubble {
  padding: 12px 16px;
  border-radius: 12px;
  line-height: 1.5;
}

.ai-bubble {
  background: #e3f2fd;
  color: #333;
  border-top-left-radius: 4px;
}

.user-bubble {
  background: #007bff;
  color: white;
  border-top-right-radius: 4px;
}

.message-bubble p {
  margin: 0;
  font-size: 14px;
}
</style>

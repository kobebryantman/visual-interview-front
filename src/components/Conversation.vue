<template>
  <div class="conversation-container">
    <div 
      v-for="(message, index) in messages" 
      :key="index" 
      :class="['message', message.role === 'user' ? 'user-message' : 'ai-message']"
    >
      <div class="avatar">{{ message.role === 'user' ? '我' : 'AI' }}</div>
      <div class="message-content">
        {{ message.content }}
        <div class="message-time">{{ message.time || formatTime(new Date()) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ref, nextTick, watchEffect } from 'vue';
// 定义消息类型
export interface Message {
  role: 'user' | 'ai';
  content: string;
  time?: string;
  [key: string]: any;
}
// 创建容器引用
const conversationContainer = ref<HTMLElement>();
// 接收messages数组作为props
const props = defineProps<{
  messages: Message[];
}>();

// 格式化时间函数
const formatTime = (date: Date): string => {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

// 滚动到底部的函数 TODO
const scrollToBottom = () => {
  nextTick(() => {
    if (conversationContainer.value) {
      conversationContainer.value.scrollTop = conversationContainer.value.scrollHeight;
    }
  });
};

// 监听消息变化，自动滚动到底部
watchEffect(() => {
  // 当消息数量变化时自动滚动
  if (props.messages.length > 0) {
    scrollToBottom();
  }
});

</script>

<style scoped>
.conversation-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 10px;
  height: 100%;
  width: 100%;
  overflow-y: scroll;
  box-sizing: border-box;
}

.message {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  max-width: 80%;
  animation: fadeIn 0.3s ease;
}

.ai-message {
  align-self: flex-start;
}

.user-message {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  flex-shrink: 0;
}

.ai-message .avatar {
  background-color: #4299e1;
  color: white;
}

.user-message .avatar {
  background-color: #48bb78;
  color: white;
}

.message-content {
  padding: 12px 16px;
  border-radius: 18px;
  position: relative;
  word-wrap: break-word;
  line-height: 1.4;
}

.ai-message .message-content {
  background-color: #e2e8f0;
  color: #2d3748;
  border-bottom-left-radius: 4px;
}

.user-message .message-content {
  background-color: #4299e1;
  color: white;
  border-bottom-right-radius: 4px;
}

.message-time {
  font-size: 11px;
  opacity: 0.7;
  margin-top: 4px;
  text-align: right;
}

.user-message .message-time {
  color: rgba(255, 255, 255, 0.8);
}

.ai-message .message-time {
  color: rgba(0, 0, 0, 0.6);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* 滚动条样式 */
.conversation-container::-webkit-scrollbar {
  width: 6px;
}

.conversation-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.conversation-container::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 3px;
}

.conversation-container::-webkit-scrollbar-thumb:hover {
  background: #a0aec0;
}
</style>
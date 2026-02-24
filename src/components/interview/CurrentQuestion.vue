<template>
  <div class="current-question-container">
    <h2>当前问题</h2>
    <div v-if="currentQuestion" class="question-content">
      {{ currentQuestion.content }}
      <div class="question-time">{{ currentQuestion.time || formatTime(new Date()) }}</div>
    </div>
    <div v-else class="no-question">
      等待面试官提问...
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Message } from '../chat/Conversation.vue';

// 接收messages数组作为props
const props = defineProps<{
  messages: Array<Message>;
}>();

// 提取最新的AI问题
const currentQuestion = computed(() => {
  // 过滤出AI发送的消息，然后取最后一条
  const aiMessages = props.messages.filter(msg => msg.role === 'ai');
  return aiMessages.length > 0 ? aiMessages[aiMessages.length - 1] : null;
});

// 格式化时间函数
const formatTime = (date: Date): string => {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};
</script>

<style scoped>
.current-question-container {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.current-question-container h2 {
  margin-bottom: 16px;
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
}

.question-content {
  font-size: 16px;
  line-height: 1.6;
  color: #4a5568;
  padding: 16px;
  background: #f7fafc;
  border-radius: 12px;
  border-left: 4px solid #4299e1;
  position: relative;
}

.question-time {
  font-size: 12px;
  color: #718096;
  margin-top: 8px;
  text-align: right;
}

.no-question {
  padding: 24px;
  text-align: center;
  color: #718096;
  background: #f7fafc;
  border-radius: 12px;
  font-style: italic;
}
</style>

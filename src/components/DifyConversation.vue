<template>
  <div class="dify-conversation-container" ref="conversationContainer">
    <div 
      v-for="(message, index) in messages" 
      :key="index" 
      :class="['message', message.role === 'user' ? 'user-message' : 'ai-message']"
    >
      <div class="avatar" :style="getAvatarStyle(message.role)">
        <img v-if="message.role === 'user' && userAvatar" :src="userAvatar" alt="用户头像" class="avatar-img" />
        <span v-else-if="message.role === 'user'">我</span>
        <span v-else class="ai-avatar-text">Dify</span>
      </div>
      <div class="message-content-wrapper">
        <div class="message-content" v-html="formatContent(message.content)"></div>
        <div v-if="message.files && message.files.length > 0" class="message-files">
          <div 
            v-for="(file, fileIndex) in message.files" 
            :key="fileIndex" 
            class="file-item"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
              <polyline points="13 2 13 9 20 9"/>
            </svg>
            <span>{{ file.name }}</span>
          </div>
        </div>
        <div class="message-time">{{ message.time || formatTime(new Date()) }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, nextTick, watch } from 'vue';
import { useUserStore } from '@/stores/api';

const userStore = useUserStore();

const userAvatar = computed(() => userStore.user?.avatar_url);

export interface DifyFile {
  id: string;
  name: string;
  size: number;
  url: string;
}

export interface Message {
  role: 'user' | 'ai';
  content: string;
  time?: string;
  files?: DifyFile[];
  [key: string]: any;
}

const conversationContainer = ref<HTMLElement>();

const props = defineProps<{
  messages: Message[];
}>();

const formatTime = (date: Date): string => {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
};

const formatContent = (content: string): string => {
  if (!content) return '';
  return content
    .replace(/\n/g, '<br>')
    .replace(/\s/g, '&nbsp;');
};

const getAvatarStyle = (role: string) => {
  if (role === 'ai') {
    return {
      backgroundColor: '#ffffff',
      color: '#000000',
      border: '1px solid #e2e8f0'
    };
  }
  return {};
};

const scrollToBottom = () => {
  nextTick(() => {
    if (conversationContainer.value) {
      conversationContainer.value.scrollTop = conversationContainer.value.scrollHeight;
    }
  });
};

watch(() => props.messages, () => {
  scrollToBottom();
}, { deep: true, immediate: true });
</script>

<style scoped>
.dify-conversation-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  height: 100%;
  width: 100%;
  overflow-y: scroll;
  box-sizing: border-box;
  background-color: #ffffff;
  scroll-behavior: smooth;
}

.message {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  max-width: 85%;
  animation: slideIn 0.3s ease-out;
}

.ai-message {
  align-self: flex-start;
}

.user-message {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 14px;
  flex-shrink: 0;
  overflow: hidden;
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ai-avatar-text {
  font-weight: 600;
  font-size: 14px;
}

.user-message .avatar {
  background-color: #48bb78;
  color: white;
}

.message-content-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.message-content {
  padding: 14px 18px;
  border-radius: 18px;
  position: relative;
  word-wrap: break-word;
  line-height: 1.6;
  font-size: 15px;
  white-space: pre-wrap;
  word-break: break-word;
}

.ai-message .message-content {
  background-color: #f8fafc;
  color: #1e293b;
  border: 1px solid #e2e8f0;
  border-bottom-left-radius: 4px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.user-message .message-content {
  background-color: #3b82f6;
  color: white;
  border-bottom-right-radius: 4px;
  box-shadow: 0 1px 2px rgba(59, 130, 246, 0.3);
}

.message-files {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.file-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background-color: #f5f7fa;
  border-radius: 8px;
  font-size: 14px;
  color: #303133;
  max-width: 200px;
}

.file-item svg {
  width: 16px;
  height: 16px;
  color: #409eff;
  flex-shrink: 0;
}

.file-item span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.message-time {
  font-size: 12px;
  opacity: 0.7;
  margin-top: 2px;
}

.user-message .message-time {
  text-align: right;
  color: rgba(255, 255, 255, 0.8);
}

.ai-message .message-time {
  color: rgba(0, 0, 0, 0.5);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dify-conversation-container::-webkit-scrollbar {
  width: 6px;
}

.dify-conversation-container::-webkit-scrollbar-track {
  background: #f1f5f9;
  border-radius: 3px;
}

.dify-conversation-container::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 3px;
}

.dify-conversation-container::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
</style>

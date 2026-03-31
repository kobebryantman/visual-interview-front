<template>
  <div class="conversation-container" ref="conversationContainer">
    <div class="conversation-inner">
      <div
        v-for="(message, index) in messages"
        :key="index"
        :class="['message-row', message.role === 'user' ? 'user-row' : 'ai-row']"
      >
        <div v-if="message.role === 'ai'" class="avatar ai-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 2a5 5 0 0 1 5 5v1h1a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-.5a5 5 0 0 0-10 0H6a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h1V7a5 5 0 0 1 5-5z"/>
            <circle cx="9" cy="13" r="1" fill="currentColor"/>
            <circle cx="15" cy="13" r="1" fill="currentColor"/>
          </svg>
        </div>
        <div class="message-bubble" :class="{ 'user-bubble': message.role === 'user' }">
          <div class="message-text" v-html="formatContent(message.content)"></div>
          <div v-if="message.files && message.files.length > 0" class="message-files">
            <div v-for="(file, fi) in message.files" :key="fi" class="file-chip">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
                <polyline points="13 2 13 9 20 9"/>
              </svg>
              <span>{{ file.name }}</span>
            </div>
          </div>
        </div>
        <div v-if="message.role === 'user'" class="avatar user-avatar">
          <img v-if="userAvatar" :src="userAvatar" alt="头像" />
          <span v-else>我</span>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="messages.length === 0" class="empty-state">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 2a5 5 0 0 1 5 5v1h1a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-.5a5 5 0 0 0-10 0H6a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h1V7a5 5 0 0 1 5-5z"/>
            <circle cx="9" cy="13" r="1" fill="currentColor"/>
            <circle cx="15" cy="13" r="1" fill="currentColor"/>
          </svg>
        </div>
        <p class="empty-title">开始一场新的面试</p>
        <p class="empty-desc">AI 面试官即将开始提问，请准备好您的回答</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, watch, computed } from 'vue';
import { useUserStore } from '@/stores/api';
import type { DifyFile } from '@/utils/dify';

const userStore = useUserStore();
const userAvatar = computed(() => userStore.user?.avatar_url);

export interface Message {
  role: 'user' | 'ai';
  content: string;
  time?: string;
  files?: DifyFile[];
  [key: string]: any;
}

const conversationContainer = ref<HTMLElement>();
const props = defineProps<{ messages: Message[] }>();

const formatContent = (content: string): string => {
  if (!content) return '';
  return content
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>');
};

const scrollToBottom = () => {
  nextTick(() => {
    if (conversationContainer.value) {
      conversationContainer.value.scrollTop = conversationContainer.value.scrollHeight;
    }
  });
};

watch(() => props.messages, scrollToBottom, { deep: true, immediate: true });
</script>

<style scoped>
.conversation-container {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  background: #fafafa;
  scroll-behavior: smooth;
}

.conversation-inner {
  max-width: 800px;
  margin: 0 auto;
  padding: 24px 24px 8px;
  display: flex;
  flex-direction: column;
  min-height: 100%;
}

.message-row {
  display: flex;
  align-items: flex-end;
  gap: 12px;
  margin-bottom: 24px;
  animation: fadeIn 0.2s ease-out;
}

.ai-row {
  flex-direction: row;
}

.user-row {
  flex-direction: row-reverse;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
}

.ai-avatar {
  background: #ffffff;
  border: 1px solid #e5e5e5;
  color: #666;
}

.ai-avatar svg {
  width: 18px;
  height: 18px;
}

.user-avatar {
  background: #10b981;
  color: white;
  font-size: 13px;
  font-weight: 500;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.message-bubble {
  max-width: min(720px, calc(100% - 64px));
  padding: 12px 16px;
  border-radius: 16px;
  line-height: 1.6;
  font-size: 15px;
  color: #1a1a1a;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  box-shadow: 0 1px 2px rgba(0,0,0,0.04);
}

.user-bubble {
  background: #10b981;
  border-color: #10b981;
  color: #ffffff;
  box-shadow: 0 1px 2px rgba(16,185,129,0.2);
}

.message-text {
  white-space: pre-wrap;
  word-break: break-word;
}

.message-files {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.file-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background: rgba(0,0,0,0.05);
  border-radius: 6px;
  font-size: 13px;
  color: inherit;
}

.user-bubble .file-chip {
  background: rgba(255,255,255,0.15);
}

.file-chip svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

/* 空状态 */
.empty-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 60px 20px;
  color: #666;
}

.empty-icon {
  width: 56px;
  height: 56px;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  color: #999;
}

.empty-icon svg {
  width: 28px;
  height: 28px;
}

.empty-title {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 8px;
}

.empty-desc {
  font-size: 14px;
  color: #888;
  margin: 0;
  max-width: 320px;
  line-height: 1.5;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>

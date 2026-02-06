<template>
  <div class="event-log">
    <div class="log-header">
      <h3>💬 聊天与日志</h3>
      <button @click="clearLogs" class="clear-btn" title="清空日志">🗑️</button>
    </div>

    <div class="log-container" ref="logContainer">
      <!-- 系统消息 -->
      <div
        v-for="(log, index) in [...logs].reverse()"
        :key="index"
        :class="['log-item', 'system-message', log.type]"
      >
        <span class="log-time">{{ log.time }}</span>
        <span class="log-message">{{ log.message }}</span>
      </div>

      <!-- 聊天消息 -->
      <div
        v-for="(message, index) in [...chatMessages].reverse()"
        :key="`chat-${index}`"
        :class="['log-item', 'chat-message', message.isMine ? 'my-message' : 'other-message']"
      >
        <div class="chat-avatar">
          {{ message.avatar || "👤" }}
        </div>
        <div class="chat-content">
          <div class="chat-header">
            <span class="chat-username">{{ message.username }}</span>
            <span class="chat-time">{{ message.time }}</span>
          </div>
          <div class="chat-text">{{ message.text }}</div>
        </div>
      </div>

      <div v-if="logs.length === 0 && chatMessages.length === 0" class="empty-logs">
        <p>📝 暂无消息</p>
        <p class="empty-hint">开始聊天或等待其他参与者加入</p>
      </div>
    </div>

    <!-- 聊天输入框 -->
    <div class="chat-input-area">
      <input
        v-model="inputMessage"
        type="text"
        placeholder="输入消息..."
        class="chat-input"
        @keyup.enter="sendMessage"
      />
      <button
        @click="sendMessage"
        :disabled="!inputMessage.trim()"
        class="send-btn"
        title="发送消息"
      >
        ➤
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from "vue";

// Props
interface Props {
  logs: Array<{
    time: string;
    message: string;
    type: "info" | "success" | "error" | "warn";
  }>;
  currentUserId: number;
  currentUsername?: string;
}

const props = withDefaults(defineProps<Props>(), {
  currentUsername: "我",
});

// Events
const emit = defineEmits<{
  (e: "clear-logs"): void;
  (e: "send-message", message: string): void;
}>();

// Refs
const logContainer = ref<HTMLElement>();
const inputMessage = ref("");

// 聊天消息
interface ChatMessage {
  id?: number;
  text: string;
  username: string;
  avatar?: string;
  time: string;
  isMine: boolean;
}

const chatMessages = ref<ChatMessage[]>([]);

// 方法
const clearLogs = () => {
  emit("clear-logs");
};

const sendMessage = () => {
  const message = inputMessage.value.trim();
  if (message) {
    emit("send-message", message);
    // 本地添加消息（实际应用中应该等待后端确认）
    addChatMessage({
      text: message,
      username: props.currentUsername!,
      time: getCurrentTime(),
      isMine: true,
    });
    inputMessage.value = "";
  }
};

const addChatMessage = (message: ChatMessage) => {
  chatMessages.value.push(message);
  // 限制消息数量
  if (chatMessages.value.length > 100) {
    chatMessages.value = chatMessages.value.slice(-100);
  }
  scrollToBottom();
};

const getCurrentTime = () => {
  const now = new Date();
  return `${now.getHours().toString().padStart(2, "0")}:${now
    .getMinutes()
    .toString()
    .padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}`;
};

const scrollToBottom = async () => {
  await nextTick();
  if (logContainer.value) {
    logContainer.value.scrollTop = logContainer.value.scrollHeight;
  }
};

// 监听日志变化，自动滚动到底部
watch(
  () => props.logs.length,
  () => {
    scrollToBottom();
  }
);

// 监听聊天消息变化，自动滚动到底部
watch(
  () => chatMessages.value.length,
  () => {
    scrollToBottom();
  }
);
</script>

<style scoped>
.event-log {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.log-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e9ecef;
}

.log-header h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #333333;
  display: flex;
  align-items: center;
  gap: 8px;
}

.clear-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 14px;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.3s ease;
  opacity: 0.6;
}

.clear-btn:hover {
  opacity: 1;
  background: #f1f3f5;
}

.log-container {
  flex: 1;
  overflow-y: auto;
  padding: 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  scroll-behavior: smooth;
}

.log-container::-webkit-scrollbar {
  width: 6px;
}

.log-container::-webkit-scrollbar-track {
  background: #f1f3f5;
  border-radius: 3px;
}

.log-container::-webkit-scrollbar-thumb {
  background: #adb5bd;
  border-radius: 3px;
}

.log-container::-webkit-scrollbar-thumb:hover {
  background: #868e96;
}

/* 系统消息样式 */
.log-item {
  padding: 6px 10px;
  border-radius: 6px;
  font-size: 13px;
  line-height: 1.4;
  animation: fadeIn 0.3s ease;
}

.system-message {
  background: #f8f9fa;
  border-left: 3px solid #dee2e6;
}

.system-message.info {
  border-left-color: #3498db;
  color: #2c3e50;
}

.system-message.success {
  border-left-color: #27ae60;
  color: #27ae60;
}

.system-message.error {
  border-left-color: #e74c3c;
  color: #e74c3c;
}

.system-message.warn {
  border-left-color: #f39c12;
  color: #f39c12;
}

.log-time {
  font-size: 11px;
  color: #868e96;
  margin-right: 8px;
  font-family: "Courier New", monospace;
}

.log-message {
  flex: 1;
}

/* 聊天消息样式 */
.chat-message {
  display: flex;
  gap: 8px;
  animation: slideIn 0.3s ease;
}

.my-message {
  flex-direction: row-reverse;
}

.chat-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #e9ecef;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  flex-shrink: 0;
}

.my-message .chat-avatar {
  background: #3498db;
  color: white;
}

.chat-content {
  flex: 1;
  max-width: 80%;
}

.my-message .chat-content {
  text-align: right;
}

.chat-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
  font-size: 11px;
}

.my-message .chat-header {
  flex-direction: row-reverse;
}

.chat-username {
  font-weight: 500;
  color: #495057;
}

.my-message .chat-username {
  color: #3498db;
}

.chat-time {
  color: #868e96;
}

.chat-text {
  padding: 8px 12px;
  border-radius: 16px;
  word-wrap: break-word;
  font-size: 13px;
  line-height: 1.4;
}

.other-message .chat-text {
  background: #ffffff;
  border: 1px solid #e9ecef;
  border-bottom-left-radius: 4px;
}

.my-message .chat-text {
  background: #3498db;
  color: white;
  border-bottom-right-radius: 4px;
}

/* 空状态 */
.empty-logs {
  text-align: center;
  padding: 40px 20px;
  color: #868e96;
  animation: fadeIn 0.5s ease;
}

.empty-logs p {
  margin: 4px 0;
}

.empty-hint {
  font-size: 12px;
  opacity: 0.8;
}

/* 聊天输入区域 */
.chat-input-area {
  display: flex;
  gap: 8px;
  padding: 12px 16px;
  background: #ffffff;
  border-top: 1px solid #e9ecef;
}

.chat-input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #dee2e6;
  border-radius: 20px;
  font-size: 13px;
  transition: all 0.3s ease;
  background: #f8f9fa;
}

.chat-input:focus {
  outline: none;
  border-color: #3498db;
  background: #ffffff;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.1);
}

.chat-input::placeholder {
  color: #adb5bd;
}

.send-btn {
  padding: 0 16px;
  border: none;
  border-radius: 20px;
  background: #3498db;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.send-btn:hover:not(:disabled) {
  background: #2980b9;
  transform: scale(1.05);
}

.send-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.send-btn:disabled {
  background: #dee2e6;
  cursor: not-allowed;
  opacity: 0.6;
}

/* 动画 */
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

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .log-header h3 {
    font-size: 13px;
  }

  .log-container {
    padding: 8px 12px;
  }

  .chat-input-area {
    padding: 8px 12px;
  }

  .chat-content {
    max-width: 75%;
  }
}
</style>

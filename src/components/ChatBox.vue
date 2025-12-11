<template>
  <div class="chat-input-container">
    <!-- 输入区域 -->
    <div class="chat-input-area" :class="{ 'is-focused': isFocused }">
      <el-input
        v-model="inputMessage"
        type="textarea"
        :rows="1"
        placeholder="输入消息..."
        resize="none"
        @keydown.enter.exact="handleSendMessage"
        @focus="handleFocus"
        @blur="handleBlur"
        class="message-input"
        ref="inputRef"
      ></el-input>

      <el-button
        type="primary"
        @click="handleSendMessage"
        :disabled="!inputMessage.trim() || isSending"
        class="send-button"
        :class="{ 'is-loading': isSending }"
      >
        <span v-if="!isSending">发送</span>
        <span v-else class="loading-text">发送中...</span>
      </el-button>
    </div>

    <!-- 装饰性SVG波纹 -->
    <div class="ripple-container">
      <svg class="ripple-svg" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="20" class="ripple-circle"></circle>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from "vue";
import { ElInput, ElButton } from "element-plus";
import type { Message } from "./Conversation.vue";
import { useUserStore } from "@/stores/user";
import { StreamParser } from "@/utils/streamParser";

const userStore = useUserStore();
// 组件属性
const props = defineProps<{
  messageHistory: Message[];
}>();

// 组件事件
const emit = defineEmits<{}>();

interface MessageContent {
  text: string;
}
interface MessageCreate {
  role: "user" | "assistant";
  content: MessageContent;
  token_in: number;
  token_out: number;
  finish_reason: string | null;
}
export interface SendMessageRequest {
  session_id: number;
  message: MessageCreate;
}

const inputMessage = ref("");
const isFocused = ref(false);
const isSending = ref(false);
const inputRef = ref<InstanceType<typeof ElInput>>();

const formatTime = (date: Date): string => {
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  return `${hours}:${minutes}`;
};

const handleFocus = () => {
  isFocused.value = true;
};

const handleBlur = () => {
  isFocused.value = false;
};

// 发送消息处理函数
const handleSendMessage = async () => {
  if (!inputMessage.value.trim() || isSending.value) return;
  isSending.value = true;
  try {
    const response = await fetch("http://localhost:8000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + userStore.token },
      body: JSON.stringify(formatSendMessageData(inputMessage.value.trim())),
    });
    // 清空输入框
    props.messageHistory.push({
      role: "user",
      content: inputMessage.value.trim(),
      time: formatTime(new Date()),
    });
    inputMessage.value = "";
    // 触发成功动画
    triggerSuccessAnimation();
    handleStreamResponse(response);
  } catch (error) {
    console.error("发送消息失败:", error);
  } finally {
    isSending.value = false;
  }
};

const handleStreamResponse = async (response: any) => {
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  const aiMessage = ref<Message>({
    role: "ai",
    content: "",
    time: formatTime(new Date()),
  });
  props.messageHistory.push(aiMessage.value);
  const parser = new StreamParser((text) => {
    aiMessage.value.content = text; // 响应式更新
  });
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value);
    parser.feed(chunk);
  }
  parser.end();
};

// 成功动画触发
const triggerSuccessAnimation = () => {
  nextTick(() => {
    const button = document.querySelector(".send-button") as HTMLElement;
    if (button) {
      button.classList.add("success-animation");
      setTimeout(() => {
        button.classList.remove("success-animation");
      }, 600);
    }
  });
};

const formatSendMessageData = (input: string): SendMessageRequest => {
  const sendMessage: SendMessageRequest = {
    session_id: 5,
    message: {
      role: "user",
      content: {
        text: input,
      },
      token_in: 0,
      token_out: 0,
      finish_reason: null,
    },
  };
  return sendMessage;
};
</script>
<style scoped>
/* ---------- 整体容器 ---------- */
.chat-input-container {
  --primary: #000000; /* 主色 */
  --primary-light: #9c9c9c;
  --bg: #ffffff; /* 背景 */
  --bg-chat: #f8fafc; /* 输入条背景 */
  --text: #1e293b; /* 主文本 */
  --text-sub: #64748b; /* 次要文本 */
  --line: #e2e8f0; /* 边框 */
  --shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  --radius: 24px;
  --fast: 0.2s ease;
  width: 100%;
  max-width: 800px;
  margin: 0 auto;
  padding: 16px;
  box-sizing: border-box;
}

@media (prefers-color-scheme: dark) {
  .chat-input-container {
    --bg: #0f172a;
    --bg-chat: #1e293b;
    --text: #f1f5f9;
    --text-sub: #94a3b8;
    --line: #334155;
    --primary-light: rgba(79, 70, 229, 0.2);
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
    padding: 16px;
    box-sizing: border-box;
  }
}
/* ---------- 输入条 ---------- */
.chat-input-area {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  background: var(--bg-chat);
  padding: 8px;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  transition: border-color var(--fast);
}
/* .chat-input-area.is-focused {
  border-color: var(--primary);
} */

/* ---------- 输入框 ---------- */
.message-input {
  flex: 1;
  font-size: 15px;
  line-height: 1.5;
  min-height: 44px;
  max-height: 120px;
  padding: 10px 14px;
  border-radius: 20px;
  border: 1px solid transparent;
  background: var(--bg);
  color: var(--text);
  transition: box-shadow var(--fast);
}
.message-input :deep(.el-textarea__inner) {
  border: none !important;
  box-shadow: none !important;
  background: transparent;
  padding: 0;
  resize: none;
  font-family: inherit;
  color: inherit;
}
.message-input :deep(.el-textarea__inner::placeholder) {
  color: var(--text-sub);
}
.message-input:focus-within {
  box-shadow: 0 0 0 3px var(--primary-light);
}

/* ---------- 发送按钮 ---------- */
.send-button {
  flex-shrink: 0;
  height: 44px;
  padding: 0 24px;
  border-radius: 22px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  color: #fff;
  background: var(--primary);
  cursor: pointer;
  transition: background var(--fast), transform var(--fast);
}
.send-button:hover:not(:disabled) {
  background: #4338ca;
  transform: translateY(-1px);
}
.send-button:active:not(:disabled) {
  transform: translateY(0);
}
.send-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* ---------- 成功动画 ---------- */
@keyframes successPulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.06);
    background: #10b981;
  }
  100% {
    transform: scale(1);
    background: var(--primary);
  }
}
.send-button.success-animation {
  animation: successPulse 0.5s ease;
}

/* ---------- 波纹装饰 ---------- */
.ripple-container {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--fast);
}
.chat-input-area.is-focused .ripple-container {
  opacity: 0.35;
}
.ripple-svg {
  width: 180px;
  height: 180px;
}
.ripple-circle {
  fill: none;
  stroke: var(--primary);
  stroke-width: 1;
  animation: ripple 2.4s ease-out infinite;
}
@keyframes ripple {
  0% {
    r: 20;
    opacity: 0.6;
  }
  100% {
    r: 50;
    opacity: 0;
  }
}

/* ---------- 移动端 ---------- */
@media (max-width: 600px) {
  .chat-input-area {
    gap: 8px;
    padding: 6px;
  }
  .message-input {
    font-size: 14px;
    padding: 8px 12px;
  }
  .send-button {
    height: 40px;
    padding: 0 20px;
  }
}
</style>

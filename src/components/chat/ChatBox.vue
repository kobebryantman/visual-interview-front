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
      <div class="button-container">
        <RecordVoiceDetectVue @responseText="handleResponseText" />
        <div style="width: 10px"></div>
        <el-button
          type="primary"
          @click="handleSendMessage"
          :disabled="!inputMessage.trim() || isSending"
          class="send-button"
          :class="{ 'is-loading': isSending }"
        >
          <svg v-if="!isSending" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="send-icon">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
          <span v-else class="loading-text">发送中...</span>
        </el-button>
      </div>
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
import { useUserStore } from "@/stores/api";
import { StreamParser } from "@/utils/streamParser";
import RecordVoiceDetectVue from "@/components/media/RecordVoiceDetect.vue";
import { api } from "@/utils/user";

const envUrl = import.meta.env.VITE_API_BASE_URL;
const API_BASE_URL = envUrl !== undefined ? envUrl : 'http://localhost:8000';

const RecordVoiceDetectRef = ref<InstanceType<typeof RecordVoiceDetectVue>>();
const userStore = useUserStore();
// 组件属性
const props = defineProps<{
  messageHistory: Message[];
}>();

defineExpose({
  startRecord: RecordVoiceDetectRef.value?.startRecord,
  stopRecord: RecordVoiceDetectRef.value?.stopRecord,
});
// 组]件事件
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

export interface WordItem {
  w: string; // 文字
  wp: string; // 词性
  rl: number; // 置信度
  lg: string; // 语言
}

export interface CwItem {
  cw: WordItem[];
  wb: number; // 起始字节
  we: number; // 结束字节
}

export interface WsItem {
  ws: CwItem[];
}

export interface RtRoot {
  rt: WsItem[];
}

const inputMessage = ref("");
const isFocused = ref(false);
const isSending = ref(false);
const inputRef = ref<InstanceType<typeof ElInput>>();
const currentSessionId = ref<number | null>(null);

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

const createSession = async (title: string) => {
  const response = await api.post("/sessions", { title });
  return response.data.id;
};

const getCurrentOrCreateSession = async (title: string) => {
  if (currentSessionId.value === null) {
    currentSessionId.value = await createSession(title);
    console.log("创建新会话，ID:", currentSessionId.value);
  } else {
    console.log("使用现有会话，ID:", currentSessionId.value);
  }
  return currentSessionId.value;
};
const formatSendMessageData = (session_id: number, input: string): SendMessageRequest => {
  const sendMessage: SendMessageRequest = {
    session_id: session_id,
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

// 发送消息处理函数
const handleSendMessage = async () => {
  if (!inputMessage.value.trim() || isSending.value) return;
  isSending.value = true;
  const baseUrl = API_BASE_URL ? `${API_BASE_URL}/api` : '/api';
  try {
    const session_id = await getCurrentOrCreateSession(inputMessage.value.trim());
    try {
      const response = await fetch(`${baseUrl}/chat`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json", 
          "Authorization": "Bearer " + userStore.token,
          "Accept": "text/event-stream"
        },
        body: JSON.stringify(formatSendMessageData(Number(session_id), inputMessage.value.trim())),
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
  } catch (error) {
    console.error("获取会话失败:", error);
    // if (error instanceof Error && error.message === "未登录，请先登录") {
    //   ElMessage.error("请先登录后再使用聊天功能");
    // } else {
    //   ElMessage.error("获取会话失败，请重试");
    // }
    isSending.value = false;
    return;
  }
};

const handleStreamResponse = async (response: any) => {
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  const aiMessage = ref<Message>({
    role: "ai",
    content: "",
    time: formatTime(new Date()),
  });
  props.messageHistory.push(aiMessage.value);
  
  let fullText = "";
  let displayText = "";
  let typingIndex = 0;
  let isTyping = false;
  
  const parser = new StreamParser((text) => {
    fullText = text;
    
    if (!isTyping) {
      isTyping = true;
      typeText();
    }
  });
  
  const typeText = () => {
    if (typingIndex < fullText.length) {
      displayText = fullText.substring(0, typingIndex + 1);
      aiMessage.value.content = displayText;
      typingIndex++;
      
      const randomDelay = Math.random() * 15 + 10;
      setTimeout(typeText, randomDelay);
    } else {
      isTyping = false;
    }
  };
  
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value, { stream: true });
      
      parser.feed(chunk);
    }
    
    parser.end();
  } catch (error) {
    console.error('流式处理错误:', error);
  }
};

// const texts = ref("");
const handleResponseText = (message: any) => {
  console.log(typeof message);
  inputMessage.value = dealTextBuffer(inputMessage.value, JSON.parse(message));
  // texts.value = dealTextBuffer(texts.value, JSON.parse(message));
  console.log(inputMessage.value);
};
const dealTextBuffer = (currentText: string, message: any): any => {
  const data = message.data;
  // console.log(data);
  const isEnd = data.cn.st.ed;
  // console.log(isEnd);
  const words = data.cn.st.rt.flatMap((rt: WsItem) =>
    rt.ws.flatMap((ws) => ws.cw.map((cw) => cw.w))
  );
  // console.log(words);
  // 如果是新的句子或者上一个句子已经结束，则替换文本后面加空格表示结束
  if (isEnd) {
    const lastPeriodIndex = currentText.lastIndexOf(" ");
    const lastSentenceStart = currentText.lastIndexOf(" ", lastPeriodIndex);
    if (lastSentenceStart !== -1) {
      return currentText.substring(0, lastSentenceStart + 1) + words.join("") + " ";
    } else {
      return words.join("") + " ";
    }
  } else {
    //不加空格
    const lastPeriodIndex = currentText.lastIndexOf(" ");
    const lastSentenceStart = currentText.lastIndexOf(" ", lastPeriodIndex);
    if (lastSentenceStart !== -1) {
      return currentText.substring(0, lastSentenceStart + 1) + words.join("");
    } else {
      return words.join("");
    }
  }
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
  height: 100%;
  max-height: 250px;
  min-height: 120px;
  border: 1px solid black;
  margin: 0 auto;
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
    margin: 0;
    padding: 16px;
    box-sizing: border-box;
  }
}
/* ---------- 输入条 ---------- */
.chat-input-area {
  display: flex;
  align-items: center;
  flex-direction: column;
  background: var(--bg-chat);
  border-radius: var(--radius);
  border: 1px solid var(--line);
  box-shadow: var(--shadow);
  transition: border-color var(--fast);
  height: 100%;
  width: 100%;
  background: var(--bg);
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
  border-radius: 20px 20px 0 0;
  border: 1px solid transparent;
  background: var(--bg);
  color: var(--text);
  transition: box-shadow var(--fast);
  height: 100%;
  width: 100%;
  padding: 10px;
  box-sizing: border-box; /* 关键：把padding算在内部，不再额外撑大 */
}
.message-input :deep(.el-textarea__inner) {
  height: 100%;
  width: 100%;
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

/* ---------- 发送按钮 ---------- */
.button-container {
  width: 95%;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
}
.send-button {
  flex-shrink: 0;
  height: 35px;
  width: 35px;
  border-radius: 50px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  color: #fff;
  background: var(--primary);
  cursor: pointer;
  transition: background var(--fast), transform var(--fast);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.send-icon {
  width: 18px;
  height: 18px;
}

.send-button:hover:not(:disabled) {
  background: #8b8b8b;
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

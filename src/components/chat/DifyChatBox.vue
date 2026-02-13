<template>
  <div class="dify-chat-input-container">
    <div class="chat-input-area" :class="{ 'is-focused': isFocused }">
      <div class="input-wrapper">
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
      </div>
      
      <div class="button-container">
        <RecordVoiceDetectVue @responseText="handleResponseText" />
        <div style="width: 10px"></div>
        <DifyFileUploadVue @file-selected="handleFileSelected" />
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
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from "vue";
import { ElInput, ElButton } from "element-plus";
import { useUserStore } from "@/stores/api";
import RecordVoiceDetectVue from "@/components/media/RecordVoiceDetect.vue";
import DifyFileUploadVue from "@/components/media/DifyFileUpload.vue";

const userStore = useUserStore();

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

const props = defineProps<{
  messageHistory: Message[];
  apiKeyId?: number;
}>();

const emit = defineEmits<{
  'message-sent': [message: Message];
  'stream-start': [];
  'stream-end': [];
}>();

interface DifyFile {
  id: string;
  name: string;
  size: number;
  url: string;
}

interface DifyChatRequest {
  query: string;
  inputs?: Record<string, any>;
  user: string;
  conversation_id?: string;
  files?: DifyFile[];
  api_key_id?: number;
}

const conversationId = ref("");
const inputMessage = ref("");
const isFocused = ref(false);
const isSending = ref(false);
const inputRef = ref<InstanceType<typeof ElInput>>();
const selectedFiles = ref<DifyFile[]>([]);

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

const handleFileSelected = (file: DifyFile) => {
  selectedFiles.value.push(file);
};

const handleSendMessage = async () => {
  if (!inputMessage.value.trim() || isSending.value) return;
  
  isSending.value = true;
  emit('stream-start');
  
  try {
    const userMessage: Message = {
      role: "user",
      content: inputMessage.value.trim(),
      time: formatTime(new Date()),
    };
    
    if (selectedFiles.value.length > 0) {
      userMessage.files = [...selectedFiles.value];
    }
    
    props.messageHistory.push(userMessage);
    
    const requestData: DifyChatRequest = {
      query: inputMessage.value.trim(),
      inputs: {},
      user: String(userStore.user?.id || "test_user"),
      conversation_id: conversationId.value,
      api_key_id: props.apiKeyId,
    };
    
    if (selectedFiles.value.length > 0) {
      requestData.files = selectedFiles.value;
    }
    
    const response = await fetch("http://localhost:8000/api/dify/chat", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json", 
        "Authorization": "Bearer " + userStore.token,
        "Accept": "text/event-stream"
      },
      body: JSON.stringify(requestData),
    });
    
    inputMessage.value = "";
    selectedFiles.value = [];
    triggerSuccessAnimation();
    console.log("dewfwf:", response);
    await handleStreamResponse(response);
    
  } catch (error) {
    console.error("发送消息失败:", error);
  } finally {
    isSending.value = false;
    emit('stream-end');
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
  let currentEvent = "";
  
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
      const lines = chunk.split('\n');
      
      for (const line of lines) {
        if (line.startsWith('event: ')) {
          currentEvent = line.slice(7).trim();
        } else if (line.startsWith('data: ')) {
          const dataStr = line.slice(6);
          if (dataStr.trim() === '[DONE]') continue;
          
          try {
            const data = JSON.parse(dataStr);
            
            if (currentEvent === 'message') {
              fullText += data.content || '';
              
              if (!isTyping) {
                isTyping = true;
                typeText();
              }
            } else if (currentEvent === 'message_end') {
              conversationId.value = data.conversation_id || '';
              emit('message-sent', aiMessage.value);
            } else if (currentEvent === 'done') {
              conversationId.value = data.conversation_id || '';
              emit('message-sent', aiMessage.value);
            }
          } catch (e) {
            console.error('解析 SSE 数据失败:', e);
          }
        }
      }
    }
  } catch (error) {
    console.error('流式处理错误:', error);
  }
};

const handleResponseText = (message: any) => {
  console.log(typeof message);
  inputMessage.value = dealTextBuffer(inputMessage.value, JSON.parse(message));
  console.log(inputMessage.value);
};

const dealTextBuffer = (currentText: string, message: any): any => {
  const data = message.data;
  const isEnd = data.cn.st.ed;
  const words = data.cn.st.rt.flatMap((rt: any) =>
    rt.ws.flatMap((ws: any) => ws.cw.map((cw: any) => cw.w))
  );
  
  if (isEnd) {
    const lastPeriodIndex = currentText.lastIndexOf(" ");
    const lastSentenceStart = currentText.lastIndexOf(" ", lastPeriodIndex);
    if (lastSentenceStart !== -1) {
      return currentText.substring(0, lastSentenceStart + 1) + words.join("") + " ";
    } else {
      return words.join("") + " ";
    }
  } else {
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
.dify-chat-input-container {
  --primary: #000000;
  --bg: #ffffff;
  --bg-chat: #f8fafc;
  --text: #1e293b;
  --text-sub: #64748b;
  --line: #e2e8f0;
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

.chat-input-area {
  display: flex;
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

.input-wrapper {
  flex: 1;
  min-height: 44px;
  border-radius: 20px 20px 0 0;
}

.message-input {
  font-size: 15px;
  line-height: 1.5;
  height: 100%;
  width: 100%;
  border: 1px solid transparent;
  background: var(--bg);
  color: var(--text);
  transition: box-shadow var(--fast);
  padding: 10px;
  box-sizing: border-box;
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

.button-container {
  width: 95%;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  padding-bottom: 10px;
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

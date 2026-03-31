<template>
  <div class="dify-chat-input-container">
    <div class="chat-input-area" :class="{ 'is-focused': isFocused }">
      <div class="input-wrapper">
        <el-input
          v-model="inputMessage"
          type="textarea"
          :rows="1"
          placeholder="输入您的回答..."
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
import { ref, nextTick, watch } from "vue";
import { ElInput, ElButton } from "element-plus";
import { useUserStore } from "@/stores/api";
import RecordVoiceDetectVue from "@/components/media/RecordVoiceDetect.vue";
import DifyFileUploadVue from "@/components/media/DifyFileUpload.vue";
import { requestDifyChatStream, type DifyChatRequest, type DifyFile } from "@/utils/dify";

const userStore = useUserStore();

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
  conversationId?: string;
}>();

const emit = defineEmits<{
  'message-sent': [message: Message];
  'stream-start': [];
  'stream-end': [];
}>();

const conversationId = ref(props.conversationId || "");

watch(() => props.conversationId, (newVal) => {
  if (newVal) {
    conversationId.value = newVal;
  }
});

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
    
    inputMessage.value = "";
    selectedFiles.value = [];
    triggerSuccessAnimation();
    await handleStreamResponse(requestData);
    
  } catch (error) {
    console.error("发送消息失败:", error);
  } finally {
    isSending.value = false;
    emit('stream-end');
  }
};

const handleStreamResponse = async (requestData: DifyChatRequest) => {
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
    const result = await requestDifyChatStream(
      requestData,
      { token: userStore.token },
      (text: string) => {
        fullText = text;
        if (!isTyping) {
          isTyping = true;
          typeText();
        }
      }
    );
    conversationId.value = result.conversationId || "";
    emit('message-sent', aiMessage.value);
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
  width: 100%;
  max-height: 200px;
  padding: 12px 24px 16px;
  box-sizing: border-box;
}

.chat-input-area {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 16px;
  padding: 10px 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.chat-input-area:focus-within {
  border-color: #d1d5db;
  box-shadow: 0 0 0 3px rgba(0,0,0,0.04);
}

.input-wrapper {
  flex: 1;
  min-height: 36px;
}

.message-input {
  height: 100%;
  width: 100%;
}

.message-input :deep(.el-textarea__inner) {
  height: 100%;
  width: 100%;
  border: none !important;
  box-shadow: none !important;
  background: transparent;
  padding: 8px 0;
  resize: none;
  font-family: inherit;
  font-size: 15px;
  line-height: 1.5;
  color: #1a1a1a;
}

.message-input :deep(.el-textarea__inner::placeholder) {
  color: #9ca3af;
}

.message-input :deep(.el-textarea__inner:focus) {
  box-shadow: none !important;
}

.button-container {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.send-button {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: none;
  background: #10b981;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, transform 0.1s;
  flex-shrink: 0;
}

.send-button:hover:not(:disabled) {
  background: #0d9668;
}

.send-button:active:not(:disabled) {
  transform: scale(0.96);
}

.send-button:disabled {
  background: #d1d5db;
  cursor: not-allowed;
}

.send-icon {
  width: 16px;
  height: 16px;
}

@keyframes successPulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); background: #059669; }
  100% { transform: scale(1); }
}

.send-button.success-animation {
  animation: successPulse 0.4s ease;
}

@media (max-width: 600px) {
  .dify-chat-input-container {
    padding: 10px 16px 12px;
  }
  .chat-input-area {
    border-radius: 12px;
    padding: 8px 12px;
  }
}
</style>

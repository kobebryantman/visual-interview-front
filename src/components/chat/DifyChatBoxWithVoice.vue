<template>
  <div class="dify-chat-input-container" v-show="visible">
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
        <RecordVoiceDetectVue 
          ref="recordVoiceRef" 
          @responseText="handleResponseText" 
          @status-change="handleRecordStatusChange"
        />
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
import { ref, nextTick, computed } from "vue";
import { ElInput, ElButton } from "element-plus";
import { useUserStore } from "@/stores/api";
import RecordVoiceDetectVue from "@/components/media/RecordVoiceDetect.vue";
import DifyFileUploadVue from "@/components/media/DifyFileUpload.vue";
import { useAudioPlayer } from "@/utils/audio/useAudioPlayer";

const envUrl = import.meta.env.VITE_API_BASE_URL;
const API_BASE_URL = envUrl !== undefined ? envUrl : 'http://localhost:8000';

const userStore = useUserStore();
const { state: audioState, playAudio, stopAudio, setVolume } = useAudioPlayer();

interface DifyFile {
  id: string;
  name: string;
  size: number;
  mime_type: string;
}

interface Message {
  role: 'user' | 'ai';
  content: string;
  time?: string;
  files?: DifyFile[];
  audioData?: string;
  [key: string]: any;
}

const props = withDefaults(defineProps<{
  messageHistory: Message[];
  apiKeyId?: number;
  enableVoice?: boolean;
  visible?: boolean;
  autoSend?: boolean;
}>(), {
  visible: false,
  autoSend: true
});

const emit = defineEmits<{
  'message-sent': [message: Message];
  'stream-start': [];
  'stream-end': [];
  'stream-chunk': [chunk: string];
}>();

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

const recordVoiceRef = ref<InstanceType<typeof RecordVoiceDetectVue>>();

const startRecording = () => {
  recordVoiceRef.value?.startRecord();
};

const stopRecording = () => {
  recordVoiceRef.value?.stopRecord();
};

const isRecordingLocal = ref(false);

const handleRecordStatusChange = (status: boolean) => {
  isRecordingLocal.value = status;
};

defineExpose({
  startRecording,
  stopRecording,
  isRecording: isRecordingLocal
});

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
  console.log('[前端] 文件选择:', file);
  selectedFiles.value.push(file);
};

const handleSendMessage = async () => {
  console.log('[前端] ========== 开始发送消息 ==========');
  console.log('[前端] 输入消息:', inputMessage.value);
  console.log('[前端] 是否发送中:', isSending.value);
  console.log('[前端] 启用语音:', props.enableVoice);

  if (!inputMessage.value.trim() || isSending.value) {
    console.log('[前端] 消息为空或正在发送，跳过');
    return;
  }

  isSending.value = true;
  const baseUrl = API_BASE_URL ? `${API_BASE_URL}/api` : '/api';
  emit('stream-start');
  
  try {
    const userMessage: Message = {
      role: "user",
      content: inputMessage.value.trim(),
      time: formatTime(new Date()),
    };
    
    if (selectedFiles.value.length > 0) {
      userMessage.files = [...selectedFiles.value];
      console.log('[前端] 附加文件:', selectedFiles.value);
    }
    
    props.messageHistory.push(userMessage);
    console.log('[前端] 用户消息已添加到历史记录');
    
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
    
    console.log('[前端] 请求数据:', requestData);
    console.log('[前端] Token:', userStore.token ? userStore.token.substring(0, 20) + '...' : 'null');
    
    const enableVoiceParam = props.enableVoice !== false ? "true" : "false";
    const url = `${baseUrl}/dify/chat-with-voice?enable_voice=${enableVoiceParam}`;
    console.log('[前端] 请求URL:', url);
    
    const response = await fetch(url, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json", 
        "Authorization": "Bearer " + userStore.token,
        "Accept": "text/event-stream"
      },
      body: JSON.stringify(requestData),
    });
    
    console.log('[前端] 响应状态:', response.status, response.statusText);
    console.log('[前端] 响应头:', Object.fromEntries(response.headers.entries()));
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('[前端] 请求失败:', errorText);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    inputMessage.value = "";
    selectedFiles.value = [];
    triggerSuccessAnimation();
    
    console.log('[前端] ========== 开始处理流式响应 ==========');
    await handleStreamResponse(response);
    
  } catch (error) {
    console.error('[前端] 发送消息失败:', error);
  } finally {
    isSending.value = false;
    emit('stream-end');
    console.log('[前端] ========== 发送消息结束 ==========');
  }
};

const handleStreamResponse = async (response: any) => {
  console.log('[前端] 开始读取流式响应');
  
  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  const aiMessage = ref<Message>({
    role: "ai",
    content: "",
    time: formatTime(new Date()),
  });
  props.messageHistory.push(aiMessage.value);
  console.log('[前端] AI消息已添加到历史记录');
  
  let fullText = "";
  let displayText = "";
  let typingIndex = 0;
  let isTyping = false;
  let currentEvent = "";
  let chunkCount = 0;
  let eventCount = 0;
  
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
      if (done) {
        console.log('[前端] 流式响应读取完成');
        break;
      }
      
      chunkCount++;
      const chunk = decoder.decode(value, { stream: true });
      console.log(`[前端] 收到chunk #${chunkCount}:`, chunk.substring(0, 100) + '...');
      
      const lines = chunk.split('\n');
      
      for (const line of lines) {
        if (line.startsWith('event: ')) {
          currentEvent = line.slice(7).trim();
          console.log(`[前端] 事件类型: ${currentEvent}`);
        } else if (line.startsWith('data: ')) {
          const dataStr = line.slice(6);
          if (dataStr.trim() === '[DONE]') {
            console.log('[前端] 收到 [DONE] 标记');
            continue;
          }
          
          try {
            const data = JSON.parse(dataStr);
            eventCount++;
            console.log(`[前端] 事件 #${eventCount} (${currentEvent}):`, data);
            
            if (currentEvent === 'message') {
              fullText += data.content || '';
              console.log(`[前端] 累计文本长度: ${fullText.length}, 当前片段: "${data.content}"`);

              // 发出流式片段事件，供虚拟人动作驱动使用
              if (data.content) {
                emit('stream-chunk', data.content);
              }

              if (!isTyping) {
                isTyping = true;
                typeText();
              }
            } else if (currentEvent === 'audio') {
              console.log('[前端] 收到音频数据事件');
              console.log('[前端] audio.format:', data.format, 'audio.sample_rate:', data.sample_rate, 'audio.sampleRate(可能不存在):', (data as any).sampleRate);
              console.log('[前端] audio Base64 长度:', data.content?.length);
              try {
                await playAudio(data.content, { format: data.format, sampleRate: data.sample_rate });
                console.log('[前端] 已调用 playAudio 播放音频');
              } catch (e) {
                console.error('[前端] playAudio 调用失败:', e);
              }
            } else if (currentEvent === 'audio_error') {
              console.error('[前端] 音频错误:', data.error, data.message);
            } else if (currentEvent === 'message_end') {
              conversationId.value = data.conversation_id || '';
              console.log('[前端] message_end, conversation_id:', conversationId.value);
              emit('message-sent', aiMessage.value);
            } else if (currentEvent === 'done') {
              conversationId.value = data.conversation_id || '';
              console.log('[前端] done, conversation_id:', conversationId.value);
              emit('message-sent', aiMessage.value);
            } else if (currentEvent === 'error') {
              console.error('[前端] 收到错误事件:', data.error);
            }
          } catch (e) {
            console.error('[前端] 解析 SSE 数据失败:', e);
            console.error('[前端] 原始数据:', dataStr);
          }
        }
      }
    }
    
    console.log(`[前端] 流式处理完成: 总共 ${chunkCount} 个 chunks, ${eventCount} 个事件`);
  } catch (error) {
    console.error('[前端] 流式处理错误:', error);
  }
};

const handleResponseText = (message: any) => {
  console.log('[前端] 语音识别结果:', typeof message);
  const parsedMessage = JSON.parse(message);
  inputMessage.value = dealTextBuffer(inputMessage.value, parsedMessage);
  console.log('[前端] 更新后的输入:', inputMessage.value);

  // 如果开启了自动发送，并且检测到句子结束
  if (props.autoSend && parsedMessage.data?.cn?.st?.ed) {
    console.log('[前端] 语音识别结束，触发自动发送');
    handleSendMessage();
  }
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

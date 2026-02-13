<template>
  <div class="page-wrapper">
    <div class="interview-container">
      <!-- 左侧区域 -->
      <div class="left-panel">
        <!-- 对话历史区域 -->
        <div class="conversation-container">
          <div class="panel-title">对话历史</div>
          <div class="conversation-wrapper">
            <DifyConversationVue :messages="messages" class="conversation-placeholder" />
          </div>
        </div>
        
        <!-- 输入区域 -->
        <div class="input-container">
          <!-- <DifyChatBoxVue 
          :messageHistory="messages" 
          :apiKeyId= 1
          /> -->
          <DifyChatBoxWithVoiceVue 
          :messageHistory="messages" 
          :apiKeyId= 1
          :enableVoice="true"
          />
        </div>
      </div>
      
      <!-- 右侧区域 -->
      <div class="right-panel">
        <!-- 摄像头区域 -->
        <div class="camera-container">
          <div class="panel-title">视频通话</div>
          <div class="camera-wrapper">
            <GetCaremaVue class="camera-placeholder" />
          </div>
          <div class="camera-controls">
            <button class="control-btn" @click="toggleCamera">
              <span class="control-icon">{{ cameraEnabled ? '📹' : '🔴' }}</span>
              <span class="control-text">{{ cameraEnabled ? '摄像头开' : '摄像头关' }}</span>
            </button>
            <button class="control-btn" @click="toggleMute">
              <span class="control-icon">{{ isMuted ? '🔇' : '🎤' }}</span>
              <span class="control-text">{{ isMuted ? '麦克风关' : '麦克风开' }}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref, watch } from "vue";
import DifyChatBoxVue from "@/components/chat/DifyChatBox.vue";
import  DifyConversationVue  from "@/components/chat/DifyConversation.vue";
import { ChatBoxVue } from "@/components";
import DifyChatBoxWithVoiceVue from "@/components/chat/DifyChatBoxWithVoice.vue";
import { ConversationVue } from "@/components";
import type { Message } from "@/components/chat/Conversation.vue";
import GetCaremaVue from "@/components/media/GetCarema.vue";

const props = defineProps<{
  messages: Message[];
}>();

const emit = defineEmits<{
  'update:messages': [messages: Message[]];
}>();

const messages = ref<Message[]>(props.messages || []);

watch(() => props.messages, (newMessages) => {
  messages.value = newMessages;
}, { deep: true });

watch(messages, (newMessages) => {
  emit('update:messages', newMessages);
}, { deep: true });

// 摄像头和麦克风状态
const cameraEnabled = ref(true);
const isMuted = ref(false);

// 切换摄像头
const toggleCamera = () => {
  cameraEnabled.value = !cameraEnabled.value;
};

// 切换麦克风
const toggleMute = () => {
  isMuted.value = !isMuted.value;
};
</script>
<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.interview-container {
  height: 100%;
  width: 100%;
  display: flex;
  gap: 16px;
  padding: 16px;
  background-color: #f5f7fa;
  box-sizing: border-box;
  overflow: hidden;
}

.left-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  min-width: 0;
}

.conversation-container {
  flex: 1;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 0;
}

.panel-title {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  padding: 12px 16px;
  border-bottom: 1px solid #e4e7ed;
  background-color: #fafafa;
}

.conversation-wrapper {
  flex: 1;
  overflow: hidden;
  min-height: 0;
}

.conversation-placeholder {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  box-sizing: border-box;
}

.input-container {
  flex: 0 0 auto;
  min-height: 120px;
  max-height: 250px;
}

.right-panel {
  flex: 0 0 360px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  overflow: hidden;
}

.camera-container {
  flex: 1;
  background-color: #ffffff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.camera-wrapper {
  flex: 1;
  background-color: #f0f2f5;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  overflow: hidden;
  min-height: 200px;
}

.camera-placeholder {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.camera-controls {
  display: flex;
  gap: 8px;
  padding: 12px;
  border-top: 1px solid #e4e7ed;
  background-color: #fafafa;
}

.control-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 12px;
  background-color: #ffffff;
  border: 1px solid #dcdfe6;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: #606266;
  cursor: pointer;
  transition: all 0.2s ease;
}

.control-btn:hover {
  background-color: #e4e7ed;
  border-color: #c6e2ff;
  color: #333333;
}

.control-icon {
  font-size: 16px;
}

.control-text {
  font-size: 12px;
}

@media (max-width: 1024px) {
  .interview-container {
    flex-direction: column;
    overflow-y: auto;
  }
  
  .right-panel {
    flex: 0 0 auto;
    max-height: 400px;
  }
  
  .conversation-container {
    max-height: 300px;
  }
}

@media (max-width: 768px) {
  .interview-container {
    padding: 8px;
    gap: 8px;
  }
  
  .right-panel {
    max-height: 300px;
  }
  
  .control-text {
    display: none;
  }
  
  .control-btn {
    padding: 8px;
  }
  
  .input-container {
    min-height: 100px;
    max-height: 200px;
  }
}

.conversation-placeholder::-webkit-scrollbar {
  width: 6px;
}

.conversation-placeholder::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.conversation-placeholder::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.conversation-placeholder::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>

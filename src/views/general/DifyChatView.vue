<template>
  <div class="dify-chat-view">
    <div class="chat-container">
      <div class="chat-header">
        <h2 class="chat-title">Dify 智能对话</h2>
        <div class="chat-actions">
          <el-button 
            type="primary" 
            size="small" 
            @click="handleNewConversation"
            :icon="Plus"
          >
            新对话
          </el-button>
        </div>
      </div>
      
      <div class="chat-content">
        <div class="conversation-area">
          <DifyConversationVue :messages="messages" />
        </div>
        
        <div class="input-area">
          <DifyChatBoxVue 
            :messageHistory="messages"
            :apiKeyId="apiKeyId"
            :conversationId="currentConversationId"
            @message-sent="handleMessageSent"
            @stream-start="handleStreamStart"
            @stream-end="handleStreamEnd"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { ElButton } from "element-plus";
import { Plus } from "@element-plus/icons-vue";
import DifyConversationVue from "@/components/chat/DifyConversation.vue";
import DifyChatBoxVue from "@/components/chat/DifyChatBox.vue";
import type { Message } from "@/components/chat/DifyConversation.vue";

const messages = ref<Message[]>([]);
const currentConversationId = ref<string>("");
const apiKeyId = ref<number>(1);
const isStreaming = ref(false);

const handleNewConversation = () => {
  messages.value = [];
  currentConversationId.value = "";
};

const handleMessageSent = (message: Message) => {
  console.log("消息发送完成:", message);
};

const handleStreamStart = () => {
  isStreaming.value = true;
};

const handleStreamEnd = () => {
  isStreaming.value = false;
};
</script>

<style scoped>
.dify-chat-view {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f5f7fa;
  padding: 20px;
  box-sizing: border-box;
}

.chat-container {
  width: 100%;
  max-width: 1200px;
  height: 100%;
  background-color: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e2e8f0;
  background-color: #ffffff;
}

.chat-title {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
}

.chat-actions {
  display: flex;
  gap: 12px;
}

.chat-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.conversation-area {
  flex: 1;
  overflow: hidden;
  padding: 0;
  background-color: #ffffff;
}

.input-area {
  padding: 20px 24px;
  border-top: 1px solid #e2e8f0;
  background-color: #ffffff;
  min-height: 120px;
}

@media (max-width: 768px) {
  .dify-chat-view {
    padding: 10px;
  }
  
  .chat-header {
    padding: 16px;
  }
  
  .chat-title {
    font-size: 18px;
  }
  
  .input-area {
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .chat-header {
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
  
  .chat-actions {
    width: 100%;
  }
  
  .chat-actions .el-button {
    width: 100%;
  }
}
</style>

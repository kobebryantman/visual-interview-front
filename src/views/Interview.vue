<template>
  <div class="page-wrapper">
    <div class="interview-container">
      <!-- 左侧区域 -->
      <div class="left-panel">
        <!-- 摄像头区域 -->
        <div class="camera-container">
          <div class="panel-title">我的面试</div>
          <div class="camera-wrapper">
            <GetCaremaVue class="camera-placeholder" />
          </div>
        </div>
        
        <!-- 聊天区域 -->
        <div class="chat-container">
          <ChatBoxVue :messageHistory="messages" />
        </div>
      </div>
      
      <!-- 右侧区域 -->
      <div class="right-panel">
      <!-- 评分区域 -->
      <div class="score-container">
        <div class="panel-title">面试评分</div>
        <div class="score-content">
          <div class="score-item">
            <div class="score-label">回答质量</div>
            <div class="score-bar">
              <div class="score-progress" style="width: 85%"></div>
            </div>
            <div class="score-value">8.5</div>
          </div>
          <div class="score-item">
            <div class="score-label">语言表达</div>
            <div class="score-bar">
              <div class="score-progress" style="width: 82%"></div>
            </div>
            <div class="score-value">8.2</div>
          </div>
          <div class="score-item">
            <div class="score-label">逻辑思维</div>
            <div class="score-bar">
              <div class="score-progress" style="width: 88%"></div>
            </div>
            <div class="score-value">8.8</div>
          </div>
          <div class="score-item">
            <div class="score-label">专业知识</div>
            <div class="score-bar">
              <div class="score-progress" style="width: 86%"></div>
            </div>
            <div class="score-value">8.6</div>
          </div>
        </div>
      </div>
      
      <!-- 对话历史 -->
      <div class="conversation-container">
        <div class="panel-title">对话历史</div>
        <div class="conversation-wrapper">
          <ConversationVue :messages="messages" class="conversation-placeholder" />
        </div>
      </div>
    </div>
    </div>
  </div>
</template>
<script lang="ts" setup>
import { ref } from "vue";
import { ChatBoxVue } from "@/components";
import { ConversationVue } from "@/components";
import type { Message } from "@/components/Conversation.vue";
import GetCaremaVue from "@/components/GetCarema.vue";
const messages = ref<Array<Message>>([]);
</script>
<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

/* 整体容器 */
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

/* 左侧面板 */
.left-panel {
  flex: 10;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  min-width: 0;
}

/* 摄像头容器 */
.camera-container {
  flex: 1;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  min-height: 0;
}

/* 面板标题 */
.panel-title {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin-bottom: 12px;
}

/* 摄像头包装器 */
.camera-wrapper {
  flex: 1;
  border-radius: 6px;
  overflow: hidden;
  min-height: 0;
}

/* 摄像头占位符 */
.camera-placeholder {
  width: 100%;
  height: 100%;
  background-color: #f0f2f5;
  border: 1px solid #e4e7ed;
  box-sizing: border-box;
}

/* 聊天容器 */
.chat-container {
  height: 200px;
  min-height: 200px;
  max-height: 200px;
}

/* 右侧面板 */
.right-panel {
  flex: 4;
  width: 360px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  height: 100%;
  overflow: hidden;
}

/* 评分容器 */
.score-container {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  flex-shrink: 0;
}

/* 评分内容 */
.score-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 评分项 */
.score-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* 评分标签 */
.score-label {
  width: 80px;
  font-size: 14px;
  color: #606266;
  flex-shrink: 0;
}

/* 评分条 */
.score-bar {
  flex: 1;
  height: 8px;
  background-color: #f0f2f5;
  border-radius: 4px;
  overflow: hidden;
}

/* 评分进度 */
.score-progress {
  height: 100%;
  background-color: #000000;
  border-radius: 4px;
}

/* 评分值 */
.score-value {
  width: 30px;
  font-size: 14px;
  font-weight: 500;
  color: #303133;
  text-align: right;
  flex-shrink: 0;
}

/* 对话历史容器 */
.conversation-container {
  flex: 1;
  background-color: #ffffff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* 对话包装器 */
.conversation-wrapper {
  flex: 1;
  overflow: hidden;
  min-height: 0;
}

/* 对话占位符 */
.conversation-placeholder {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  box-sizing: border-box;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .interview-container {
    flex-direction: column;
  }
  
  .right-panel {
    width: 100%;
    height: 400px;
  }
  
  .left-panel {
    height: calc(100vh - 432px);
  }
}

@media (max-width: 768px) {
  .interview-container {
    padding: 8px;
    gap: 8px;
  }
  
  .right-panel {
    height: 300px;
  }
  
  .left-panel {
    height: calc(100vh - 316px);
  }
  
  .chat-container {
    height: 150px;
    max-height: 150px;
  }
}
</style>

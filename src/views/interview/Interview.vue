<template>
  <div class="page-wrapper">
    <div class="interview-container">
      <!-- Main Content Grid -->
      <div class="main-grid">
        <!-- Left Panel: Conversation -->
        <div class="panel left-panel">
          <!-- 历史对话列表 -->
          <div v-if="activeMode === 'history'" class="history-panel">
            <div class="history-header">
              <span class="history-title">选择要继续的对话</span>
              <button class="back-btn" @click="activeMode = 'new'">← 返回</button>
            </div>
            <div class="history-list">
              <div
                v-for="conv in conversationList"
                :key="conv.conversation_id"
                class="history-item"
                :class="{ selected: selectedConversation?.conversation_id === conv.conversation_id }"
                @click="selectConversation(conv)"
              >
                <div class="history-item-header">
                  <span class="history-item-title">{{ conv.title || '未命名对话' }}</span>
                  <span class="history-item-date">{{ formatDate(conv.created_at) }}</span>
                </div>
                <div class="history-item-desc">{{ conv.app_type || 'chat' }}</div>
              </div>
              <div v-if="conversationList.length === 0" class="history-empty">
                暂无历史对话
              </div>
            </div>
            <div v-if="selectedConversation" class="history-actions">
              <button class="action-btn primary" @click="continueConversation">继续此对话</button>
            </div>
          </div>

          <!-- 新建面试模式 -->
          <template v-else>
            <div class="panel-header">
              <div class="header-left">
                <!-- 标签页切换 -->
                <div class="mode-tabs">
                  <button
                    class="tab-btn"
                    :class="{ active: activeMode === 'new' }"
                    @click="activeMode = 'new'"
                  >
                    新建面试
                  </button>
                  <button
                    class="tab-btn"
                    :class="{ active: activeMode === 'history' }"
                    @click="switchToHistory"
                  >
                    历史对话
                  </button>
                </div>
              </div>
              <div class="header-right">
                <div class="status-badge">
                  <span class="status-dot"></span>
                  <span>在线</span>
                </div>
              </div>
            </div>

            <div class="conversation-wrapper">
              <DifyConversationVue :messages="messages" class="conversation-content" />
            </div>

            <div class="input-wrapper">
              <DifyChatBoxVue
                :messageHistory="messages"
                :apiKeyId="2"
                :conversationId="currentConversationId"
              />
            </div>
          </template>
        </div>

        <!-- Right Panel: Visual & Status -->
        <div class="right-column">
          <!-- Camera Card -->
          <div class="panel camera-card">
            <div class="card-header">
              <span class="title">实时画面</span>
              <div class="device-icons">
                <span class="icon" :class="{ active: cameraEnabled }">📷</span>
                <span class="icon" :class="{ active: !isMuted }">🎙️</span>
              </div>
            </div>

            <div class="camera-viewport">
              <GetCaremaVue class="video-feed" />

              <!-- Simple Overlay Controls -->
              <div class="viewport-overlay">
                <button
                  class="control-btn"
                  @click="toggleCamera"
                  :class="{ 'off': !cameraEnabled }"
                  :title="cameraEnabled ? '关闭摄像头' : '开启摄像头'"
                >
                  {{ cameraEnabled ? '关闭视频' : '开启视频' }}
                </button>
                <button
                  class="control-btn"
                  @click="toggleMute"
                  :class="{ 'off': isMuted }"
                  :title="isMuted ? '解除静音' : '静音'"
                >
                  {{ isMuted ? '解除静音' : '静音' }}
                </button>
              </div>
            </div>

            <div class="device-check">
              <div class="check-item">
                <span class="check-label">摄像头</span>
                <span class="check-status" :class="{ 'ok': cameraEnabled }">{{ cameraEnabled ? '正常' : '已禁用' }}</span>
              </div>
              <div class="check-item">
                <span class="check-label">麦克风</span>
                <span class="check-status" :class="{ 'ok': !isMuted }">{{ isMuted ? '已静音' : '正常' }}</span>
              </div>
              <div class="check-item">
                <span class="check-label">网络连接</span>
                <span class="check-status ok">稳定</span>
              </div>
            </div>
          </div>

          <!-- Guidelines Card -->
          <div class="panel info-card">
            <div class="card-header small">
              <span class="title">面试须知</span>
            </div>
            <div class="info-content">
              <div class="guideline-item">
                <span class="number">01</span>
                <span>请确保背景整洁专业。</span>
              </div>
              <div class="guideline-item">
                <span class="number">02</span>
                <span>说话清晰，语速适中。</span>
              </div>
              <div class="guideline-item">
                <span class="number">03</span>
                <span>您可以使用聊天窗口发送代码片段。</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";
import { api } from "@/utils/user";
import DifyChatBoxVue from "@/components/chat/DifyChatBox.vue";
import DifyConversationVue from "@/components/chat/DifyConversation.vue";
import GetCaremaVue from "@/components/media/GetCarema.vue";
import type { Message } from "@/components/chat/Conversation.vue";

const props = defineProps<{
  messages: Message[];
}>();

const emit = defineEmits<{
  'update:messages': [messages: Message[]];
}>();

// 模式切换
const activeMode = ref<'new' | 'history'>('new');

// 历史对话相关
interface Conversation {
  conversation_id: string;
  title: string;
  app_type: string;
  created_at: string;
}

const conversationList = ref<Conversation[]>([]);
const selectedConversation = ref<Conversation | null>(null);
const currentConversationId = ref<string>("");

const messages = ref<Message[]>(props.messages || []);

watch(() => props.messages, (newMessages) => {
  messages.value = newMessages;
}, { deep: true });

watch(messages, (newMessages) => {
  emit('update:messages', newMessages);
}, { deep: true });

// 切换到历史记录模式
const switchToHistory = async () => {
  activeMode.value = 'history';
  selectedConversation.value = null;
  await fetchConversations();
};

// 获取对话列表
const fetchConversations = async () => {
  try {
    const res = await api.get("/dify/conversations", {
      params: { limit: 50, offset: 0 }
    });
    if (res.data?.data) {
      conversationList.value = res.data.data;
    }
  } catch (error) {
    console.error("获取对话列表失败:", error);
  }
};

// 选择对话
const selectConversation = (conv: Conversation) => {
  selectedConversation.value = conv;
};

// 继续选中的对话
const continueConversation = async () => {
  if (!selectedConversation.value) return;

  try {
    // 获取该对话的消息历史
    const res = await api.get(`/dify/conversations/${selectedConversation.value.conversation_id}/messages`, {
      params: { limit: 50, offset: 0 }
    });

    if (res.data?.data) {
      // 转换消息格式
      const historyMessages: Message[] = res.data.data.map((msg: any) => ({
        id: msg.message_id || msg.id,
        role: msg.role === "user" ? "user" : "ai",
        content: msg.content || msg.answer || "",
        createdAt: msg.created_at
      }));

      messages.value = historyMessages;
      currentConversationId.value = selectedConversation.value.conversation_id;
      activeMode.value = 'new';
    }
  } catch (error) {
    console.error("获取对话消息失败:", error);
  }
};

// 格式化日期
const formatDate = (dateStr: string) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// 摄像头和麦克风状态
const cameraEnabled = ref(true);
const isMuted = ref(false);

const toggleCamera = () => {
  cameraEnabled.value = !cameraEnabled.value;
};

const toggleMute = () => {
  isMuted.value = !isMuted.value;
};
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  background-color: #f4f4f5;
  overflow: hidden;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  color: #18181b;
}

.interview-container {
  height: 100%;
  width: 100%;
  margin: 0 auto;
  padding: 16px 24px;
  box-sizing: border-box;
}

/* 模式标签页 */
.mode-tabs {
  display: flex;
  gap: 2px;
  background: #f4f4f5;
  padding: 3px;
  border-radius: 8px;
}

.tab-btn {
  padding: 6px 14px;
  border: none;
  background: transparent;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.tab-btn:hover {
  color: #333;
}

.tab-btn.active {
  background: #fff;
  color: #111;
  box-shadow: 0 1px 2px rgba(0,0,0,0.06);
}

.main-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 20px;
  height: 100%;
}

/* 历史对话面板 */
.history-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #e4e4e7;
  background: #fafafa;
}

.history-title {
  font-size: 14px;
  font-weight: 600;
  color: #111;
}

.back-btn {
  padding: 6px 12px;
  background: #fff;
  border: 1px solid #d4d4d8;
  border-radius: 4px;
  font-size: 12px;
  color: #666;
  cursor: pointer;
}

.back-btn:hover {
  background: #f5f5f5;
  color: #333;
}

.history-list {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
}

.history-item {
  padding: 14px 16px;
  background: #fff;
  border: 1px solid #e4e4e7;
  border-radius: 6px;
  margin-bottom: 8px;
  cursor: pointer;
  transition: all 0.15s;
}

.history-item:hover {
  border-color: #bbb;
  background: #fafafa;
}

.history-item.selected {
  border-color: #111;
  background: #f5f5f5;
}

.history-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}

.history-item-title {
  font-size: 13px;
  font-weight: 600;
  color: #111;
}

.history-item-date {
  font-size: 11px;
  color: #999;
}

.history-item-desc {
  font-size: 12px;
  color: #666;
}

.history-empty {
  text-align: center;
  padding: 40px 20px;
  color: #999;
  font-size: 13px;
}

.history-actions {
  padding: 16px 20px;
  border-top: 1px solid #e4e4e7;
  background: #fafafa;
}

.action-btn {
  width: 100%;
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn.primary {
  background: #111;
  color: #fff;
}

.action-btn.primary:hover {
  background: #333;
}

/* Panel Common Styles */
.panel {
  background: #ffffff;
  border: 1px solid #d4d4d8; /* Zinc-300 - Sharper border */
  border-radius: 6px; /* Reduced radius for industrial look */
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

/* Left Panel */
.left-panel {
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.panel-header {
  height: 56px;
  padding: 0 20px;
  border-bottom: 1px solid #e5e5e5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #ffffff;
  gap: 16px;
}

.header-info {
  display: flex;
  flex-direction: column;
}

.header-info .title {
  font-size: 16px;
  font-weight: 600;
  color: #18181b;
  letter-spacing: -0.01em;
}

.header-info .subtitle {
  font-size: 12px;
  color: #71717a;
  font-family: 'Roboto Mono', monospace; /* Tech feel */
}

.status-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #10b981;
  background: #ecfdf5;
  padding: 4px 12px;
  border-radius: 4px;
  border: 1px solid #d1fae5;
}

.status-dot {
  width: 6px;
  height: 6px;
  background-color: currentColor;
  border-radius: 50%;
}

.conversation-wrapper {
  flex: 1;
  overflow: hidden;
  background: #fafafa;
  position: relative;
  border-top: 1px solid #e5e5e5;
  border-bottom: 1px solid #e5e5e5;
}

.conversation-content {
  width: 100%;
  height: 100%;
}

.input-wrapper {
  padding: 0;
  background: #ffffff;
}

/* Right Column */
.right-column {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Camera Card */
.camera-card {
  box-shadow: none;
}

.card-header {
  padding: 12px 16px;
  border-bottom: 1px solid #e4e4e7;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f8fafc;
}

.card-header.small {
  padding: 10px 16px;
}

.card-header .title {
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #52525b;
}

.device-icons {
  display: flex;
  gap: 8px;
}

.device-icons .icon {
  font-size: 14px;
  opacity: 0.3;
}

.device-icons .icon.active {
  opacity: 1;
}

.camera-viewport {
  position: relative;
  aspect-ratio: 16/9;
  background: #18181b;
  overflow: hidden;
}

.video-feed {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.viewport-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  padding: 12px;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  display: flex;
  justify-content: center;
  gap: 12px;
}

.control-btn {
  padding: 6px 16px;
  border-radius: 4px;
  border: 1px solid rgba(255,255,255,0.2);
  background: rgba(0,0,0,0.6);
  color: white;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.control-btn:hover {
  background: rgba(255,255,255,0.1);
}

.control-btn.off {
  background: #ef4444;
  border-color: #ef4444;
}

.device-check {
  padding: 16px;
  background: #ffffff;
}

.check-item {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  padding: 8px 0;
  border-bottom: 1px solid #f4f4f5;
}

.check-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.check-label {
  color: #71717a;
}

.check-status {
  font-weight: 500;
  color: #ef4444;
}

.check-status.ok {
  color: #10b981;
}

/* Info Card */
.info-card {
  flex: 1;
}

.info-content {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.guideline-item {
  display: flex;
  gap: 12px;
  font-size: 13px;
  color: #52525b;
  line-height: 1.5;
}

.guideline-item .number {
  font-family: 'Roboto Mono', monospace;
  color: #d4d4d8;
  font-weight: 500;
}

/* Responsive Design */
@media (max-width: 1024px) {
  .main-grid {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
  }
  
  .right-column {
    order: -1;
    flex-direction: row;
  }
  
  .camera-card {
    flex: 2;
  }
  
  .info-card {
    flex: 1;
  }
}

@media (max-width: 768px) {
  .right-column {
    flex-direction: column;
  }
  
  .camera-card, .info-card {
    width: 100%;
  }
  
  .interview-container {
    padding: 16px;
  }
}
</style>

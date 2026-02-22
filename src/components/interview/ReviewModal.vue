<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal-container" @click.stop>
      <header class="modal-header">
        <div class="header-title">
          <span class="icon-wrapper">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </span>
          <h3>{{ isEdit ? '修改评价' : '面试评价' }}</h3>
        </div>
        <button class="btn-close" @click="$emit('close')">
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </header>

      <div class="modal-body">
        <!-- 顶部信息栏：候选人 + 总体评分 -->
        <div class="top-section">
          <div class="candidate-info">
            <div class="avatar">{{ record?.candidateName?.charAt(0) || '?' }}</div>
            <div class="info">
              <h4>{{ record?.candidateName }}</h4>
              <p>{{ record?.position }}</p>
            </div>
          </div>
          
          <div class="rating-input-group">
            <div class="score-label-wrapper">
              <span class="score-title">综合评分</span>
              <span :class="['score-badge', scoreClass]">{{ scoreLabel }}</span>
            </div>
            <div class="score-control">
              <input 
                v-model.number="form.score" 
                type="range" 
                min="0" 
                max="100" 
                step="1"
                class="main-score-slider"
                :style="{ '--progress': `${form.score}%` }"
              />
              <div class="score-value-display">
                <input 
                  v-model.number="form.score" 
                  type="number" 
                  min="0" 
                  max="100"
                  class="score-number-input"
                />
                <span class="score-total">/ 100</span>
              </div>
            </div>
          </div>
        </div>

        <div class="content-grid">
          <!-- 左列：评分维度 -->
          <div class="left-column">
            <div class="section-card">
              <div class="section-header-sm">
                <span class="icon">📊</span>
                <span class="title">能力评估</span>
              </div>
              <div class="dimensions-list">
                <div class="dimension-item" v-for="(value, key) in form.dimensions" :key="key">
                  <div class="dim-header">
                    <span class="dim-label">{{ getDimLabel(key) }}</span>
                    <span class="dim-value">{{ value }}</span>
                  </div>
                  <div class="slider-wrapper">
                    <input 
                      v-model.number="form.dimensions[key]" 
                      type="range" 
                      min="0" 
                      max="100" 
                      step="1"
                      class="dim-slider"
                      :style="{ '--progress': `${value}%` }"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div class="section-card mt-4">
              <div class="section-header-sm">
                <span class="icon">🤔</span>
                <span class="title">推荐意见</span>
              </div>
              <div class="recommend-options">
                <button 
                  v-for="opt in recommendOptions" 
                  :key="opt.value"
                  :class="['recommend-btn', { selected: form.recommendation === opt.value }]"
                  @click="form.recommendation = opt.value"
                >
                  <span class="recommend-icon">{{ opt.icon }}</span>
                  <span class="recommend-label">{{ opt.label }}</span>
                </button>
              </div>
            </div>
          </div>

          <!-- 右列：评价内容 -->
          <div class="right-column">
            <div class="section-card ai-card">
              <div class="section-header-sm">
                <div class="title-group">
                  <span class="icon">✨</span>
                  <span class="title">AI 辅助评价</span>
                </div>
                <div class="ai-actions">
                  <button class="ai-btn" :disabled="aiLoading" @click="generateAiReview">
                    <span v-if="aiLoading" class="loading-spinner"></span>
                    <span v-else>
                      <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" class="mr-1">
                        <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 12z"></path>
                        <path d="M21 3v9h-9"></path>
                      </svg>
                      生成评价
                    </span>
                  </button>
                </div>
              </div>
              
              <div class="ai-content-area">
                <transition name="fade">
                  <div v-if="aiText" class="ai-result-box">
                    <div class="ai-text-content">{{ aiText }}</div>
                    <div class="ai-result-actions">
                      <button class="action-btn" @click="applyAiReview">应用到评价</button>
                      <button class="action-btn secondary" @click="aiText = ''">清除</button>
                    </div>
                  </div>
                  <div v-else class="ai-placeholder">
                    <div class="placeholder-icon">🤖</div>
                    <p>点击生成，AI 将根据面试记录自动分析并撰写评价</p>
                  </div>
                </transition>
              </div>
            </div>

            <div class="section-card mt-4">
              <div class="input-group">
                <label>评价摘要</label>
                <textarea 
                  v-model="form.summary" 
                  rows="2"
                  placeholder="一句话总结面试表现..."
                  class="form-textarea"
                ></textarea>
              </div>

              <div class="input-group mt-3">
                <label>详细评价</label>
                <textarea 
                  v-model="form.detailedReview" 
                  rows="5"
                  placeholder="详细描述候选人的表现、优缺点及建议..."
                  class="form-textarea"
                ></textarea>
              </div>

              <div class="tags-section mt-3">
                <label>评价标签</label>
                <div class="tags-container">
                  <button 
                    v-for="tag in presetTags" 
                    :key="tag"
                    :class="['tag-chip', { active: form.tags.includes(tag) }]"
                    @click="toggleTag(tag)"
                  >
                    {{ tag }}
                  </button>
                  <div class="custom-tag-input">
                    <input 
                      v-model="newTag"
                      type="text"
                      placeholder="+ 自定义"
                      @keyup.enter="addCustomTag"
                      @blur="addCustomTag"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="modal-footer">
        <button class="btn-cancel" @click="$emit('close')">取消</button>
        <button class="btn-submit" @click="submit">
          <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" class="mr-2">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v13a2 2 0 0 1-2 2z"></path>
            <polyline points="17 21 17 13 7 13 7 21"></polyline>
            <polyline points="7 3 7 8 15 8"></polyline>
          </svg>
          保存评价
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useUserStore } from '@/stores/api';
import { requestDifyChatStream } from '@/utils/dify';

// Types (inline for simplicity if not imported)
interface InterviewRecord {
  id: string;
  candidateName: string;
  position: string;
  reviewed?: boolean;
  score?: number;
  tags?: string[];
  summary?: string;
  detailedReview?: string;
  dimensions?: Record<string, number>;
  recommendation?: string;
  questions?: string[]; // Needed for AI generation
}

interface ReviewForm {
  score: number;
  tags: string[];
  summary: string;
  detailedReview: string;
  dimensions: Record<string, number>;
  recommendation: string;
}

const props = defineProps<{
  record?: InterviewRecord | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'submit', data: any): void;
}>();

const isEdit = computed(() => !!props.record?.reviewed);
const userStore = useUserStore();

const presetTags = [
  '技术扎实', '基础一般', '沟通清晰', '表达欠佳',
  '逻辑清晰', '思维跳跃', '经验丰富', '经验不足',
  '积极主动', '态度认真', '文化匹配', '建议复试',
  '强烈推荐', '有待观察',
];

const recommendOptions = [
  { value: 'strong_yes', label: '强烈推荐', icon: '🌟' },
  { value: 'yes', label: '推荐', icon: '✅' },
  { value: 'maybe', label: '待定', icon: '🤔' },
  { value: 'no', label: '不推荐', icon: '❌' },
  { value: 'strong_no', label: '淘汰', icon: '🚫' },
];

const newTag = ref('');
const aiLoading = ref(false);
const aiText = ref('');

// Form State
const form = ref<ReviewForm>({
  score: 80,
  tags: [],
  summary: '',
  detailedReview: '',
  dimensions: {
    technical: 80,
    communication: 80,
    logic: 80,
    culture: 80,
    potential: 80
  },
  recommendation: 'maybe'
});

// Initialize form when record changes
watch(() => props.record, (newRecord) => {
  if (newRecord) {
    form.value = {
      score: newRecord.score ?? 80,
      tags: newRecord.tags ? [...newRecord.tags] : [],
      summary: newRecord.summary ?? '',
      detailedReview: newRecord.detailedReview ?? '',
      dimensions: {
        technical: newRecord.dimensions?.technical ?? 80,
        communication: newRecord.dimensions?.communication ?? 80,
        logic: newRecord.dimensions?.logic ?? 80,
        culture: newRecord.dimensions?.culture ?? 80,
        potential: newRecord.dimensions?.potential ?? 80
      },
      recommendation: newRecord.recommendation ?? 'maybe'
    };
  }
}, { immediate: true });

// Computeds
const scoreLabel = computed(() => {
  const s = form.value.score;
  if (s >= 90) return 'S级 - 卓越';
  if (s >= 80) return 'A级 - 优秀';
  if (s >= 70) return 'B级 - 良好';
  if (s >= 60) return 'C级 - 合格';
  return 'D级 - 不合格';
});

const scoreClass = computed(() => {
  const s = form.value.score;
  if (s >= 90) return 'badge-s';
  if (s >= 80) return 'badge-a';
  if (s >= 70) return 'badge-b';
  if (s >= 60) return 'badge-c';
  return 'badge-d';
});

// Methods
const getDimLabel = (key: string) => {
  const map: Record<string, string> = {
    technical: '技术能力',
    communication: '沟通能力',
    logic: '逻辑思维',
    culture: '文化匹配',
    potential: '发展潜力'
  };
  return map[key] || key;
};

const toggleTag = (tag: string) => {
  const index = form.value.tags.indexOf(tag);
  if (index > -1) {
    form.value.tags.splice(index, 1);
  } else {
    form.value.tags.push(tag);
  }
};

const addCustomTag = () => {
  if (newTag.value.trim() && !form.value.tags.includes(newTag.value.trim())) {
    form.value.tags.push(newTag.value.trim());
    newTag.value = '';
  }
};

const generateAiReview = async () => {
  if (!props.record?.questions || props.record.questions.length === 0) {
    aiText.value = "无法生成：暂无面试问答记录。";
    return;
  }
  
  aiLoading.value = true;
  aiText.value = '';
  
  try {
    const questionsText = props.record.questions.join("\n");
    const query = `请根据以下面试问答记录，生成一份专业的面试评价。包含：
    1. 候选人优势
    2. 不足之处
    3. 综合建议
    
    面试记录：
    ${questionsText}`;
    
    await requestDifyChatStream(
      {
        query,
        inputs: {},
        user: String(userStore.user?.id || "test_user"),
        api_key_id: 3,
      },
      { token: userStore.token },
      (text: string) => {
        aiText.value = text;
      }
    );
  } catch (error) {
    console.error('AI generation failed:', error);
    aiText.value = "生成失败，请重试。";
  } finally {
    aiLoading.value = false;
  }
};

const applyAiReview = () => {
  if (!aiText.value) return;
  
  // Simple heuristic to split summary and detail
  const text = aiText.value;
  const summaryMatch = text.match(/综合建议[：:]\s*([\s\S]+?)$/);
  
  const summaryText = summaryMatch?.[1];
  if (summaryText) {
    form.value.detailedReview = text;
    form.value.summary = summaryText.slice(0, 100) + '...';
  } else {
    form.value.detailedReview = text;
    form.value.summary = text.slice(0, 100) + '...';
  }
  
  // Try to extract keywords as tags
  const keywords = ['技术扎实', '沟通清晰', '逻辑清晰', '经验丰富', '基础薄弱'];
  keywords.forEach(kw => {
    if (text.includes(kw) && !form.value.tags.includes(kw)) {
      form.value.tags.push(kw);
    }
  });
};

const submit = () => {
  emit('submit', { ...props.record, ...form.value, reviewed: true });
  emit('close');
};
</script>

<style scoped>
/* 共享变量与父组件保持一致 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
}

.modal-container {
  width: 100%;
  max-width: 900px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  box-shadow: 
    0 10px 40px rgba(0, 0, 0, 0.1),
    0 0 0 1px rgba(228, 228, 231, 0.5);
  display: flex;
  flex-direction: column;
  max-height: 90vh;
  overflow: hidden;
  animation: modal-in 0.3s ease-out;
}

@keyframes modal-in {
  from { opacity: 0; transform: scale(0.95) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

/* Header */
.modal-header {
  padding: 16px 24px;
  border-bottom: 1px solid rgba(228, 228, 231, 0.5);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.5);
}

.header-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-title h3 {
  font-size: 18px;
  font-weight: 600;
  color: #18181b;
  margin: 0;
}

.icon-wrapper {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #eff6ff;
  color: #3b82f6;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-close {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: #71717a;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-close:hover {
  background: #f4f4f5;
  color: #18181b;
}

/* Body */
.modal-body {
  padding: 24px;
  overflow-y: auto;
  flex: 1;
}

/* Top Section */
.top-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding: 16px;
  background: linear-gradient(to right, #f8fafc, #ffffff);
  border-radius: 12px;
  border: 1px solid #e2e8f0;
}

.candidate-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #3b82f6;
  color: white;
  font-size: 20px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 6px rgba(59, 130, 246, 0.2);
}

.info h4 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #18181b;
}

.info p {
  margin: 4px 0 0;
  font-size: 14px;
  color: #71717a;
}

.rating-input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 300px;
}

.score-label-wrapper {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.score-title {
  font-size: 14px;
  font-weight: 500;
  color: #71717a;
}

.score-badge {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.badge-s { background: #dcfce7; color: #166534; }
.badge-a { background: #dbeafe; color: #1e40af; }
.badge-b { background: #fef9c3; color: #854d0e; }
.badge-c { background: #fee2e2; color: #991b1b; }
.badge-d { background: #f4f4f5; color: #52525b; }

.score-control {
  display: flex;
  align-items: center;
  gap: 12px;
}

.main-score-slider {
  flex: 1;
  height: 8px;
  -webkit-appearance: none;
  background: #e2e8f0;
  border-radius: 4px;
  outline: none;
  background-image: linear-gradient(#3b82f6, #3b82f6);
  background-repeat: no-repeat;
  background-size: var(--progress) 100%;
}

.main-score-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: white;
  border: 2px solid #3b82f6;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  transition: transform 0.1s;
}

.main-score-slider::-webkit-slider-thumb:hover {
  transform: scale(1.1);
}

.score-value-display {
  display: flex;
  align-items: baseline;
  gap: 4px;
  background: white;
  padding: 4px 8px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
}

.score-number-input {
  width: 40px;
  border: none;
  font-size: 16px;
  font-weight: 700;
  color: #18181b;
  text-align: right;
  padding: 0;
  outline: none;
}

.score-total {
  font-size: 12px;
  color: #a1a1aa;
}

/* Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 24px;
}

@media (max-width: 768px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}

.section-card {
  background: rgba(255, 255, 255, 0.5);
  border-radius: 12px;
  border: 1px solid rgba(228, 228, 231, 0.5);
  padding: 16px;
}

.ai-card {
  background: linear-gradient(to bottom, #f8fafc, rgba(255,255,255,0.5));
  border: 1px solid #e2e8f0;
}

.section-header-sm {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-header-sm .title {
  font-size: 15px;
  font-weight: 600;
  color: #3f3f46;
  margin-left: 8px;
}

.section-header-sm .icon {
  font-size: 18px;
}

/* Dimensions */
.dimension-item {
  margin-bottom: 16px;
}

.dim-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  font-size: 13px;
}

.dim-label { color: #52525b; font-weight: 500; }
.dim-value { color: #3b82f6; font-weight: 600; }

.dim-slider {
  width: 100%;
  height: 6px;
  -webkit-appearance: none;
  background: #f1f5f9;
  border-radius: 3px;
  outline: none;
  background-image: linear-gradient(#3b82f6, #3b82f6);
  background-repeat: no-repeat;
  background-size: var(--progress) 100%;
}

.dim-slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: white;
  border: 2px solid #3b82f6;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0,0,0,0.1);
}

/* Recommendations */
.recommend-options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.recommend-btn {
  padding: 10px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
}

.recommend-btn:hover {
  background: #f4f4f5;
  border-color: #d4d4d8;
}

.recommend-btn.selected {
  background: #eff6ff;
  border-color: #3b82f6;
  color: #1e40af;
}

.recommend-btn.selected .recommend-icon {
  transform: scale(1.1);
}

/* AI Section */
.ai-actions {
  display: flex;
  gap: 8px;
}

.ai-btn {
  background: #000;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: opacity 0.2s;
}

.ai-btn:hover { opacity: 0.9; }
.ai-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.loading-spinner {
  width: 12px;
  height: 12px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.ai-content-area {
  min-height: 100px;
  background: white;
  border-radius: 8px;
  border: 1px solid #e4e4e7;
  padding: 12px;
  position: relative;
}

.ai-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100px;
  color: #a1a1aa;
  font-size: 13px;
  text-align: center;
}

.placeholder-icon {
  font-size: 24px;
  margin-bottom: 8px;
  opacity: 0.5;
}

.ai-result-box {
  font-size: 14px;
  line-height: 1.6;
  color: #3f3f46;
  white-space: pre-wrap;
}

.ai-result-actions {
  margin-top: 12px;
  display: flex;
  gap: 8px;
  justify-content: flex-end;
}

.action-btn {
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  background: #eff6ff;
  color: #2563eb;
  border: none;
}

.action-btn:hover { background: #dbeafe; }
.action-btn.secondary { background: #f4f4f5; color: #52525b; }
.action-btn.secondary:hover { background: #e4e4e7; }

/* Inputs */
.input-group label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: #52525b;
  margin-bottom: 6px;
}

.form-textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  font-size: 14px;
  color: #18181b;
  resize: vertical;
  background: #fafafa;
  transition: all 0.2s;
}

.form-textarea:focus {
  outline: none;
  border-color: #3b82f6;
  background: white;
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
}

/* Tags */
.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag-chip {
  padding: 4px 12px;
  border-radius: 16px;
  font-size: 12px;
  border: 1px solid #e4e4e7;
  background: white;
  color: #52525b;
  cursor: pointer;
  transition: all 0.2s;
}

.tag-chip:hover {
  border-color: #d4d4d8;
  background: #f4f4f5;
}

.tag-chip.active {
  background: #18181b;
  color: white;
  border-color: #18181b;
}

.custom-tag-input input {
  width: 80px;
  padding: 4px 8px;
  border: 1px dashed #cbd5e1;
  border-radius: 16px;
  font-size: 12px;
  outline: none;
  color: #52525b;
}

.custom-tag-input input:focus {
  border-color: #3b82f6;
  width: 120px;
}

/* Footer */
.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid rgba(228, 228, 231, 0.5);
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  background: rgba(255, 255, 255, 0.5);
}

.btn-cancel {
  padding: 8px 16px;
  border-radius: 8px;
  border: 1px solid #e4e4e7;
  background: white;
  color: #52525b;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}

.btn-cancel:hover { background: #f4f4f5; }

.btn-submit {
  padding: 8px 20px;
  border-radius: 8px;
  border: none;
  background: #18181b;
  color: white;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.btn-submit:hover {
  background: #27272a;
  transform: translateY(-1px);
}

/* Utility */
.mr-1 { margin-right: 4px; }
.mr-2 { margin-right: 8px; }
.mt-3 { margin-top: 12px; }
.mt-4 { margin-top: 16px; }

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>

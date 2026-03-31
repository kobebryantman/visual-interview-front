<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-container" :class="{ 'quick-mode': mode === 'quick' }" @click.stop>

      <!-- 模式切换提示 -->
      <div v-if="showModeTip" class="mode-tip">
        <span v-if="mode === 'quick'">快捷模式 - 使用默认评分快速保存</span>
        <span v-else>完整模式 - 提供详细评价</span>
      </div>

      <header class="modal-header">
        <div class="header-title">
          <span class="icon-wrapper">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
            </svg>
          </span>
          <h3>{{ isEdit ? '修改评价' : (mode === 'quick' ? '快捷评价' : '面试评价') }}</h3>
        </div>
        <div class="header-actions">
          <!-- 模式切换 -->
          <button v-if="!isEdit && !record?.reviewed" class="mode-switch-btn" @click="toggleMode">
            {{ mode === 'quick' ? '完整评价' : '快捷评价' }}
          </button>
          <button class="btn-close" @click="$emit('close')">
            <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </header>

      <div class="modal-body">
        <!-- 顶部信息栏 -->
        <div class="top-section">
          <div class="candidate-info">
            <div class="avatar">{{ displayName.charAt(0) || '?' }}</div>
            <div class="info">
              <h4>{{ displayName }}</h4>
              <p>{{ record?.position }}</p>
              <span class="role-tag">{{ viewRole === 'interviewer' ? '候选人' : '面试官' }}</span>
            </div>
          </div>

          <!-- 快捷模式：简单评分 -->
          <div v-if="mode === 'quick'" class="quick-rating-group">
            <div class="quick-score-label">
              <span>综合评分</span>
              <span :class="['quick-score-badge', quickScoreClass]">{{ quickScoreLabel }}</span>
            </div>
            <div class="quick-score-control">
              <button class="quick-btn" @click="decreaseQuickScore">−</button>
              <div class="quick-score-display">{{ quickScore }}</div>
              <button class="quick-btn" @click="increaseQuickScore">+</button>
            </div>
            <div class="quick-presets">
              <button
                v-for="preset in quickPresets"
                :key="preset.value"
                :class="['preset-btn', { active: quickScore === preset.value }]"
                @click="quickScore = preset.value"
              >
                {{ preset.label }}
              </button>
            </div>
          </div>

          <!-- 完整模式：滑块评分 -->
          <div v-else class="rating-input-group">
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

        <!-- 快捷模式：跳过按钮 -->
        <div v-if="mode === 'quick'" class="quick-skip-section">
          <button class="skip-btn" @click="handleQuickSkip">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="13 17 18 12 13 7"></polyline>
              <polyline points="6 17 11 12 6 7"></polyline>
            </svg>
            跳过评价，使用默认分数 {{ defaultScore }} 分
          </button>
        </div>

        <!-- 完整模式：多维度评价 -->
        <div v-if="mode === 'detail'" class="content-grid">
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
        <button class="btn-submit" :disabled="submitting" @click="handleSubmit">
          <span v-if="submitting" class="loading-spinner"></span>
          <svg v-else viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" stroke-width="2" fill="none" class="mr-2">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v13a2 2 0 0 1-2 2z"></path>
            <polyline points="17 21 17 13 7 13 7 21"></polyline>
            <polyline points="7 3 7 8 15 8"></polyline>
          </svg>
          {{ submitting ? '保存中...' : '保存评价' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import { useUserStore } from '@/stores/api';
import { requestDifyChatStream } from '@/utils/dify';
import { ElMessage } from 'element-plus';
import { api } from '@/utils/user';

interface InterviewRecord {
  id: string | number;
  candidateName: string;
  position: string;
  reviewed?: boolean;
  score?: number;
  tags?: string[];
  summary?: string;
  detailedReview?: string;
  dimensions?: Record<string, number>;
  recommendation?: string;
  questions?: string[];
}

interface ReviewForm {
  score: number;
  tags: string[];
  summary: string;
  detailedReview: string;
  dimensions: Record<string, number>;
  recommendation: string;
}

type Mode = 'quick' | 'detail';
type ViewRole = 'interviewer' | 'interviewee';

const props = defineProps<{
  record?: InterviewRecord | null;
  viewRole?: ViewRole;
  defaultScore?: number;
  initialMode?: Mode;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'submit', data: ReviewSubmitData): void;
  (e: 'skip', data: { score: number }): void;
}>();

const userStore = useUserStore();

// 默认分数配置
const defaultScore = props.defaultScore ?? 75;
const showModeTip = ref(true);

// 模式状态
const mode = ref<Mode>(props.initialMode || 'quick');
const isEdit = computed(() => !!props.record?.reviewed);

// 快捷评分
const quickScore = ref(defaultScore);
const quickPresets = [
  { label: '不合格', value: 60 },
  { label: '合格', value: 70 },
  { label: '良好', value: 80 },
  { label: '优秀', value: 90 },
];

const quickScoreLabel = computed(() => {
  const s = quickScore.value;
  if (s >= 90) return 'S - 卓越';
  if (s >= 80) return 'A - 优秀';
  if (s >= 70) return 'B - 良好';
  if (s >= 60) return 'C - 合格';
  return 'D - 不合格';
});

const quickScoreClass = computed(() => {
  const s = quickScore.value;
  if (s >= 90) return 'badge-s';
  if (s >= 80) return 'badge-a';
  if (s >= 70) return 'badge-b';
  if (s >= 60) return 'badge-c';
  return 'badge-d';
});

const increaseQuickScore = () => {
  if (quickScore.value < 100) quickScore.value += 5;
};

const decreaseQuickScore = () => {
  if (quickScore.value > 0) quickScore.value -= 5;
};

// 完整表单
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
const submitting = ref(false);

// 根据角色显示不同名称
const displayName = computed(() => {
  if (!props.record) return '';
  return props.viewRole === 'interviewee'
    ? (props.record as any).interviewerName || '面试官'
    : props.record.candidateName;
});

// 分数标签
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

// 切换模式
const toggleMode = () => {
  mode.value = mode.value === 'quick' ? 'detail' : 'quick';
  showModeTip.value = true;
};

// 监听record变化，初始化表单
watch(() => props.record, (newRecord) => {
  if (newRecord) {
    // 编辑模式，切换到完整模式
    if (newRecord.reviewed) {
      mode.value = 'detail';
    }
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
    quickScore.value = newRecord.score ?? defaultScore;
  }
}, { immediate: true });

// 维度标签映射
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

// 快捷跳过
const handleQuickSkip = () => {
  emit('skip', { score: quickScore.value });
  emit('close');
};

// 生成AI评价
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

  const keywords = ['技术扎实', '沟通清晰', '逻辑清晰', '经验丰富', '基础薄弱'];
  keywords.forEach(kw => {
    if (text.includes(kw) && !form.value.tags.includes(kw)) {
      form.value.tags.push(kw);
    }
  });
};

// 提交评价
const handleSubmit = async () => {
  if (submitting.value) return;
  submitting.value = true;

  try {
    // 构建提交数据
    const submitData: ReviewSubmitData = mode.value === 'quick'
      ? {
          score: quickScore.value,
          dimensions: form.value.dimensions,
          detailedReview: '',
          tags: [],
          summary: '',
          recommendation: 'maybe'
        }
      : {
          score: form.value.score,
          dimensions: form.value.dimensions,
          detailedReview: form.value.detailedReview,
          tags: form.value.tags,
          summary: form.value.summary,
          recommendation: form.value.recommendation
        };

    // 如果有record id，调用API保存
    if (props.record?.id) {
      const payload = {
        score: submitData.score,
        result: submitData.recommendation || 'pending',
        tags: submitData.tags,
        comments: submitData.detailedReview,
      };

      try {
        // 调用真实面试记录的评价接口
        await api.post(`/room/interview-records/${props.record.id}/review`, payload);
        ElMessage.success('评价已保存');
      } catch (error: any) {
        // API不存在时，使用本地存储作为临时方案
        if (error?.response?.status === 404) {
          console.warn('评价API暂未实现，使用本地存储');
          // 保存到本地存储
          const localReviews = JSON.parse(localStorage.getItem('local_reviews') || '{}');
          localReviews[props.record.id] = {
            ...payload,
            savedAt: new Date().toISOString()
          };
          localStorage.setItem('local_reviews', JSON.stringify(localReviews));
          ElMessage.success('评价已保存（本地）');
        } else {
          throw error;
        }
      }
    }

    emit('submit', submitData);
    emit('close');
  } catch (error) {
    console.error('Failed to submit review:', error);
    ElMessage.error('保存评价失败，请重试');
  } finally {
    submitting.value = false;
  }
};

interface ReviewSubmitData {
  score: number;
  dimensions: Record<string, number>;
  detailedReview: string;
  tags: string[];
  summary: string;
  recommendation: string;
}
</script>

<style scoped>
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
  background: rgba(255, 255, 255, 0.98);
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

.modal-container.quick-mode {
  max-width: 480px;
}

@keyframes modal-in {
  from { opacity: 0; transform: scale(0.95) translateY(10px); }
  to { opacity: 1; transform: scale(1) translateY(0); }
}

/* 模式提示 */
.mode-tip {
  padding: 8px 24px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-size: 12px;
  color: #64748b;
  text-align: center;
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

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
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

.mode-switch-btn {
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: white;
  color: #64748b;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.mode-switch-btn:hover {
  background: #f8fafc;
  color: #18181b;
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

.role-tag {
  display: inline-block;
  margin-top: 4px;
  padding: 2px 8px;
  background: #f1f5f9;
  border-radius: 4px;
  font-size: 11px;
  color: #64748b;
}

/* 快捷评分 */
.quick-rating-group {
  text-align: center;
}

.quick-score-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 12px;
}

.quick-score-label span:first-child {
  font-size: 14px;
  color: #71717a;
}

.quick-score-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

.quick-score-control {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-bottom: 12px;
}

.quick-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid #e2e8f0;
  background: white;
  font-size: 18px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quick-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
  background: #eff6ff;
}

.quick-score-display {
  font-size: 48px;
  font-weight: 700;
  color: #18181b;
  font-family: 'JetBrains Mono', monospace;
  min-width: 80px;
  text-align: center;
}

.quick-presets {
  display: flex;
  gap: 8px;
  justify-content: center;
}

.preset-btn {
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  background: white;
  font-size: 12px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s;
}

.preset-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}

.preset-btn.active {
  background: #3b82f6;
  border-color: #3b82f6;
  color: white;
}

/* 快捷跳过 */
.quick-skip-section {
  text-align: center;
  margin-bottom: 16px;
}

.skip-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  background: transparent;
  color: #64748b;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}

.skip-btn:hover {
  border-color: #3b82f6;
  color: #3b82f6;
  background: #eff6ff;
}

/* 评分标签 */
.badge-s { background: #dcfce7; color: #166534; }
.badge-a { background: #dbeafe; color: #1e40af; }
.badge-b { background: #fef9c3; color: #854d0e; }
.badge-c { background: #fee2e2; color: #991b1b; }
.badge-d { background: #f4f4f5; color: #52525b; }

/* 完整评分 */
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
}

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

.action-btn.secondary { background: #f4f4f5; color: #52525b; }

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
}

.form-textarea:focus {
  outline: none;
  border-color: #3b82f6;
  background: white;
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

.btn-submit:hover { background: #27272a; }
.btn-submit:disabled { opacity: 0.7; cursor: not-allowed; }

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

<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal-container" @click.stop>
      <div class="modal-header">
        <h3>{{ isEdit ? '修改评价' : '面试评价' }}</h3>
        <button class="btn-close" @click="$emit('close')">✕</button>
      </div>

      <div class="modal-body">
        <!-- 候选人信息 -->
        <div class="candidate-info">
          <div class="avatar">{{ record?.candidateName?.charAt(0) || '?' }}</div>
          <div class="info">
            <h4>{{ record?.candidateName }}</h4>
            <p>{{ record?.position }}</p>
          </div>
        </div>

        <!-- 评分 -->
        <div class="rating-section">
          <label>总体评分</label>
          <div class="rating-input">
            <input 
              v-model.number="form.score" 
              type="number" 
              min="0" 
              max="10" 
              step="0.5"
              class="score-input"
            />
            <span class="score-divider">/</span>
            <span class="score-max">10</span>
          </div>
          <div class="score-labels">
            <span :class="['score-badge', scoreClass]">{{ scoreLabel }}</span>
          </div>
        </div>

        <!-- 能力维度 -->
        <div class="dimensions-section">
          <label>能力评估</label>
          <div class="dimensions">
            <div class="dimension">
              <span class="dim-name">技术能力</span>
              <input 
                v-model.number="form.dimensions.technical" 
                type="range" 
                min="0" 
                max="10" 
                step="0.5"
              />
              <span class="dim-score">{{ form.dimensions.technical }}</span>
            </div>
            <div class="dimension">
              <span class="dim-name">沟通能力</span>
              <input 
                v-model.number="form.dimensions.communication" 
                type="range" 
                min="0" 
                max="10" 
                step="0.5"
              />
              <span class="dim-score">{{ form.dimensions.communication }}</span>
            </div>
            <div class="dimension">
              <span class="dim-name">逻辑思维</span>
              <input 
                v-model.number="form.dimensions.logic" 
                type="range" 
                min="0" 
                max="10" 
                step="0.5"
              />
              <span class="dim-score">{{ form.dimensions.logic }}</span>
            </div>
            <div class="dimension">
              <span class="dim-name">文化匹配</span>
              <input 
                v-model.number="form.dimensions.culture" 
                type="range" 
                min="0" 
                max="10" 
                step="0.5"
              />
              <span class="dim-score">{{ form.dimensions.culture }}</span>
            </div>
            <div class="dimension">
              <span class="dim-name">发展潜力</span>
              <input 
                v-model.number="form.dimensions.potential" 
                type="range" 
                min="0" 
                max="10" 
                step="0.5"
              />
              <span class="dim-score">{{ form.dimensions.potential }}</span>
            </div>
          </div>
        </div>

        <!-- 标签 -->
        <div class="tags-section">
          <label>评价标签</label>
          <div class="tags-select">
            <button 
              v-for="tag in presetTags" 
              :key="tag"
              :class="['tag-btn', { selected: form.tags.includes(tag) }]"
              @click="toggleTag(tag)"
            >
              {{ tag }}
            </button>
          </div>
          <div class="custom-tag">
            <input 
              v-model="newTag"
              type="text"
              placeholder="添加自定义标签..."
              @keyup.enter="addCustomTag"
            />
            <button @click="addCustomTag">添加</button>
          </div>
        </div>

        <!-- 评价摘要 -->
        <div class="summary-section">
          <label>评价摘要</label>
          <textarea 
            v-model="form.summary" 
            rows="2"
            placeholder="一句话总结面试表现..."
          ></textarea>
        </div>

        <!-- 详细评价 -->
        <div class="detail-section">
          <label>详细评价</label>
          <textarea 
            v-model="form.detailedReview" 
            rows="4"
            placeholder="详细描述候选人的表现、优缺点及建议..."
          ></textarea>
        </div>

        <!-- 推荐意见 -->
        <div class="recommendation-section">
          <label>推荐意见</label>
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

      <div class="modal-footer">
        <button class="btn-cancel" @click="$emit('close')">取消</button>
        <button class="btn-submit" @click="submit">保存评价</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { InterviewRecord, ReviewForm } from '../types';

const props = defineProps<{
  record?: InterviewRecord | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'submit', data: any): void;
}>();

const isEdit = computed(() => !!props.record?.reviewed);

const presetTags = [
  '技术扎实', '基础一般', '沟通清晰', '表达欠佳',
  '逻辑清晰', '思维跳跃', '经验丰富', '经验不足',
  '积极主动', '态度认真', '文化匹配', '建议复试',
  '强烈推荐', '有待观察',
];

const recommendOptions = [
  { value: 'strong_yes', label: '强烈推荐', icon: '👍' },
  { value: 'yes', label: '推荐', icon: '✓' },
  { value: 'maybe', label: '待定', icon: '?' },
  { value: 'no', label: '不推荐', icon: '✗' },
  { value: 'strong_no', label: '强烈不推荐', icon: '👎' },
];

const newTag = ref('');

const form = ref<ReviewForm>({
  score: props.record?.score || 8,
  tags: props.record?.tags ? [...props.record.tags] : [],
  summary: props.record?.summary || '',
  detailedReview: props.record?.detailedReview || '',
  dimensions: {
    technical: props.record?.dimensions?.technical || 8,
    communication: props.record?.dimensions?.communication || 8,
    logic: props.record?.dimensions?.logic || 8,
    culture: props.record?.dimensions?.culture || 8,
    potential: props.record?.dimensions?.potential || 8,
  },
  recommendation: props.record?.dimensions ? 'yes' : 'yes',
});

const scoreClass = computed(() => {
  const s = form.value.score;
  if (s >= 9) return 'excellent';
  if (s >= 7.5) return 'good';
  if (s >= 6) return 'average';
  return 'poor';
});

const scoreLabel = computed(() => {
  const s = form.value.score;
  if (s >= 9) return '优秀';
  if (s >= 7.5) return '良好';
  if (s >= 6) return '及格';
  return '不及格';
});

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

const submit = () => {
  emit('submit', {
    recordId: props.record?.id,
    ...form.value,
  });
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-container {
  background: white;
  border-radius: 20px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow: hidden;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #f4f4f5;
}

.modal-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #18181b;
  margin: 0;
}

.btn-close {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: #f4f4f5;
  color: #71717a;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-close:hover {
  background: #e4e4e7;
  color: #18181b;
}

.modal-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}

/* 候选人信息 */
.candidate-info {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding: 16px;
  background: #fafafa;
  border-radius: 12px;
}

.candidate-info .avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: 600;
}

.candidate-info .info h4 {
  font-size: 16px;
  font-weight: 600;
  color: #18181b;
  margin: 0 0 4px 0;
}

.candidate-info .info p {
  font-size: 14px;
  color: #71717a;
  margin: 0;
}

/* 评分 */
.rating-section {
  margin-bottom: 24px;
}

.rating-section label,
.dimensions-section label,
.tags-section label,
.summary-section label,
.detail-section label,
.recommendation-section label {
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #71717a;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 12px;
}

.rating-input {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.score-input {
  width: 100px;
  padding: 12px;
  border: 2px solid #e4e4e7;
  border-radius: 10px;
  font-size: 28px;
  font-weight: 700;
  font-family: 'JetBrains Mono', monospace;
  text-align: center;
  color: #18181b;
}

.score-input:focus {
  outline: none;
  border-color: #18181b;
}

.score-divider {
  font-size: 20px;
  color: #a1a1aa;
}

.score-max {
  font-size: 20px;
  color: #71717a;
  font-family: 'JetBrains Mono', monospace;
}

.score-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
}

.score-badge.excellent {
  background: #dcfce7;
  color: #166534;
}

.score-badge.good {
  background: #dbeafe;
  color: #1e40af;
}

.score-badge.average {
  background: #fef3c7;
  color: #92400e;
}

.score-badge.poor {
  background: #fee2e2;
  color: #991b1b;
}

/* 能力维度 */
.dimensions-section {
  margin-bottom: 24px;
}

.dimensions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.dimension {
  display: flex;
  align-items: center;
  gap: 12px;
}

.dim-name {
  width: 80px;
  font-size: 13px;
  color: #52525b;
}

.dimension input[type="range"] {
  flex: 1;
  height: 6px;
  -webkit-appearance: none;
  background: #f4f4f5;
  border-radius: 3px;
  outline: none;
}

.dimension input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  background: #18181b;
  border-radius: 50%;
  cursor: pointer;
}

.dim-score {
  width: 40px;
  text-align: right;
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
  font-weight: 600;
  color: #18181b;
}

/* 标签 */
.tags-section {
  margin-bottom: 24px;
}

.tags-select {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.tag-btn {
  padding: 6px 14px;
  background: white;
  border: 1px solid #e4e4e7;
  border-radius: 20px;
  font-size: 13px;
  color: #52525b;
  cursor: pointer;
  transition: all 0.2s;
}

.tag-btn:hover {
  border-color: #18181b;
}

.tag-btn.selected {
  background: #18181b;
  border-color: #18181b;
  color: white;
}

.custom-tag {
  display: flex;
  gap: 8px;
}

.custom-tag input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  font-size: 13px;
}

.custom-tag button {
  padding: 10px 16px;
  background: #f4f4f5;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  color: #52525b;
  cursor: pointer;
}

/* 评价输入 */
.summary-section,
.detail-section {
  margin-bottom: 24px;
}

.summary-section textarea,
.detail-section textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #e4e4e7;
  border-radius: 10px;
  font-size: 14px;
  resize: vertical;
}

.summary-section textarea:focus,
.detail-section textarea:focus {
  outline: none;
  border-color: #18181b;
}

/* 推荐意见 */
.recommendation-section {
  margin-bottom: 24px;
}

.recommend-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.recommend-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 16px 12px;
  background: white;
  border: 1px solid #e4e4e7;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
  min-width: 80px;
}

.recommend-btn:hover {
  border-color: #18181b;
}

.recommend-btn.selected {
  background: #18181b;
  border-color: #18181b;
  color: white;
}

.recommend-icon {
  font-size: 20px;
}

.recommend-label {
  font-size: 12px;
}

/* 底部 */
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid #f4f4f5;
}

.btn-cancel {
  padding: 10px 20px;
  background: transparent;
  border: none;
  color: #71717a;
  font-size: 14px;
  cursor: pointer;
  border-radius: 8px;
}

.btn-submit {
  padding: 10px 24px;
  background: #18181b;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}

.btn-submit:hover {
  background: #27272a;
}
</style>

<template>
  <div class="record-card" @click="showDetail = true">
    <!-- 头部：头像和名称 -->
    <div class="card-header">
      <div class="avatar">
        <img v-if="displayAvatar" :src="displayAvatar" alt="avatar" />
        <span v-else>{{ displayName.charAt(0) }}</span>
      </div>
      <div class="header-info">
        <span class="role-label">{{ viewRole === 'interviewer' ? '候选人' : '面试官' }}</span>
        <h4 class="name">{{ displayName }}</h4>
      </div>
      <button class="more-btn" @click.stop="showActions = !showActions">
        <span>⋯</span>
      </button>
    </div>

    <!-- 职位和分数 -->
    <div class="card-body">
      <div class="position-row">
        <h5 class="position">{{ record.position }}</h5>
        <span :class="['score-badge', scoreClass]">{{ record.score }}分</span>
      </div>
      
      <p class="summary">"{{ record.summary }}"</p>
      
      <div class="tags">
        <span v-for="(tag, index) in record.tags.slice(0, 3)" :key="index" class="tag">
          {{ tag }}
        </span>
      </div>
    </div>

    <!-- 底部 -->
    <div class="card-footer">
      <span class="date">{{ formatDate(record.date) }}</span>
      <button 
        v-if="viewRole === 'interviewer' && !record.reviewed" 
        class="btn-review"
        @click.stop="$emit('edit-review', record)"
      >
        修改评价
      </button>
      <button 
        v-else
        class="btn-detail"
        @click.stop="showDetail = true"
      >
        查看详情
      </button>
    </div>

    <!-- 详情弹窗 -->
    <Teleport to="body">
      <div v-if="showDetail" class="modal-overlay" @click="showDetail = false">
        <div class="modal-content" @click.stop>
          <div class="modal-header">
            <h3>面试详情</h3>
            <button class="close-btn" @click="showDetail = false">✕</button>
          </div>
          
          <div class="modal-body">
            <div class="detail-section">
              <div class="detail-avatar">
                <img v-if="displayAvatar" :src="displayAvatar" />
                <span v-else>{{ displayName.charAt(0) }}</span>
              </div>
              <div class="detail-info">
                <h4>{{ displayName }}</h4>
                <p>{{ record.position }}</p>
                <span :class="['detail-score', scoreClass]">{{ record.score }}分</span>
              </div>
            </div>

            <div class="detail-section">
              <h5>评价标签</h5>
              <div class="detail-tags">
                <span v-for="(tag, index) in record.tags" :key="index" class="detail-tag">
                  {{ tag }}
                </span>
              </div>
            </div>

            <div class="detail-section">
              <h5>评价摘要</h5>
              <p class="detail-summary">{{ record.summary }}</p>
            </div>

            <div v-if="record.detailedReview" class="detail-section">
              <h5>详细评价</h5>
              <p class="detail-text">{{ record.detailedReview }}</p>
            </div>

            <div class="detail-section">
              <h5>面试信息</h5>
              <div class="detail-meta">
                <div class="meta-item">
                  <span class="label">日期</span>
                  <span class="value">{{ record.date }}</span>
                </div>
                <div class="meta-item">
                  <span class="label">时长</span>
                  <span class="value">{{ record.duration }}分钟</span>
                </div>
                <div class="meta-item">
                  <span class="label">{{ viewRole === 'interviewer' ? '面试官' : '面试者' }}</span>
                  <span class="value">{{ viewRole === 'interviewer' ? record.interviewerName : record.candidateName }}</span>
                </div>
              </div>
            </div>

            <!-- 评价维度 -->
            <div v-if="record.dimensions" class="detail-section">
              <h5>能力评估</h5>
              <div class="dimensions">
                <div v-if="record.dimensions.technical !== undefined" class="dimension">
                  <span class="dim-label">技术能力</span>
                  <div class="dim-bar">
                    <div class="dim-fill" :style="{ width: `${record.dimensions.technical * 10}%` }"></div>
                  </div>
                  <span class="dim-score">{{ record.dimensions.technical }}</span>
                </div>
                <div v-if="record.dimensions.communication !== undefined" class="dimension">
                  <span class="dim-label">沟通能力</span>
                  <div class="dim-bar">
                    <div class="dim-fill" :style="{ width: `${record.dimensions.communication * 10}%` }"></div>
                  </div>
                  <span class="dim-score">{{ record.dimensions.communication }}</span>
                </div>
                <div v-if="record.dimensions.logic !== undefined" class="dimension">
                  <span class="dim-label">逻辑思维</span>
                  <div class="dim-bar">
                    <div class="dim-fill" :style="{ width: `${record.dimensions.logic * 10}%` }"></div>
                  </div>
                  <span class="dim-score">{{ record.dimensions.logic }}</span>
                </div>
              </div>
            </div>
          </div>

          <div v-if="viewRole === 'interviewer'" class="modal-footer">
            <button class="btn-edit-review" @click="showDetail = false; $emit('edit-review', record)">
              修改评价
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { InterviewRecord, ParticipantRole } from '../types';

const props = defineProps<{
  record: InterviewRecord;
  viewRole: ParticipantRole;
}>();

defineEmits<{
  (e: 'edit-review', record: InterviewRecord): void;
}>();

const showDetail = ref(false);
const showActions = ref(false);

// 根据查看角色决定显示谁的信息
const displayName = computed(() => {
  return props.viewRole === 'interviewer' 
    ? props.record.candidateName 
    : props.record.interviewerName;
});

const displayAvatar = computed(() => {
  return props.viewRole === 'interviewer'
    ? props.record.candidateAvatar
    : props.record.interviewerAvatar;
});

// 分数等级
const scoreClass = computed(() => {
  const score = props.record.score;
  if (score >= 9) return 'excellent';
  if (score >= 7.5) return 'good';
  if (score >= 6) return 'average';
  return 'poor';
});

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
};
</script>

<style scoped>
.record-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #f4f4f5;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
}

.record-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  border-color: #e4e4e7;
}

/* 头部 */
.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
  font-weight: 600;
  overflow: hidden;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.header-info {
  flex: 1;
}

.role-label {
  font-size: 11px;
  color: #a1a1aa;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.name {
  font-size: 15px;
  font-weight: 600;
  color: #18181b;
  margin: 0;
}

.more-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: #a1a1aa;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.more-btn:hover {
  background: #f4f4f5;
  color: #71717a;
}

/* 主体 */
.card-body {
  margin-bottom: 16px;
}

.position-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.position {
  font-size: 14px;
  font-weight: 600;
  color: #18181b;
  margin: 0;
}

.score-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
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

.summary {
  font-size: 13px;
  color: #71717a;
  line-height: 1.5;
  margin: 0 0 12px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.tag {
  padding: 4px 10px;
  background: #f4f4f5;
  border-radius: 4px;
  font-size: 11px;
  color: #71717a;
}

/* 底部 */
.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid #f4f4f5;
}

.date {
  font-size: 12px;
  color: #a1a1aa;
  font-family: 'JetBrains Mono', monospace;
}

.btn-review,
.btn-detail {
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.btn-review {
  background: #18181b;
  color: white;
}

.btn-review:hover {
  background: #27272a;
}

.btn-detail {
  background: #f4f4f5;
  color: #71717a;
}

.btn-detail:hover {
  background: #e4e4e7;
  color: #18181b;
}

/* 详情弹窗 */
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

.modal-content {
  background: white;
  border-radius: 16px;
  width: 100%;
  max-width: 560px;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #f4f4f5;
}

.modal-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #18181b;
  margin: 0;
}

.close-btn {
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

.close-btn:hover {
  background: #e4e4e7;
  color: #18181b;
}

.modal-body {
  padding: 24px;
}

.detail-section {
  margin-bottom: 24px;
}

.detail-section:last-child {
  margin-bottom: 0;
}

.detail-section h5 {
  font-size: 12px;
  font-weight: 500;
  color: #a1a1aa;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0 0 12px 0;
}

.detail-section:first-child {
  display: flex;
  align-items: center;
  gap: 16px;
}

.detail-avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  font-weight: 600;
  overflow: hidden;
}

.detail-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.detail-info h4 {
  font-size: 18px;
  font-weight: 600;
  color: #18181b;
  margin: 0 0 4px 0;
}

.detail-info p {
  font-size: 14px;
  color: #71717a;
  margin: 0 0 8px 0;
}

.detail-score {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  font-family: 'JetBrains Mono', monospace;
}

.detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.detail-tag {
  padding: 6px 14px;
  background: #f4f4f5;
  border-radius: 20px;
  font-size: 13px;
  color: #52525b;
}

.detail-summary {
  font-size: 14px;
  color: #52525b;
  line-height: 1.6;
  font-style: italic;
  padding: 16px;
  background: #fafafa;
  border-radius: 8px;
  margin: 0;
}

.detail-text {
  font-size: 14px;
  color: #52525b;
  line-height: 1.6;
  margin: 0;
}

.detail-meta {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.meta-item .label {
  font-size: 12px;
  color: #a1a1aa;
}

.meta-item .value {
  font-size: 14px;
  color: #18181b;
  font-weight: 500;
}

/* 能力评估 */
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

.dim-label {
  width: 80px;
  font-size: 13px;
  color: #71717a;
}

.dim-bar {
  flex: 1;
  height: 6px;
  background: #f4f4f5;
  border-radius: 3px;
  overflow: hidden;
}

.dim-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 3px;
  transition: width 0.3s;
}

.dim-score {
  width: 30px;
  text-align: right;
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  font-weight: 600;
  color: #18181b;
}

/* 弹窗底部 */
.modal-footer {
  padding: 16px 24px;
  border-top: 1px solid #f4f4f5;
  display: flex;
  justify-content: flex-end;
}

.btn-edit-review {
  padding: 10px 20px;
  background: #18181b;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-edit-review:hover {
  background: #27272a;
}
</style>

<template>
  <div class="interview-record-card" :class="{ 'is-hoverable': hoverable }" @click="handleClick">
    <div class="card-header">
      <div class="date-badge">
        <span class="day">{{ dateInfo.day }}</span>
        <span class="month">{{ dateInfo.month }}</span>
      </div>
      <div class="position-info">
        <h3 class="position-title">{{ record.position }}</h3>
        <p class="interview-date">{{ record.date }}</p>
      </div>
      <div class="score-badge" :class="getScoreClass(record.totalScore)">
        {{ record.totalScore }}
      </div>
    </div>

    <div class="card-body" v-if="hasFieldScores">
      <div class="field-scores">
        <div 
          v-for="(score, field) in fieldScores" 
          :key="field"
          class="field-score-item"
        >
          <span class="field-name">{{ field }}</span>
          <div class="score-bar">
            <div 
              class="score-progress" 
              :style="{ width: `${score}%` }"
              :class="getScoreClass(score)"
            ></div>
          </div>
          <span class="score-value">{{ score }}</span>
        </div>
      </div>
    </div>
    <div class="card-body empty-field" v-else>
      <span class="empty-text">暂无评分</span>
    </div>
    <div class="card-meta">
      <div class="meta-tag" v-for="tag in metaTags" :key="tag.label">
        <span class="tag-label">{{ tag.label }}</span>
        <span class="tag-value">{{ tag.value }}</span>
      </div>
    </div>

    <div class="card-footer">
      <el-button type="primary" size="small" @click.stop="handleViewDetail">
        查看详情
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface FieldScores {
  [key: string]: number;
}

interface InterviewRecord {
  date: string;
  position: string;
  totalScore: number;
  fieldScores: FieldScores;
  conversationId?: string | null;
  startTime?: string | null;
  endTime?: string | null;
  feedback?: string | null;
}

interface Props {
  record: InterviewRecord;
  hoverable?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  hoverable: true
})

const emit = defineEmits<{
  click: [record: InterviewRecord]
  viewDetail: [record: InterviewRecord]
}>()

const dateInfo = computed(() => {
  const date = new Date(props.record.date);
  if (Number.isNaN(date.getTime())) {
    return { day: "--", month: "--" };
  }
  return {
    day: date.getDate(),
    month: date.toLocaleString('zh-CN', { month: 'short' })
  };
});

const fieldScores = computed(() => props.record.fieldScores || {});
const hasFieldScores = computed(() => Object.keys(fieldScores.value).length > 0);
const metaTags = computed(() => {
  const tags: { label: string; value: string }[] = [];
  const formatDateTime = (value?: string | null) => {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString("zh-CN", { hour12: false });
  };
  const formatId = (value?: string | null) => {
    if (!value) return "";
    if (value.length <= 10) return value;
    return `${value.slice(0, 6)}...${value.slice(-4)}`;
  };
  const formatDuration = (start?: string | null, end?: string | null) => {
    if (!start || !end) return "-";
    const startDate = new Date(start);
    const endDate = new Date(end);
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) return "-";
    const diffMs = endDate.getTime() - startDate.getTime();
    if (diffMs < 0) return "-";
    const totalMinutes = Math.floor(diffMs / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    if (hours > 0) return `${hours}小时${minutes}分`;
    return `${minutes}分`;
  };

  const conversationText = formatId(props.record.conversationId);
  if (conversationText) tags.push({ label: "会话", value: conversationText });

  const startText = formatDateTime(props.record.startTime);
  if (startText) tags.push({ label: "开始时间", value: startText });

  const endText = formatDateTime(props.record.endTime);
  if (endText) tags.push({ label: "结束时间", value: endText });

  if (props.record.feedback) tags.push({ label: "反馈", value: "有" });

  tags.push({
    label: "花费时间",
    value: formatDuration(props.record.startTime, props.record.endTime)
  });

  return tags;
});

const handleClick = () => {
  emit('click', props.record)
}

const handleViewDetail = () => {
  emit('viewDetail', props.record)
}

const getScoreClass = (score: number) => {
  if (score >= 90) return 'score-excellent'
  if (score >= 80) return 'score-good'
  if (score >= 70) return 'score-average'
  return 'score-poor'
}
</script>

<style scoped>
.interview-record-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  transition: all 0.3s ease;
  cursor: default;
}

.interview-record-card.is-hoverable {
  cursor: pointer;
}

.interview-record-card.is-hoverable:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  border-color: #000000;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
}

.date-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  background: #000000;
  border-radius: 8px;
  color: #ffffff;
  flex-shrink: 0;
}

.date-badge .day {
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
}

.date-badge .month {
  font-size: 12px;
  text-transform: uppercase;
  margin-top: 2px;
}

.position-info {
  flex: 1;
}

.position-title {
  font-size: 18px;
  font-weight: 600;
  color: #000000;
  margin: 0 0 4px 0;
}

.interview-date {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

.score-badge {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 700;
  flex-shrink: 0;
}

.score-badge.score-excellent {
  background: #000000;
  color: #ffffff;
}

.score-badge.score-good {
  background: #333333;
  color: #ffffff;
}

.score-badge.score-average {
  background: #666666;
  color: #ffffff;
}

.score-badge.score-poor {
  background: #999999;
  color: #ffffff;
}

.card-body {
  margin-bottom: 16px;
}

.card-body.empty-field {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 56px;
}

.empty-text {
  font-size: 14px;
  color: #9ca3af;
}

.card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.meta-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  border-radius: 999px;
  background: #f3f4f6;
  color: #374151;
  font-size: 12px;
}

.tag-label {
  color: #6b7280;
}

.tag-value {
  color: #111827;
  font-weight: 600;
}

.field-scores {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.field-score-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.field-name {
  width: 60px;
  font-size: 14px;
  color: #374151;
  font-weight: 500;
  flex-shrink: 0;
}

.score-bar {
  flex: 1;
  height: 8px;
  background: #f3f4f6;
  border-radius: 4px;
  overflow: hidden;
}

.score-progress {
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.score-progress.score-excellent {
  background: #000000;
}

.score-progress.score-good {
  background: #333333;
}

.score-progress.score-average {
  background: #666666;
}

.score-progress.score-poor {
  background: #999999;
}

.score-value {
  width: 40px;
  text-align: right;
  font-size: 14px;
  font-weight: 600;
  color: #000000;
  flex-shrink: 0;
}

.card-footer {
  display: flex;
  justify-content: flex-end;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
}

.card-footer :deep(.el-button--primary) {
  background: #000000;
  border-color: #000000;
}

.card-footer :deep(.el-button--primary:hover) {
  background: #333333;
  border-color: #333333;
}
</style>

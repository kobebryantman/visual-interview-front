<template>
  <div class="interview-record-card" :class="{ 'is-hoverable': hoverable }" @click="handleClick">
    <div class="card-header">
      <div class="date-badge">
        <span class="day">{{ day }}</span>
        <span class="month">{{ month }}</span>
      </div>
      <div class="position-info">
        <h3 class="position-title">{{ record.position }}</h3>
        <p class="interview-date">{{ record.date }}</p>
      </div>
      <div class="score-badge" :class="getScoreClass(record.totalScore)">
        {{ record.totalScore }}
      </div>
    </div>

    <div class="card-body">
      <div class="field-scores">
        <div 
          v-for="(score, field) in record.fieldScores" 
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

    <div class="card-footer">
      <el-button type="primary" size="small" @click.stop="handleViewDetail">
        查看详情
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface FieldScores {
  [key: string]: number;
}

interface InterviewRecord {
  date: string;
  position: string;
  totalScore: number;
  fieldScores: FieldScores;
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

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  return {
    day: date.getDate(),
    month: date.toLocaleString('zh-CN', { month: 'short' })
  }
}

const { day, month } = formatDate(props.record.date)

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
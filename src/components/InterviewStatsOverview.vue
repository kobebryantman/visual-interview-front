<template>
  <div class="stats-overview">
    <div class="stat-card" v-for="stat in stats" :key="stat.label">
      <div class="stat-icon">
        <span v-html="stat.icon"></span>
      </div>
      <div class="stat-content">
        <p class="stat-label">{{ stat.label }}</p>
        <p class="stat-value">{{ stat.value }}</p>
        <p v-if="stat.trend" class="stat-trend" :class="stat.trendClass">
          {{ stat.trend }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  totalInterviews: number;
  averageScore: number;
  highestScore: number;
}

const props = defineProps<Props>()

const stats = computed(() => [
  {
    label: '总面试次数',
    value: props.totalInterviews,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
      <line x1="16" y1="2" x2="16" y2="6"></line>
      <line x1="8" y1="2" x2="8" y2="6"></line>
      <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>`,
    trend: '+12%',
    trendClass: 'trend-up'
  },
  {
    label: '平均分数',
    value: props.averageScore,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>`,
    trend: '+5%',
    trendClass: 'trend-up'
  },
  {
    label: '最高分数',
    value: props.highestScore,
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M18 20V10"></path>
      <path d="M12 20V4"></path>
      <path d="M6 20v-6"></path>
    </svg>`,
    trend: '+8%',
    trendClass: 'trend-up'
  },
  {
    label: '通过率',
    value: '85%',
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>`,
    trend: '+3%',
    trendClass: 'trend-up'
  }
])
</script>

<style scoped>
.stats-overview {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
}

.stat-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  border-color: #000000;
}

.stat-icon {
  width: 48px;
  height: 48px;
  background: #f9fafb;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000000;
  flex-shrink: 0;
}

.stat-content {
  flex: 1;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 8px 0;
  font-weight: 500;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 4px 0;
  line-height: 1;
}

.stat-trend {
  font-size: 14px;
  font-weight: 600;
  margin: 0;
}

.stat-trend.trend-up {
  color: #000000;
}

.stat-trend.trend-down {
  color: #666666;
}
</style>
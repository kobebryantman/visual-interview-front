<template>
  <div class="info-card">
    <div class="card-header">
      <div class="header-left">
        <div class="icon-wrapper">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
        </div>
        <div class="header-text">
          <h3 class="card-title">学习趋势</h3>
          <p class="card-subtitle">最近7天活动</p>
        </div>
      </div>
    </div>

    <div class="card-content">
      <div class="trend-chart">
        <div class="trend-bars">
          <div v-for="trend in trends" :key="trend.day" class="trend-item">
            <div class="trend-bar" :style="{ height: `${trend.value}%` }"></div>
            <span class="trend-label">{{ trend.day }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TrendData } from '@/types/personal';

interface Props {
  trends: TrendData[];
}

defineProps<Props>();
</script>

<style scoped>
.info-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  padding: 32px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
  transition: transform 0.3s ease;
}

.info-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 28px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.icon-wrapper {
  width: 52px;
  height: 52px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-wrapper svg {
  width: 26px;
  height: 26px;
  color: #000000;
}

.header-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card-title {
  font-size: 20px;
  font-weight: 600;
  color: #000000;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.card-subtitle {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.card-content {
  min-height: 200px;
}

.trend-chart {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.trend-bars {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 180px;
  padding: 0 8px;
}

.trend-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.trend-bar {
  width: 32px;
  background: linear-gradient(180deg, #000000 0%, #333333 100%);
  border-radius: 6px;
  transition: height 0.6s ease;
}

.trend-bar:hover {
  background: linear-gradient(180deg, #1a1a1a 0%, #000000 100%);
}

.trend-label {
  font-size: 12px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}
</style>

<template>
  <div class="info-card">
    <div class="card-header">
      <div class="header-left">
        <div class="icon-wrapper">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 20V10"></path>
            <path d="M18 20V4"></path>
            <path d="M6 20v-4"></path>
          </svg>
        </div>
        <div class="header-text">
          <h3 class="card-title">能力分析</h3>
          <p class="card-subtitle">各领域掌握程度</p>
        </div>
      </div>
    </div>

    <div class="card-content">
      <div class="ability-chart">
        <div v-for="ability in abilities" :key="ability.name" class="ability-item">
          <div class="ability-header">
            <span class="ability-label">{{ ability.name }}</span>
            <span class="ability-score">{{ ability.score }}分</span>
          </div>
          <div class="ability-bar">
            <div class="ability-fill" :style="{ width: `${ability.score}%` }"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Ability } from '@/types/personal';

interface Props {
  abilities: Ability[];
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

.ability-chart {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ability-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ability-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ability-label {
  font-size: 14px;
  font-weight: 500;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.ability-score {
  font-size: 14px;
  font-weight: 600;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.ability-bar {
  height: 8px;
  background: rgba(0, 0, 0, 0.06);
  border-radius: 4px;
  overflow: hidden;
}

.ability-fill {
  height: 100%;
  background: linear-gradient(90deg, #000000 0%, #333333 100%);
  border-radius: 4px;
  transition: width 0.6s ease;
}
</style>

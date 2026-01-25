<template>
  <div class="trend-chart-container">
    <div class="chart-header">
      <h3 class="chart-title">面试分数趋势</h3>
      <div class="chart-legend">
        <span class="legend-item">
          <span class="legend-dot"></span>
          分数
        </span>
      </div>
    </div>
    <div class="chart-content">
      <svg viewBox="0 0 400 150" class="chart-svg">
        <!-- 网格线 -->
        <g class="grid-lines">
          <line x1="40" y1="15" x2="400" y2="15" stroke="#f3f4f6" stroke-width="1" />
          <line x1="40" y1="45" x2="400" y2="45" stroke="#f3f4f6" stroke-width="1" />
          <line x1="40" y1="75" x2="400" y2="75" stroke="#f3f4f6" stroke-width="1" />
          <line x1="40" y1="105" x2="400" y2="105" stroke="#f3f4f6" stroke-width="1" />
          <line x1="40" y1="135" x2="400" y2="135" stroke="#e5e7eb" stroke-width="1" />
        </g>

        <!-- Y轴标签 -->
        <g class="y-axis-labels">
          <text x="35" y="19" text-anchor="end" font-size="10" fill="#9ca3af">100</text>
          <text x="35" y="49" text-anchor="end" font-size="10" fill="#9ca3af">80</text>
          <text x="35" y="79" text-anchor="end" font-size="10" fill="#9ca3af">60</text>
          <text x="35" y="109" text-anchor="end" font-size="10" fill="#9ca3af">40</text>
          <text x="35" y="139" text-anchor="end" font-size="10" fill="#9ca3af">20</text>
        </g>

        <!-- 折线 -->
        <polyline
          v-if="records.length > 1"
          fill="none"
          stroke="#000000"
          stroke-width="2"
          :points="linePoints"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="trend-line"
        />

        <!-- 数据点 -->
        <g v-if="records.length > 0" class="data-points">
          <circle
            v-for="(point, index) in linePointsArray"
            :key="index"
            :cx="point.x"
            :cy="point.y"
            r="4"
            fill="#000000"
            class="data-point"
          />
        </g>

        <!-- X轴标签 -->
        <g v-if="records.length > 0" class="x-axis-labels">
          <text
            v-for="(record, index) in records"
            :key="index"
            :x="getXPosition(index)"
            y="150"
            text-anchor="middle"
            font-size="10"
            fill="#6b7280"
          >
            {{ formatDate(record.date) }}
          </text>
        </g>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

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
  records: InterviewRecord[];
}

const props = defineProps<Props>()

const linePointsArray = computed(() => {
  if (props.records.length === 0) return [];

  const maxScore = Math.max(...props.records.map((r) => r.totalScore), 100);
  const minScore = Math.min(...props.records.map((r) => r.totalScore), 0);
  const stepX = (360) / (Math.max(props.records.length - 1, 1));

  return props.records.map((r, i) => {
    const y = 135 - ((r.totalScore - minScore) / (maxScore - minScore || 1)) * 120;
    return { x: 40 + i * stepX, y };
  });
});

const linePoints = computed(() => {
  return linePointsArray.value.map((p) => `${p.x},${p.y}`).join(' ');
});

const getXPosition = (index: number) => {
  if (props.records.length <= 1) return 220;
  const stepX = 360 / (props.records.length - 1);
  return 40 + index * stepX;
};

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr);
  return `${date.getMonth() + 1}/${date.getDate()}`;
};
</script>

<style scoped>
.trend-chart-container {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  height: 100%;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.chart-title {
  font-size: 16px;
  font-weight: 600;
  color: #000000;
  margin: 0;
}

.chart-legend {
  display: flex;
  gap: 16px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #6b7280;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #000000;
}

.chart-content {
  width: 100%;
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-svg {
  width: 100%;
  height: 100%;
}

.trend-line {
  animation: drawLine 1s ease-out forwards;
}

@keyframes drawLine {
  from {
    stroke-dasharray: 0 1000;
  }
  to {
    stroke-dasharray: 1000 0;
  }
}

.data-point {
  transition: r 0.2s ease;
  cursor: pointer;
}

.data-point:hover {
  r: 6;
}
</style>
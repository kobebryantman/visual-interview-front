<template>
  <section class="mb-10">
    <h2 class="text-lg font-semibold text-gray-800 mb-4">面试分数趋势</h2>
    <div class="chart-card p-6">
      <svg viewBox="0 0 400 150" class="w-full h-40">
        <!-- 网格 -->
        <line x1="30" y1="15" x2="400" y2="15" stroke="#f3f4f6" />
        <line x1="30" y1="45" x2="400" y2="45" stroke="#f3f4f6" />
        <line x1="30" y1="75" x2="400" y2="75" stroke="#f3f4f6" />
        <line x1="30" y1="105" x2="400" y2="105" stroke="#f3f4f6" />
        <line x1="30" y1="135" x2="400" y2="135" stroke="#f3f4f6" />
        <!-- 折线 -->
        <polyline
          fill="none"
          stroke="#4f46e5"
          stroke-width="2"
          :points="linePoints"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <!-- 数据点 -->
        <circle
          v-for="(point, index) in linePointsArray"
          :key="index"
          :cx="point.x"
          :cy="point.y"
          r="3"
          fill="#4f46e5"
        />
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from "vue";

// 定义领域分数类型
interface FieldScores {
  [key: string]: number;
}

// 定义面试记录类型
interface InterviewRecord {
  date: string;
  position: string;
  totalScore: number;
  fieldScores: FieldScores;
}

// 定义组件的props类型
interface ScoreLineChartProps {
  records: InterviewRecord[];
}

// 接收props
const props = defineProps<ScoreLineChartProps>();

// 计算折线图的点坐标
const linePointsArray = computed(() => {
  if (props.records.length === 0) return [];

  const maxScore = Math.max(...props.records.map((r) => r.totalScore));
  const minScore = Math.min(...props.records.map((r) => r.totalScore));
  const stepX = (400 - 30) / (props.records.length - 1);

  return props.records.map((r, i) => {
    const y = 135 - ((r.totalScore - minScore) / (maxScore - minScore)) * 120;
    return { x: 30 + i * stepX, y };
  });
});

// 生成polyline所需的点字符串
const linePoints = computed(() => {
  return linePointsArray.value.map((p) => `${p.x},${p.y}`).join(" ");
});
</script>

<style scoped>
.chart-card {
  background: white;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: box-shadow 0.3s ease;
}

.chart-card:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}
</style>

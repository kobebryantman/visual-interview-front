<template>
  <section class="mb-10">
    <h2 class="text-lg font-semibold text-gray-800 mb-4">各领域得分分布</h2>
    <div class="chart-card p-6">
      <div class="flex flex-col lg:flex-row items-center justify-around">
        <!-- 饼图 -->
        <div class="flex justify-center items-center mb-6 lg:mb-0">
          <svg viewBox="0 0 200 200" class="w-48 h-48">
            <template v-for="(item, index) in pieData" :key="index">
              <circle
                r="80"
                cx="100"
                cy="100"
                :stroke="item.color"
                stroke-width="40"
                fill="transparent"
                :stroke-dasharray="item.percent + ' 100'"
                :stroke-dashoffset="item.offset"
                stroke-linecap="round"
                transform="rotate(-90 100 100)"
              />
            </template>
            <!-- 中心圆 -->
            <circle r="40" cx="100" cy="100" fill="white" />
          </svg>
        </div>
        
        <!-- 图例 -->
        <div class="flex flex-col gap-4">
          <div 
            v-for="(item, index) in pieData" 
            :key="index"
            class="flex items-center gap-3"
          >
            <div 
              class="w-4 h-4 rounded-full" 
              :style="{ backgroundColor: item.color }"
            ></div>
            <span class="text-sm text-gray-700">{{ item.field }}</span>
            <span class="text-sm font-medium text-gray-800">{{ item.percent.toFixed(1) }}%</span>
          </div>
        </div>
      </div>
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

// 定义饼图数据类型
interface PieDataItem {
  field: string;
  percent: number;
  color: string;
  offset: number;
}

// 定义组件的props类型
interface FieldScorePieChartProps {
  records: InterviewRecord[];
}

// 接收props
const props = defineProps<FieldScorePieChartProps>();

// 计算饼图数据
const pieData = computed(() => {
  if (props.records.length === 0) return [];
  
  const latest = props.records[props.records.length - 1]!.fieldScores;
  const total = Object.values(latest).reduce((a, b) => a + b, 0);
  let offset = 0; // 起始位置
  
  // 定义不同领域的颜色
  const fieldColors: Record<string, string> = {
    '技术': '#4f46e5',
    '沟通': '#22c55e',
    '逻辑': '#f59e0b',
    '团队': '#ef4444',
    '学习': '#ec4899'
  };
  
  return Object.entries(latest).map(([field, score]) => {
    const percent = (score / total) * 100;
    const data = {
      field,
      percent,
      color: fieldColors[field] || '#6b7280', // 使用默认颜色如果没有匹配的领域
      offset
    };
    offset += percent;
    return data;
  });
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
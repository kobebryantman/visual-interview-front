<template>
  <section class="mb-10">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- 总面试次数 -->
      <div class="stats-card p-6">
        <div class="text-sm text-gray-500 mb-1">总面试次数</div>
        <div class="text-3xl font-bold text-indigo-600">{{ totalInterviews }}</div>
      </div>
      
      <!-- 平均分数 -->
      <div class="stats-card p-6">
        <div class="text-sm text-gray-500 mb-1">平均分数</div>
        <div class="text-3xl font-bold text-emerald-600">{{ averageScore }}</div>
      </div>
      
      <!-- 最高分 -->
      <div class="stats-card p-6">
        <div class="text-sm text-gray-500 mb-1">最高分</div>
        <div class="text-3xl font-bold text-amber-600">{{ highestScore }}</div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// 定义组件的props类型
interface InterviewStatsProps {
  totalInterviews: number;
  averageScore: number;
  highestScore: number;
}

// 接收props
const props = defineProps<InterviewStatsProps>();
</script>

<style scoped>
.stats-card {
  background: white;
  border-radius: 0.75rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.stats-card:hover {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transform: translateY(-2px);
}
</style>
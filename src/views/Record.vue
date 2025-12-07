<template>
  <div class="w-full min-h-screen bg-gray-50 text-gray-800 py-8 px-4 sm:px-6 lg:px-8">
    <!-- 主容器 -->
    <div class="max-w-7xl mx-auto">
      <!-- ===== 页面标题 ===== -->
      <header class="mb-8">
        <h1 class="text-3xl font-bold mb-2 text-gray-900">面试记录</h1>
        <p class="text-gray-600">查看你的历史面试记录及整体数据分析</p>
      </header>

      <!-- ===== 数据统计卡片 ===== -->
      <div class="mb-8">
        <InterviewStats 
          :total-interviews="totalInterviews"
          :average-score="averageScore"
          :highest-score="highestScore"
        />
      </div>

      <!-- ===== 面试记录表格 ===== -->
      <div class="mb-8">
        <InterviewTable 
          :records="records"
          @view-detail="handleViewDetail"
        />
      </div>

      <!-- ===== 图表区域 ===== -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- 折线图：面试分数趋势 -->
        <ScoreLineChart style="height: 100px;width: 100%;" :records="records"  />

        <!-- 饼状图：领域分数分布 -->
        <FieldScorePieChart style="height: 200px;width: 200px;" :records="records" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { 
  InterviewStats,
  InterviewTable,
  ScoreLineChart,
  FieldScorePieChart
} from "@/components/index";

// ===== 模拟面试记录 =====
const records = [
  { date: "2025-10-10", position: "前端开发", totalScore: 78, fieldScores: { 技术: 80, 沟通: 75 } },
  { date: "2025-10-12", position: "后端开发", totalScore: 82, fieldScores: { 技术: 85, 沟通: 78 } },
  { date: "2025-10-15", position: "算法岗", totalScore: 80, fieldScores: { 技术: 82, 沟通: 78 } },
  { date: "2025-10-17", position: "前端开发", totalScore: 84, fieldScores: { 技术: 88, 沟通: 80 } },
  { date: "2025-10-20", position: "后端开发", totalScore: 86, fieldScores: { 技术: 90, 沟通: 82 } },
];

// ===== 计算统计数据 =====
// 总面试次数
const totalInterviews = computed(() => records.length);

// 平均分数
const averageScore = computed(() => {
  if (records.length === 0) return 0;
  const sum = records.reduce((acc, record) => acc + record.totalScore, 0);
  return Math.round(sum / records.length);
});

// 最高分
const highestScore = computed(() => {
  if (records.length === 0) return 0;
  return Math.max(...records.map(record => record.totalScore));
});

// ===== 处理查看详情事件 =====
const handleViewDetail = (record: any) => {
  console.log("查看面试详情:", record);
  // 这里可以添加查看详情的逻辑，比如跳转到详情页
};
</script>

<style scoped>
/* 组件样式已在各自组件中定义 */
</style>

<template>
  <div class="w-full min-h-screen bg-gray-50 text-gray-800 p-10">

    <!-- ===== 页面标题 ===== -->
    <section class="mb-8">
      <h1 class="text-3xl font-semibold mb-2">面试记录</h1>
      <p class="text-gray-500">查看你的历史面试记录及整体数据分析</p>
    </section>

    <!-- ===== 数据统计卡片 ===== -->
    <section class="grid grid-cols-3 gap-6 mb-10">
      <div class="data-card text-center">
        <div class="text-gray-500 text-sm mb-1">总面试次数</div>
        <div class="text-3xl font-semibold mb-1">12</div>
      </div>
      <div class="data-card text-center">
        <div class="text-gray-500 text-sm mb-1">平均分数</div>
        <div class="text-3xl font-semibold mb-1">84</div>
      </div>
      <div class="data-card text-center">
        <div class="text-gray-500 text-sm mb-1">最高分</div>
        <div class="text-3xl font-semibold mb-1">92</div>
      </div>
    </section>

    <!-- ===== 面试记录表格 ===== -->
    <section class="mb-10">
      <div class="overflow-x-auto">
        <table class="min-w-full bg-white rounded-lg border border-gray-200 shadow-sm">
          <thead class="bg-gray-100 text-left">
            <tr>
              <th class="px-6 py-3 border-b border-gray-200">面试日期</th>
              <th class="px-6 py-3 border-b border-gray-200">职位</th>
              <th class="px-6 py-3 border-b border-gray-200">总分</th>
              <th class="px-6 py-3 border-b border-gray-200">领域分数</th>
              <th class="px-6 py-3 border-b border-gray-200">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in records" :key="index" class="hover:bg-gray-50 transition">
              <td class="px-6 py-3 border-b border-gray-200">{{ item.date }}</td>
              <td class="px-6 py-3 border-b border-gray-200">{{ item.position }}</td>
              <td class="px-6 py-3 border-b border-gray-200">{{ item.totalScore }}</td>
              <td class="px-6 py-3 border-b border-gray-200">
                <span v-for="(score, field) in item.fieldScores" :key="field" class="mr-2">
                  {{ field }}: {{ score }}
                </span>
              </td>
              <td class="px-6 py-3 border-b border-gray-200">
                <button class="btn-outline px-3 py-1 text-sm">查看详情</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- ===== 折线图：面试分数趋势 ===== -->
    <section class="mb-10">
      <h2 class="text-xl font-semibold mb-4">面试分数趋势</h2>
      <div class="chart-card p-6">
        <svg viewBox="0 0 400 150" class="w-full h-40">
          <!-- 网格 -->
          <line x1="0" y1="20" x2="400" y2="20" stroke="#eee" />
          <line x1="0" y1="40" x2="400" y2="40" stroke="#eee" />
          <line x1="0" y1="60" x2="400" y2="60" stroke="#eee" />
          <line x1="0" y1="80" x2="400" y2="80" stroke="#eee" />
          <line x1="0" y1="100" x2="400" y2="100" stroke="#eee" />
          <!-- 折线 -->
          <polyline 
            fill="none" 
            stroke="#555" 
            stroke-width="2"
            :points="linePoints"
          />
        </svg>
      </div>
    </section>

    <!-- ===== 饼状图：领域分数分布 ===== -->
    <section class="mb-10">
      <h2 class="text-xl font-semibold mb-4">各领域得分分布</h2>
      <div class="chart-card p-6 flex justify-center items-center" style="width: 50vh;height: 50vh;">
        <svg viewBox="0 0 200 200" class="w-48 h-48">
          <template v-for="(item, index) in pieData">
            <circle
              r="90"
              cx="100"
              cy="100"
              :stroke="item.color"
              stroke-width="180"
              fill="transparent"
              :stroke-dasharray="item.percent + ' 100'"
              :stroke-dashoffset="item.offset"
            />
          </template>
        </svg>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

// ===== 模拟面试记录 =====
const records = [
  { date: "2025-01-10", position: "前端开发", totalScore: 78, fieldScores: { 技术: 80, 沟通: 75 } },
  { date: "2025-01-12", position: "后端开发", totalScore: 82, fieldScores: { 技术: 85, 沟通: 78 } },
  { date: "2025-01-15", position: "算法岗", totalScore: 80, fieldScores: { 技术: 82, 沟通: 78 } },
  { date: "2025-01-17", position: "前端开发", totalScore: 84, fieldScores: { 技术: 88, 沟通: 80 } },
  { date: "2025-01-20", position: "后端开发", totalScore: 86, fieldScores: { 技术: 90, 沟通: 82 } },
];

// ===== 折线图点计算 =====
const linePoints = computed(() => {
  const maxScore = Math.max(...records.map(r => r.totalScore));
  const minScore = Math.min(...records.map(r => r.totalScore));
  const stepX = 400 / (records.length - 1);
  return records.map((r, i) => {
    const y = 120 - ((r.totalScore - minScore) / (maxScore - minScore)) * 100;
    return `${i * stepX},${y}`;
  }).join(" ");
});

// ===== 饼状图数据 =====
const pieData = computed(() => {
  const latest = records[records.length - 1]!.fieldScores;
  const total = Object.values(latest).reduce((a, b) => a + b, 0);
  let offset = 25; // 起始位置
  return Object.entries(latest).map(([field, score]) => {
    const percent = (score / total) * 100;
    const data = { field, percent, color: field === "技术" ? "#4f46e5" : "#22c55e", offset };
    offset -= percent;
    return data;
  });
});
</script>

<style scoped>
.data-card {
  padding: 1.5rem;
  background: white;
  border-radius: 1rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.chart-card {
  background: white;
  border-radius: 1rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.btn-outline {
  padding: 0.4rem 1rem;
  border-radius: 0.5rem;
  border: 1px solid #d1d5db;
  color: #374151;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-outline:hover {
  background-color: #f3f4f6;
}

.feature-card, .recommend-card {
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}
</style>

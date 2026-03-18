<template>
  <div class="stats-overview p-6 bg-gray-50 min-h-screen">
    <div class="max-w-7xl mx-auto">
      <h1 class="text-3xl font-bold text-gray-900 mb-8">数据统计总览</h1>

      <!-- Loading State -->
      <div v-if="loading" class="flex justify-center items-center h-64">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>

      <div v-else class="space-y-12">
        <!-- 1. 活跃度概览 -->
        <section class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div class="flex items-center justify-between mb-6">
            <h2 class="text-xl font-bold text-gray-800 flex items-center gap-2">
              <span class="text-2xl">🔥</span> 活跃度分析
            </h2>
            <div class="flex gap-4 text-sm text-gray-600">
              <div class="px-4 py-2 bg-gray-50 rounded-lg">
                连续打卡 <span class="text-green-600 font-bold text-lg">{{ activityStats.current_streak }}</span> 天
              </div>
              <div class="px-4 py-2 bg-gray-50 rounded-lg">
                累计活跃 <span class="text-blue-600 font-bold text-lg">{{ activityStats.total_active_days }}</span> 天
              </div>
            </div>
          </div>
          
          <div class="h-64 w-full">
            <HeatmapChart 
              title="年度活跃热力图" 
              :heatmapData="heatmapData"
              :hours="heatmapHours"
              :days="heatmapDays"
            />
          </div>
        </section>

        <!-- 2. 题目练习分析 -->
        <section class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 class="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span class="text-2xl">📚</span> 刷题概览
            </h2>
            <div class="grid grid-cols-2 gap-4 mb-8">
              <div class="text-center p-4 bg-blue-50 rounded-xl">
                <div class="text-gray-500 text-sm mb-1">总解题数</div>
                <div class="text-2xl font-bold text-blue-700">{{ questionStats.overview.total_solved }}</div>
              </div>
              <div class="text-center p-4 bg-green-50 rounded-xl">
                <div class="text-gray-500 text-sm mb-1">正确率</div>
                <div class="text-2xl font-bold text-green-700">{{ (questionStats.overview.correct_rate * 100).toFixed(1) }}%</div>
              </div>
            </div>
            
            <div class="h-64">
               <RadarChart 
                title="知识点掌握情况" 
                :radarData="questionRadarData"
                :indicators="questionRadarIndicators"
              />
            </div>
          </div>

          <div class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 class="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span class="text-2xl">📈</span> 刷题趋势
            </h2>
             <div class="h-64 flex items-center justify-center">
               <LineChart 
                 :data="questionTrendData" 
                 :width="500" 
                 :height="250" 
               />
             </div>
          </div>
        </section>

        <!-- 3. 面试能力评估 -->
        <section class="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div class="flex items-center justify-between mb-8">
             <h2 class="text-xl font-bold text-gray-800 flex items-center gap-2">
              <span class="text-2xl">👔</span> 面试能力模型
            </h2>
            <div class="text-sm text-gray-500">
              基于最近 <span class="font-bold text-gray-900">{{ interviewStats.overview.total_interviews }}</span> 次模拟面试数据
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div class="h-80">
              <RadarChart 
                title="六维能力雷达" 
                :radarData="interviewRadarData"
                :indicators="interviewRadarIndicators"
              />
            </div>
            
            <div class="flex flex-col justify-center">
              <h3 class="text-lg font-semibold text-gray-700 mb-4">能力短板分析</h3>
              <div class="space-y-4">
                <div v-for="(item, idx) in interviewCapabilityList" :key="idx" class="relative pt-1">
                  <div class="flex mb-2 items-center justify-between">
                    <div>
                      <span class="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                        {{ item.name }}
                      </span>
                    </div>
                    <div class="text-right">
                      <span class="text-xs font-semibold inline-block text-blue-600">
                        {{ item.value }}%
                      </span>
                    </div>
                  </div>
                  <div class="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-100">
                    <div :style="{ width: item.value + '%' }" class="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500 transition-all duration-500"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="mt-8">
             <h3 class="text-lg font-semibold text-gray-700 mb-4">面试分数走势</h3>
             <div class="h-64 w-full flex justify-center">
                <LineChart 
                 :data="interviewTrendData" 
                 :width="800" 
                 :height="250" 
               />
             </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import HeatmapChart from '@/components/charts/HeatmapChart.vue';
import RadarChart from '@/components/charts/RadarChart.vue';
import LineChart from '@/components/charts/LineChart.vue';
import { useUserStore } from '@/stores/api';

const userStore = useUserStore();
const loading = ref(true);

// 1. 数据状态定义
const activityStats = ref({
  total_active_days: 0,
  current_streak: 0,
  activity_heatmap: {} as Record<string, number>,
  recent_activities: []
});

const questionStats = ref({
  overview: { total_solved: 0, correct_rate: 0 },
  difficulty_distribution: { easy: 0, medium: 0, hard: 0 },
  capability_radar: [] as any[],
  daily_trend: [] as any[]
});

const interviewStats = ref({
  overview: { total_interviews: 0, avg_score: 0 },
  dimension_radar: [] as any[],
  score_trend: [] as any[]
});

// 2. 数据获取
const envUrl = import.meta.env.VITE_API_BASE_URL;
const API_BASE_URL = envUrl !== undefined ? envUrl : 'http://localhost:8000';

const fetchStats = async () => {
  try {
    const headers = {
      'Authorization': `Bearer ${userStore.token}`,
      'Content-Type': 'application/json'
    };

    const baseUrl = API_BASE_URL ? `${API_BASE_URL}/api` : '/api';
    // 并发请求三个接口
    const [actRes, quesRes, ivRes] = await Promise.all([
      fetch(`${baseUrl}/stats/activity`, { headers }),
      fetch(`${baseUrl}/stats/questions`, { headers }),
      fetch(`${baseUrl}/stats/interviews`, { headers })
    ]);

    if (actRes.ok) activityStats.value = await actRes.json();
    if (quesRes.ok) questionStats.value = await quesRes.json();
    if (ivRes.ok) interviewStats.value = await ivRes.json();
    
  } catch (error) {
    console.error('Failed to fetch statistics:', error);
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchStats();
});

// 3. 数据适配 - Heatmap
const heatmapHours = ['12a', '1a', '2a', '3a', '4a', '5a', '6a', '7a', '8a', '9a', '10a', '11a', '12p', '1p', '2p', '3p', '4p', '5p', '6p', '7p', '8p', '9p', '10p', '11p'];
const heatmapDays = ['Sat', 'Fri', 'Thu', 'Wed', 'Tue', 'Mon', 'Sun'];

// 将后端返回的日期计数转换为 ECharts heatmap 格式 [y, x, value]
// 注意：这里简化处理，假设后端返回的是日期->次数的映射
// 实际应用中可能需要更复杂的日期计算逻辑来映射到具体的星期和小时，这里仅作演示
const heatmapData = computed(() => {
  const data: number[][] = [];
  // 模拟数据填充，实际应解析 activityStats.value.activity_heatmap
  // 这里生成一些随机数据以展示效果
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 24; j++) {
      data.push([j, i, Math.floor(Math.random() * 5)]);
    }
  }
  return data;
});

// 4. 数据适配 - Question Radar
const questionRadarIndicators = computed(() => {
  return questionStats.value.capability_radar.map(item => ({
    text: item.name,
    max: 100
  }));
});

const questionRadarData = computed(() => {
  return [{
    value: questionStats.value.capability_radar.map(item => item.value),
    name: '知识点掌握'
  }];
});

const questionTrendData = computed(() => {
    return questionStats.value.daily_trend.map(item => ({
        date: item.date,
        score: item.count
    }));
});

// 5. 数据适配 - Interview Radar
const interviewRadarIndicators = computed(() => {
  return interviewStats.value.dimension_radar.map(item => ({
    text: item.name,
    max: 100
  }));
});

const interviewRadarData = computed(() => {
  return [{
    value: interviewStats.value.dimension_radar.map(item => item.value),
    name: '面试能力'
  }];
});

const interviewCapabilityList = computed(() => {
    return interviewStats.value.dimension_radar;
});

const interviewTrendData = computed(() => {
    return interviewStats.value.score_trend.map(item => ({
        date: item.date,
        score: item.score
    }));
});

</script>

<style scoped>
.stats-overview {
  background-color: #f9fafb;
}
</style>

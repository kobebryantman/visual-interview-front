<template>
  <div class="page-wrapper">
    <div class="personal-info-page">
      <div class="page-bg"></div>
      
      <div class="page-content">
        <div class="page-header">
          <div class="header-decoration">
            <div class="decoration-circle circle-1"></div>
            <div class="decoration-circle circle-2"></div>
            <div class="decoration-circle circle-3"></div>
          </div>
          <h1 class="page-title">个人中心</h1>
          <p class="page-subtitle">查看你的整体数据分析和学习成果</p>
        </div>

        <div v-if="loading" class="loading-container">
          <div class="loading-skeleton">
            <div class="skeleton-card" v-for="i in 4" :key="i"></div>
          </div>
          <div class="info-grid loading-grid">
            <div class="skeleton-chart"></div>
            <div class="skeleton-chart"></div>
            <div class="skeleton-achievements"></div>
            <div class="skeleton-activities"></div>
          </div>
        </div>
        
        <div v-else-if="data" class="content-container">
          <StatsOverview :stats="data.stats" />
          <div class="info-grid">
            <AbilityChart :abilities="data.abilities" />
            <TrendChart :trends="data.trends" />
            <Achievements :achievements="data.achievements" />
            <ActivityList :activities="data.activities" />
          </div>
        </div>
        
        <div v-else class="empty-state-container">
          <div class="empty-stats">
            <div class="empty-card" v-for="i in 4" :key="i">
              <div class="empty-icon">📊</div>
              <div class="empty-text">暂无数据</div>
            </div>
          </div>
          <div class="info-grid empty-grid">
            <div class="empty-chart">
              <div class="empty-icon large">🎯</div>
              <h3>能力分析</h3>
              <p>暂无能力数据</p>
            </div>
            <div class="empty-chart">
              <div class="empty-icon large">📈</div>
              <h3>学习趋势</h3>
              <p>暂无学习数据</p>
            </div>
            <div class="empty-chart">
              <div class="empty-icon large">🏆</div>
              <h3>成就徽章</h3>
              <p>暂无成就数据</p>
            </div>
            <div class="empty-chart">
              <div class="empty-icon large">📋</div>
              <h3>活动记录</h3>
              <p>暂无活动数据</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { api } from '@/utils/user';
import type { PersonalStatsResponse } from '@/types/personal';
import StatsOverview from '@/components/personal/StatsOverview.vue';
import AbilityChart from '@/components/personal/AbilityChart.vue';
import TrendChart from '@/components/personal/TrendChart.vue';
import Achievements from '@/components/personal/Achievements.vue';
import ActivityList from '@/components/personal/ActivityList.vue';

const mockData: PersonalStatsResponse = {
  stats: {
    totalInterviews: 12,
    averageScore: 85,
    studyHours: 48,
    totalQuestions: 156
  },
  abilities: [
    { name: '算法能力', score: 85, category: 'algorithm' },
    { name: '系统设计', score: 72, category: 'system_design' },
    { name: '数据库', score: 90, category: 'database' },
    { name: '计算机网络', score: 78, category: 'network' },
    { name: '操作系统', score: 65, category: 'os' }
  ],
  trends: [
    { day: '周一', value: 40, date: '2024-01-20' },
    { day: '周二', value: 65, date: '2024-01-21' },
    { day: '周三', value: 50, date: '2024-01-22' },
    { day: '周四', value: 80, date: '2024-01-23' },
    { day: '周五', value: 70, date: '2024-01-24' },
    { day: '周六', value: 90, date: '2024-01-25' },
    { day: '周日', value: 55, date: '2024-01-26' }
  ],
  achievements: [
    { id: 1, title: '初次面试', description: '完成第一次模拟面试', unlocked: true, unlockedAt: '2024-01-15T10:30:00Z' },
    { id: 2, title: '算法达人', description: '完成50道算法题', unlocked: true, unlockedAt: '2024-01-18T14:20:00Z' },
    { id: 3, title: '高分选手', description: '面试得分超过90分', unlocked: true, unlockedAt: '2024-01-20T09:15:00Z' },
    { id: 4, title: '坚持不懈', description: '连续学习7天', unlocked: false },
    { id: 5, title: '全能选手', description: '完成所有类型面试', unlocked: false },
    { id: 6, title: '面试专家', description: '完成20次面试', unlocked: false }
  ],
  activities: [
    { id: 1, type: 'interview', title: '完成模拟面试', description: '前端开发 - 得分88分', time: '2小时前', timestamp: '2024-01-26T12:30:00Z' },
    { id: 2, type: 'practice', title: '练习算法题', description: '动态规划 - 3道题目', time: '5小时前', timestamp: '2024-01-26T09:30:00Z' },
    { id: 3, type: 'interview', title: '完成沉浸面试', description: '全栈开发 - 得分92分', time: '昨天', timestamp: '2024-01-25T16:45:00Z' },
    { id: 4, type: 'review', title: '复习知识点', description: '计算机网络 - 2小时', time: '2天前', timestamp: '2024-01-24T10:00:00Z' }
  ]
};

const data = ref<PersonalStatsResponse | null>(mockData);
const loading = ref(false);
const error = ref<string | null>(null);

const fetchData = async () => {
  loading.value = true;
  error.value = null;
  try {
    const response = await api.get('/users/personal/stats');
    data.value = response.data;
  } catch (err) {
    console.error('Failed to fetch personal stats:', err);
    error.value = '获取数据失败，请稍后重试';
    data.value = mockData;
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  fetchData();
});
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.personal-info-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #fafbfc 0%, #f0f2f5 100%);
  position: relative;
  overflow: hidden;
}

.page-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 20% 20%, rgba(0, 0, 0, 0.04) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(0, 0, 0, 0.03) 0%, transparent 50%);
  pointer-events: none;
}

.page-content {
  position: relative;
  z-index: 10;
  max-width: 1800px;
  margin: 0 auto;
  padding: 48px 32px;
}

.page-header {
  text-align: center;
  margin-bottom: 56px;
  position: relative;
}

.header-decoration {
  position: absolute;
  top: -30px;
  left: 50%;
  transform: translateX(-50%);
  width: 280px;
  height: 280px;
  pointer-events: none;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.03);
  animation: float 8s ease-in-out infinite;
}

.circle-1 {
  width: 160px;
  height: 160px;
  top: 0;
  left: 30px;
  animation-delay: 0s;
}

.circle-2 {
  width: 100px;
  height: 100px;
  top: 80px;
  right: 40px;
  animation-delay: 2s;
}

.circle-3 {
  width: 60px;
  height: 60px;
  top: 140px;
  left: 100px;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

.page-title {
  font-size: 36px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 12px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.page-subtitle {
  font-size: 15px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.loading-skeleton {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.skeleton-card {
  height: 104px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 16px;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
}

.loading-grid {
  margin-top: 32px;
}

.skeleton-chart {
  height: 320px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 16px;
  animation: pulse 1.5s ease-in-out infinite;
}

.skeleton-achievements,
.skeleton-activities {
  min-height: 320px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 16px;
  animation: pulse 1.5s ease-in-out infinite;
}

.empty-state-container {
  margin-top: 32px;
}

.empty-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.empty-card {
  height: 104px;
  background: rgba(0, 0, 0, 0.02);
  border: 2px dashed rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.empty-card:hover {
  background: rgba(0, 0, 0, 0.03);
  border-color: rgba(0, 0, 0, 0.1);
}

.empty-icon {
  font-size: 24px;
  margin-bottom: 8px;
  opacity: 0.5;
}

.empty-icon.large {
  font-size: 48px;
  margin-bottom: 16px;
}

.empty-text {
  font-size: 14px;
  color: #6b7280;
  text-align: center;
}

.empty-grid {
  margin-top: 32px;
}

.empty-chart {
  min-height: 320px;
  background: rgba(0, 0, 0, 0.02);
  border: 2px dashed rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 32px;
  text-align: center;
  transition: all 0.3s ease;
}

.empty-chart:hover {
  background: rgba(0, 0, 0, 0.03);
  border-color: rgba(0, 0, 0, 0.1);
}

.empty-chart h3 {
  font-size: 18px;
  font-weight: 600;
  color: #374151;
  margin: 12px 0 8px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.empty-chart p {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

@media (max-width: 768px) {
  .page-content {
    padding: 32px 16px;
  }

  .loading-skeleton {
    grid-template-columns: repeat(2, 1fr);
  }

  .empty-stats {
    grid-template-columns: repeat(2, 1fr);
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .skeleton-chart,
  .skeleton-achievements,
  .skeleton-activities {
    height: 280px;
  }

  .empty-chart {
    min-height: 280px;
    padding: 24px;
  }

  .empty-icon.large {
    font-size: 40px;
  }

  .empty-chart h3 {
    font-size: 16px;
  }
}
</style>

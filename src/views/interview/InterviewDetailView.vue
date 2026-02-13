<template>
  <div class="page-wrapper">
  <div class="interview-detail-view">
    <div class="detail-header">
      <h1>面试详情</h1>
      <button class="back-btn" @click="goBack">返回</button>
    </div>
    
    <div class="detail-content" v-if="interviewDetail">
      <div class="detail-card">
        <div class="detail-row">
          <div class="detail-label">候选人姓名</div>
          <div class="detail-value">{{ interviewDetail.candidateName }}</div>
        </div>
        <div class="detail-row">
          <div class="detail-label">应聘职位</div>
          <div class="detail-value">{{ interviewDetail.position }}</div>
        </div>
        <div class="detail-row">
          <div class="detail-label">面试日期</div>
          <div class="detail-value">{{ interviewDetail.date }}</div>
        </div>
        <div class="detail-row">
          <div class="detail-label">面试得分</div>
          <div class="detail-value score">{{ interviewDetail.totalScore }}分</div>
        </div>
        <div class="detail-row">
          <div class="detail-label">评价等级</div>
          <div class="detail-value">{{ interviewDetail.evaluationLevel }}</div>
        </div>
        <div class="detail-row">
          <div class="detail-label">面试官</div>
          <div class="detail-value">{{ interviewDetail.interviewer }}</div>
        </div>
      </div>
      
      <div class="detail-card">
        <h2>能力评分</h2>
        <div class="skill-scores">
          <div class="skill-item" v-for="(score, skill) in interviewDetail.fieldScores" :key="skill">
            <div class="skill-name">{{ skill }}</div>
            <div class="skill-bar-container">
              <div class="skill-bar" :style="{ width: score + '%' }"></div>
            </div>
            <div class="skill-score">{{ score }}</div>
          </div>
        </div>
      </div>
      
      <div class="detail-card">
        <h2>空气质量指数参考</h2>
        <div class="chart-container">
          <AQIRadarChart title="AQI - 空气质量指数雷达图" />
        </div>
      </div>
      
      <div class="detail-card">
        <h2>能力评分雷达图</h2>
        <div class="chart-container">
          <RadarChart 
            title="能力评分雷达图" 
            subtext="基于面试评价" 
          />
        </div>
      </div>
      
      <div class="detail-card">
        <h2>活动热力图</h2>
        <div class="chart-container">
          <HeatmapChart title="一周活动热力图" />
        </div>
      </div>
      
      <div class="detail-card">
        <h2>活动3D柱状图</h2>
        <div class="chart-container">
          <Bar3DChart title="一周活动3D柱状图" />
        </div>
      </div>
      
      <div class="detail-card">
        <h2>面试评价</h2>
        <div class="evaluation-content">{{ interviewDetail.evaluationComments }}</div>
      </div>
      
      <div class="detail-card">
        <h2>面试问题</h2>
        <div class="questions-list">
          <div class="question-item" v-for="(question, index) in interviewDetail.questions" :key="index">
            <div class="question-number">问题 {{ index + 1 }}</div>
            <div class="question-content">{{ question }}</div>
          </div>
        </div>
      </div>
    </div>
    
    <div class="loading" v-else>
      加载中...
    </div>
  </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { AQIRadarChart, RadarChart, HeatmapChart, Bar3DChart } from '@/components/index'

// 定义面试详情接口
interface InterviewDetail {
  id: string;
  candidateName: string;
  position: string;
  date: string;
  totalScore: number;
  evaluationLevel: string;
  interviewer: string;
  fieldScores: {
    [key: string]: number;
  };
  evaluationComments: string;
  questions: string[];
}

const router = useRouter()
const route = useRoute()
const interviewDetail = ref<InterviewDetail | null>(null)

// 模拟数据 - 实际项目中应该从API获取
const mockInterviewData: InterviewDetail = {
  id: route.params.id as string,
  candidateName: '张三',
  position: '前端开发工程师',
  date: '2024-01-20',
  totalScore: 85,
  evaluationLevel: '优秀',
  interviewer: '李四',
  fieldScores: {
    '技术能力': 90,
    '沟通能力': 80,
    '解决问题能力': 85,
    '团队协作': 90,
    '学习能力': 85
  },
  evaluationComments: '候选人技术能力强，沟通顺畅，能够快速解决问题，团队协作能力良好，是一个非常有潜力的前端开发工程师。',
  questions: [
    '请介绍一下你最熟悉的前端框架及其特点',
    '如何优化前端性能？',
    '请解释一下闭包的概念及其应用场景',
    '如何处理跨域问题？',
    '请描述一下你的项目经验，重点介绍你在项目中遇到的挑战及解决方案'
  ]
};

const getInterviewDetail = () => {
  // 实际项目中应该通过API获取数据
  // 这里使用模拟数据
  setTimeout(() => {
    interviewDetail.value = mockInterviewData;
  }, 500);
};

const goBack = () => {
  router.push('/Record');
};

// 转换数据格式，适配RadarChart组件
const radarData = computed(() => {
  if (!interviewDetail.value) return [];
  
  return Object.entries(interviewDetail.value.fieldScores).map(([name, value]) => ({
    name,
    value
  }));
});

onMounted(() => {
  getInterviewDetail();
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
.interview-detail-view {
  padding: 20px;
  max-width: 1800px;
  margin: 0 auto;
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.detail-header h1 {
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.back-btn {
  padding: 8px 16px;
  background-color: #f0f0f0;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  color: #333;
}

.back-btn:hover {
  background-color: #e0e0e0;
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.detail-card {
  background-color: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.detail-card h2 {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
  padding-bottom: 8px;
}

.detail-row {
  display: flex;
  margin-bottom: 16px;
  align-items: center;
}

.detail-label {
  width: 120px;
  font-weight: bold;
  color: #666;
}

.detail-value {
  flex: 1;
  color: #333;
}

.detail-value.score {
  font-size: 18px;
  font-weight: bold;
  color: #409eff;
}

.skill-scores {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.skill-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.skill-name {
  width: 100px;
  color: #666;
}

.skill-bar-container {
  flex: 1;
  height: 8px;
  background-color: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.skill-bar {
  height: 100%;
  background-color: #409eff;
  border-radius: 4px;
  transition: width 0.3s ease;
}

.skill-score {
  width: 40px;
  text-align: right;
  color: #333;
  font-weight: bold;
}

.chart-container {
  width: 100%;
  height: 400px;
  margin-top: 10px;
}

.evaluation-content {
  color: #333;
  line-height: 1.6;
  white-space: pre-wrap;
}

.questions-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.question-item {
  border-left: 3px solid #409eff;
  padding-left: 16px;
}

.question-number {
  font-weight: bold;
  color: #409eff;
  margin-bottom: 4px;
}

.question-content {
  color: #333;
  line-height: 1.4;
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 400px;
  font-size: 16px;
  color: #666;
}

@media (max-width: 768px) {
  .interview-detail-view {
    padding: 16px;
  }
  
  .detail-header h1 {
    font-size: 20px;
  }
  
  .detail-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .detail-label {
    width: 100%;
  }
  
  .skill-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  
  .skill-name {
    width: 100%;
  }
}
</style>
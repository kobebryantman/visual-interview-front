<template>
  <div class="page-wrapper">
    <div class="questions-page">
      <div class="page-header">
        <h2 class="page-title">题库</h2>
        <p class="page-subtitle">浏览和练习各种类型的面试题目</p>
      </div>
      
      <div class="video-scroll-container">
        <div v-if="loading" class="loading-container">
          <div class="loading-skeleton" v-for="i in 6" :key="i"></div>
        </div>
        <VideoScrollVue v-else-if="data.length > 0" :list="data" @click="handleClick" />
        <div v-else class="empty-state">
          <div class="empty-icon">📚</div>
          <h3>暂无题目</h3>
          <p>当前页面没有可用的题目数据</p>
          <button class="retry-button" @click="onPageChange(range)">刷新数据</button>
        </div>
      </div>
      <div class="pagination-container">
        <QuestionPagination :total="total" @page-change="onPageChange" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import QuestionPagination, { type PageRange } from "@/components/ShowQuestionsTitle.vue";
import { VideoScrollVue } from "@/components/index";
import type { VideoItem } from "@/components/VideoCard1/VideoCard.vue";
import { api } from "@/utils/user";
const total = ref<number>(9);
const range = ref<PageRange>({ start: 1, end: 20 });
const data = ref<VideoItem[]>([]);
const loading = ref<boolean>(false);

const handleClick = (item: VideoItem) => {
  console.log(item);
};

const getQuestion = async (newRange: PageRange) => {
  loading.value = true;
  try {
    const response = await api.get("/questions/", {
      params: {
        start: 1,
        end: 9,
      },
    });
    if (response.status === 200) {
      console.log(response.data);
      data.value = response.data;
    } else {
      console.log(response.status);
      data.value = [];
    }
  } catch (error) {
    console.error('Failed to fetch questions:', error);
    data.value = [];
  } finally {
    loading.value = false;
  }
};

async function onPageChange(newRange: PageRange) {
  range.value = newRange;
  console.log("[父组件] 需要拉取区间：", newRange);
  // TODO: 这里调用后端接口 /questions/range?start=xxx&end=xxx
  await getQuestion(newRange);
}
</script>
<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
  background: linear-gradient(180deg, #fafbfc 0%, #f0f2f5 100%);
}

.questions-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 32px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-title {
  font-size: 32px;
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

.video-scroll-container {
  flex: 1;
  overflow: auto;
  margin-bottom: 32px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px 0;
}

.loading-skeleton {
  height: 120px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 12px;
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

.empty-state {
  min-height: 400px;
  background: rgba(0, 0, 0, 0.02);
  border: 2px dashed rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  text-align: center;
  transition: all 0.3s ease;
}

.empty-state:hover {
  background: rgba(0, 0, 0, 0.03);
  border-color: rgba(0, 0, 0, 0.1);
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 24px;
  opacity: 0.5;
}

.empty-state h3 {
  font-size: 20px;
  font-weight: 600;
  color: #374151;
  margin: 0 0 12px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.empty-state p {
  font-size: 15px;
  color: #6b7280;
  margin: 0 0 24px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.retry-button {
  padding: 12px 24px;
  background: rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.retry-button:hover {
  background: rgba(0, 0, 0, 0.12);
  border-color: rgba(0, 0, 0, 0.2);
}

.pagination-container {
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(255, 255, 255, 0.8);
  border-top: 1px solid rgba(0, 0, 0, 0.04);
  padding-top: 16px;
}

@media (max-width: 768px) {
  .questions-page {
    padding: 32px 16px;
  }

  .page-title {
    font-size: 28px;
  }

  .empty-state {
    min-height: 300px;
    padding: 32px;
  }

  .empty-icon {
    font-size: 48px;
  }

  .empty-state h3 {
    font-size: 18px;
  }
}
</style>

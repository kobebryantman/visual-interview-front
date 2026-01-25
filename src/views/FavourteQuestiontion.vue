<template>
  <div class="page-wrapper">
    <div class="favorites-page">
      <div class="page-header">
        <h2 class="page-title">收藏题库</h2>
        <p class="page-subtitle">查看你收藏的面试题目</p>
      </div>
      
      <div class="video-scroll-container">
        <div v-if="loading" class="loading-container">
          <div class="loading-skeleton" v-for="i in 6" :key="i"></div>
        </div>
        <VideoScrollVue4 v-else-if="list.length > 0" :list="list" @click="handleClick" />
        <div v-else class="empty-state">
          <div class="empty-icon">❤️</div>
          <h3>暂无收藏</h3>
          <p>你还没有收藏任何题目</p>
          <button class="browse-button" @click="navigateToQuestions">浏览题库</button>
        </div>
      </div>
      <div class="pagination-container">
        <QuestionPagination :total="total" @page-change="onPageChange" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed,onMounted } from "vue";
import QuestionPagination, { type PageRange } from "@/components/ShowQuestionsTitle.vue";
import { VideoScrollVue4 } from "@/components/index";
import type { VideoItem } from "@/components/VideoCard4/VideoCard4.vue";
import { api } from "@/utils/user";
const total = ref<number>(3);
const range = ref<PageRange>({ start: 1, end: 20 });
const data = ref<VideoItem[]> ([]);
const loading = ref<boolean>(false);

const navigateToQuestions = () => {
  // 导航到题库页面
  window.location.href = '/learning/questions';
};

const list = computed(() => {
  const start = range.value.start-1;
  const end = start + 20;
  return data.value.slice(start, end);
});

const getQuestion = async () =>{
  loading.value = true;
  try {
    const response = await api.get('/favorited/',{
      headers: {
        'Authorization': 'Bearer ' + localStorage.getItem('token')
      }
    })
    if(response.status === 200){
      console.log(response.data)
      data.value = response.data
    }else
    {
      console.log(response.status)
      data.value = []
    }
  } catch (error) {
    console.error('Failed to fetch favorited questions:', error);
    data.value = []
  } finally {
    loading.value = false;
  }
}
// 初始化时获取一次数据
onMounted(async () => {
  await getQuestion();
});
const handleClick  = (item: VideoItem) => {
  console.log(item)
}
// 翻页事件
const onPageChange = async (newRange: PageRange) => {
  range.value = newRange;
  console.log("[父组件] 需要拉取区间：", newRange);
  await getQuestion();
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

.favorites-page {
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

.browse-button {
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

.browse-button:hover {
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

/* 浮动网格 */
.float-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.float-card {
  width: 180px;
  background: #fff;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
.cover {
  width: 100%;
  height: 101px;
  object-fit: cover;
}
.title {
  padding: 6px 8px;
  font-size: 13px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 768px) {
  .favorites-page {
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

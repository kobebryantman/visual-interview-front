<template>
  <div class="page-wrapper">
    <div class="favorites-page">
      <!-- 页面头部 -->
      <PageHeader title="我的收藏" subtitle="查看你收藏的面试题目，方便随时复习和练习" />
      
      <!-- 收藏题目列表 -->
      <div class="favorites-container">
        <div v-if="loading" class="loading-container">
          <div class="loading-skeleton" v-for="i in 6" :key="i"></div>
        </div>
        <div v-else-if="list.length > 0" class="favorites-grid">
          <div v-for="item in list" :key="item.id" class="favorite-card" @click="handleClick(item)">
            <div class="card-header">
              <span :class="['difficulty-badge', item.question.difficulty]">
                {{ getDifficultyText(item.question.difficulty) }}
              </span>
              <QuestionCancelFavorite :item="item.question" />
            </div>
            <h3 class="card-title">{{ item.question.title }}</h3>
            <div class="card-meta">
              <span class="category">{{ item.question.category }}</span>
              <span class="dot">•</span>
              <span class="tags">{{ item.question.tags }}</span>
            </div>
            <p class="card-description">{{ item.question.description }}</p>
            <div class="card-footer">
              <span class="card-stats">收藏于 {{ formatDate(item.created_at) }}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="arrow-icon">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </div>
          </div>
        </div>
        <div v-else class="empty-state">
          <div class="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="empty-svg">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"></path>
            </svg>
          </div>
          <h3 class="empty-title">暂无收藏</h3>
          <p class="empty-desc">你还没有收藏任何题目，浏览题库并收藏感兴趣的题目吧</p>
          <button class="browse-button" @click="navigateToQuestions">浏览题库</button>
        </div>
      </div>
      
      <!-- 分页 -->
      <div class="pagination-container">
        <QuestionPagination :total="total" @page-change="onPageChange" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed,onMounted } from "vue";
import { useRouter } from "vue-router";
import QuestionPagination, { type PageRange } from "@/components/interview/QuestionPagination.vue";
import { QuestionCancelFavorite, PageHeader } from "@/components/index";
import type { VideoItem } from "@/components/video/VideoCard4/VideoCard4.vue";
import { api } from "@/utils/user";

const router = useRouter();

const total = ref<number>(0);
const range = ref<PageRange>({ start: 1, end: 20 });
const data = ref<VideoItem[]> ([]);
const loading = ref<boolean>(false);

// 导航到题库页面
const navigateToQuestions = () => {
  window.location.href = '/learning/questions';
};

// 计算当前页显示的列表
const list = computed(() => {
  const start = range.value.start - 1;
  const end = range.value.end;
  return data.value.slice(start, end);
});

// 获取难度文本
const getDifficultyText = (difficulty: string) => {
  const map = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  };
  return map[difficulty as keyof typeof map] || difficulty;
};

// 格式化日期
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
};

const getQuestionCount = async () => {
  loading.value = true;
  try {
    const response = await api.get("/favorited/count/");
    if (response.status === 200) {
      console.log(response.data);
      total.value = response.data.total;
    } else {
      console.log(response.status);
      total.value = 0;
    }
  } catch (error) {
    console.error('Failed to fetch questions count:', error);
    total.value = 0;
  } finally {
    loading.value = false;
  }
};
getQuestionCount();

// 获取收藏题目数据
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
      total.value = response.data.length // 设置总条数
    }else
    {
      console.log(response.status)
      data.value = []
      total.value = 0
    }
  } catch (error) {
    console.error('Failed to fetch favorited questions:', error);
    data.value = []
    total.value = 0
  } finally {
    loading.value = false;
  }
}

// 初始化时获取一次数据
onMounted(async () => {
  await getQuestion();
});

// 点击题目卡片
const handleClick  = (item: VideoItem) => {
  router.push(`/solve/${item.id}`);
}

// 翻页事件
const onPageChange = async (newRange: PageRange) => {
  range.value = newRange;
  console.log("[父组件] 需要拉取区间：", newRange);
  await getQuestion();
}
</script>

<style scoped>
/* 全局样式重置 */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* 页面容器 */
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%);
  padding: 40px 0;
}

/* 主页面容器 */
.favorites-page {
  max-width: 1800px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

/* 收藏题目容器 */
.favorites-container {
  flex: 1;
}

/* 加载状态 */
.loading-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
  padding: 20px 0;
}

.loading-skeleton {
  height: 280px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  animation: pulse 1.5s ease-in-out infinite;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}

/* 收藏题目网格 */
.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 24px;
  padding: 20px 0;
}

/* 收藏题目卡片 */
.favorite-card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  cursor: pointer;
  border: 2px solid transparent;
  position: relative;
  overflow: hidden;
}

.favorite-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #333333 0%, #666666 100%);
  border-radius: 20px 20px 0 0;
}

.favorite-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  border-color: #999999;
}

/* 卡片头部 */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

/* 难度标签 */
.difficulty-badge {
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.difficulty-badge.easy {
  background: rgba(100, 100, 100, 0.1);
  color: #666666;
}

.difficulty-badge.medium {
  background: rgba(150, 150, 150, 0.1);
  color: #999999;
}

.difficulty-badge.hard {
  background: rgba(50, 50, 50, 0.1);
  color: #333333;
}

/* 卡片标题 */
.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #333333;
  margin: 0 0 12px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 卡片元信息 */
.card-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.category {
  font-size: 14px;
  color: #666666;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.dot {
  font-size: 14px;
  color: #999999;
}

.tags {
  font-size: 14px;
  color: #666666;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

/* 卡片描述 */
.card-description {
  font-size: 14px;
  color: #666666;
  margin: 0 0 20px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 卡片底部 */
.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 16px;
  border-top: 1px solid #e0e0e0;
}

.card-stats {
  font-size: 14px;
  color: #666666;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.arrow-icon {
  width: 16px;
  height: 16px;
  color: #666666;
  transition: all 0.3s ease;
}

.favorite-card:hover .arrow-icon {
  transform: translateX(5px);
}

/* 空状态 */
.empty-state {
  min-height: 400px;
  background: rgba(255, 255, 255, 0.9);
  border: 2px dashed #e0e0e0;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px;
  text-align: center;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.empty-state:hover {
  border-color: #999999;
  background: rgba(255, 255, 255, 0.98);
}

.empty-icon {
  margin-bottom: 24px;
}

.empty-svg {
  width: 80px;
  height: 80px;
  color: #999999;
  transition: all 0.3s ease;
}

.empty-state:hover .empty-svg {
  color: #333333;
  transform: scale(1.1);
}

.empty-title {
  font-size: 24px;
  font-weight: 600;
  color: #333333;
  margin: 0 0 16px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.empty-desc {
  font-size: 16px;
  color: #666666;
  margin: 0 0 32px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  max-width: 400px;
  line-height: 1.5;
}

.browse-button {
  padding: 14px 32px;
  background: linear-gradient(135deg, #333333 0%, #666666 100%);
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 500;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.browse-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* 分页容器 */
.pagination-container {
  height: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 20px;
  padding: 0 32px;
  backdrop-filter: blur(10px);
  border: 1px solid black;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .favorites-page {
    padding: 0 16px;
    gap: 24px;
  }

  .page-header {
    padding: 32px 24px;
  }

  .page-title {
    font-size: 28px;
  }

  .page-subtitle {
    font-size: 16px;
  }

  .favorites-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .favorite-card {
    padding: 20px;
  }

  .loading-container {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .empty-state {
    padding: 40px 24px;
    min-height: 300px;
  }

  .empty-svg {
    width: 60px;
    height: 60px;
  }

  .empty-title {
    font-size: 20px;
  }

  .empty-desc {
    font-size: 14px;
  }

  .pagination-container {
    padding: 0 20px;
    height: 70px;
  }
}

@media (max-width: 480px) {
  .page-header {
    padding: 24px 20px;
  }

  .page-title {
    font-size: 24px;
  }

  .favorite-card {
    padding: 16px;
  }

  .card-title {
    font-size: 16px;
  }
}
</style>
<template>
  <div class="page-wrapper">
    <div class="questions-page">
      <PageHeader title="题库总览" subtitle="浏览和练习各种类型的面试题目，提升你的面试技能" colorScheme="blue" />
      <!-- <div class="filter-section">
        <div class="filter-container">
          <div class="filter-item">
            <label class="filter-label">难度</label>
            <select v-model="filter.difficulty" class="filter-select">
              <option value="">全部</option>
              <option value="easy">简单</option>
              <option value="medium">中等</option>
              <option value="hard">困难</option>
            </select>
          </div>
          <div class="filter-item">
            <label class="filter-label">分类</label>
            <input v-model="filter.category" type="text" class="filter-input" placeholder="输入分类">
          </div>
          <div class="filter-item">
            <label class="filter-label">搜索</label>
            <div class="search-input-container">
              <input v-model="filter.search" type="text" class="filter-input search-input" placeholder="搜索题目">
              <button class="search-button" @click="applyFilter">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="search-icon">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
            </div>
          </div>
          <div class="filter-actions">
            <button class="reset-button" @click="resetFilter">重置</button>
            <button class="filter-button" @click="applyFilter">筛选</button>
          </div>
        </div>
      </div> -->
      
      <!-- 题目列表 -->
      <div class="questions-container">
        <div v-if="loading" class="loading-container">
          <div class="loading-skeleton" v-for="i in 9" :key="i"></div>
        </div>
        <div v-else-if="data.length > 0" class="questions-grid">
          <div v-for="item in data" :key="item.id" class="question-card" :class="'color-' + (getColorIndex(item.category))" @click="handleClick(item)">
            <div class="card-header">
              <span :class="['difficulty-badge', item.difficulty]">
                {{ getDifficultyText(item.difficulty) }}
              </span>
              <QuestionFavorite :item="item" />
            </div>
            <h3 class="card-title">{{ item.title }}</h3>
            <div class="card-meta">
              <span class="category-tag">{{ item.category }}</span>
            </div>
            <p class="card-description">{{ item.description }}</p>
            <div class="card-footer">
              <span class="card-stats">查看详情</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="arrow-icon">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </div>
          </div>
        </div>
        <div v-else class="empty-state">
          <div class="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="empty-svg">
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 1-3 3H2z"></path>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 0 3 3h7z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
            </svg>
          </div>
          <h3 class="empty-title">暂无题目</h3>
          <p class="empty-desc">当前页面没有可用的题目数据，请尝试调整筛选条件或稍后再试</p>
          <button class="retry-button" @click="onPageChange(range)">刷新数据</button>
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
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import QuestionPagination, { type PageRange } from "@/components/interview/QuestionPagination.vue";
import { QuestionFavorite, PageHeader } from "@/components/index";
import type { VideoItem } from "@/components/video/VideoCard1/VideoCard.vue";
import { api } from "@/utils/user";

const router = useRouter();

// 筛选条件
const filter = ref({
  difficulty: '',
  category: '',
  search: ''
});

const total = ref<number>(0);
const range = ref<PageRange>({ start: 1, end: 20 });
const data = ref<VideoItem[]>([]);
const loading = ref<boolean>(false);

const handleClick = (item: VideoItem) => {
  router.push(`/solve/${item.id}`);
};

// 获取难度文本
const getDifficultyText = (difficulty: string) => {
  const map = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  };
  return map[difficulty as keyof typeof map] || difficulty;
};

// 根据分类返回颜色索引（0-3）
const getColorIndex = (category: string) => {
  const colors = ['blue', 'green', 'amber', 'purple'];
  if (!category) return 0;
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash) % 4;
};

const getQuestion = async (newRange: PageRange) => {
  loading.value = true;
  try {
    const response = await api.get("/questions/", {
      params: {
        start: newRange.start,
        end: newRange.end,
      },
    });
    if (response.status === 200) {
      console.log(response.data);
      data.value = response.data;
      total.value = response.data.length; // 设置总条数
    } else {
      console.log(response.status);
      data.value = [];
      total.value = 0;
    }
  } catch (error) {
    console.error('Failed to fetch questions:', error);
    data.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
};
// 重置筛选条件
const resetFilter = () => {
  filter.value = {
    difficulty: '',
    category: '',
    search: ''
  };
  applyFilter();
};

// 应用筛选条件
const applyFilter = async () => {
  loading.value = true;
  try {
    // TODO: 这里调用后端接口，传入筛选条件
    // 暂时使用模拟数据
    await getQuestion(range.value);
  } finally {
    loading.value = false;
  }
};
const getQuestionCount = async () => {
  loading.value = true;
  try {
    const response = await api.get("/questions/count");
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

async function onPageChange(newRange: PageRange) {
  range.value = newRange;
  console.log("[父组件] 需要拉取区间：", newRange);
  // TODO: 这里调用后端接口 /questions/range?start=xxx&end=xxx
  await getQuestion(newRange);
}
onPageChange(range.value);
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
  min-height: 100%;
  overflow-x: hidden;
  background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%);
  padding: 24px 0 0 0; /* Remove bottom padding here */
  box-sizing: border-box;
  position: relative;
}

/* 主页面容器 */
.questions-page {
  width: 100%;
  margin: 0;
  padding: 0 16px 80px 16px; /* Add bottom padding for pagination */
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-height: 100%; /* Ensure full height */
}

/* 筛选栏 */
.filter-section {
  width: 100%;
}

.filter-container {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: end;
}

.filter-item {
  flex: 1;
  min-width: 200px;
}

.filter-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #333333;
  margin-bottom: 8px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.filter-select,
.filter-input {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  color: #333333;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  transition: all 0.3s ease;
  background: #ffffff;
}

.filter-select:focus,
.filter-input:focus {
  outline: none;
  border-color: #999999;
  box-shadow: 0 0 0 3px rgba(100, 100, 100, 0.1);
}

/* 搜索输入框 */
.search-input-container {
  position: relative;
  width: 100%;
}

.search-input {
  padding-right: 48px;
}

.search-button {
  position: absolute;
  right: 4px;
  top: 50%;
  transform: translateY(-50%);
  background: linear-gradient(135deg, #333333 0%, #666666 100%);
  border: none;
  border-radius: 8px;
  padding: 8px 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.search-button:hover {
  transform: translateY(-50%) scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

.search-icon {
  width: 16px;
  height: 16px;
  color: white;
}

/* 筛选按钮 */
.filter-actions {
  display: flex;
  gap: 12px;
  align-items: end;
}

.reset-button {
  padding: 12px 24px;
  background: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #333333;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.reset-button:hover {
  background: #f3f4f6;
  border-color: #999999;
}

.filter-button {
  padding: 12px 24px;
  background: linear-gradient(135deg, #333333 0%, #666666 100%);
  border: none;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.filter-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* 题目容器 */
.questions-container {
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

/* 题目网格 */
.questions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
  padding: 12px 0;
}

/* 题目卡片 */
.question-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 14px;
  padding: 18px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  backdrop-filter: blur(10px);
  transition: all 0.25s ease;
  cursor: pointer;
  border: 1px solid #e8e8e8;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  border-left: 4px solid transparent;
}

.question-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  opacity: 0.8;
}

.question-card.color-blue::before { background: linear-gradient(90deg, #3b82f6, #60a5fa); }
.question-card.color-blue { border-left-color: #3b82f6; }
.question-card.color-green::before { background: linear-gradient(90deg, #22c55e, #4ade80); }
.question-card.color-green { border-left-color: #22c55e; }
.question-card.color-amber::before { background: linear-gradient(90deg, #f59e0b, #fbbf24); }
.question-card.color-amber { border-left-color: #f59e0b; }
.question-card.color-purple::before { background: linear-gradient(90deg, #a855f7, #c084fc); }
.question-card.color-purple { border-left-color: #a855f7; }

.question-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}

.question-card:hover::before {
  height: 4px;
}

/* 卡片头部 */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

/* 难度标签 */
.difficulty-badge {
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.difficulty-badge.easy {
  background: #dcfce7;
  color: #16a34a;
}

.difficulty-badge.medium {
  background: #fef3c7;
  color: #d97706;
}

.difficulty-badge.hard {
  background: #fee2e2;
  color: #dc2626;
}

/* 卡片标题 */
.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin: 0 0 10px 0;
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
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.category-tag {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
}

.question-card.color-blue .category-tag { background: #dbeafe; color: #1d4ed8; }
.question-card.color-green .category-tag { background: #dcfce7; color: #15803d; }
.question-card.color-amber .category-tag { background: #fef3c7; color: #b45309; }
.question-card.color-purple .category-tag { background: #f3e8ff; color: #7e22ce; }

/* 卡片描述 */
.card-description {
  font-size: 13px;
  color: #666666;
  margin: 0 0 14px 0;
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
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

.card-stats {
  font-size: 12px;
  color: #666666;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  transition: color 0.25s ease;
}

.question-card:hover .card-stats {
  color: #333333;
}

.arrow-icon {
  width: 16px;
  height: 16px;
  color: #999999;
  transition: all 0.3s ease;
}

.question-card:hover .arrow-icon {
  transform: translateX(5px);
  color: #666666;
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
  line-height: 1.5;
}

.retry-button {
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

.retry-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

/* 分页容器 */
.pagination-container {
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 10;
  margin-top: 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .questions-page {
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

  .filter-container {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 20px;
  }

  .filter-item {
    min-width: unset;
  }

  .filter-actions {
    flex-direction: column;
    gap: 12px;
  }

  .questions-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .question-card {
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

  .filter-container {
    padding: 16px;
  }

  .question-card {
    padding: 16px;
  }

  .card-title {
    font-size: 16px;
  }
}
</style>

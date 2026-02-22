<template>
  <div class="page-wrapper">
    <div class="resume-history-page">
      <PageHeader title="简历历史" subtitle="查看和管理你创建的简历" />
      
      <div class="resume-container">
        <div v-if="loading" class="loading-container">
          <div class="loading-skeleton" v-for="i in 4" :key="i"></div>
        </div>
        <ResumeScrollerVue v-else-if="resumeList.length > 0" :list="resumeList" @click="handleClick" />
        <div v-else class="empty-state">
          <div class="empty-icon">📄</div>
          <h3>暂无简历</h3>
          <p>你还没有创建任何简历</p>
          <button class="create-button" @click="createResume">创建简历</button>
        </div>
      </div>
      <div class="pagination-container">
        <QuestionPagination :total="total" @page-change="onPageChange" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/api'
import QuestionPagination, { type PageRange } from '@/components/interview/QuestionPagination.vue'
import { ResumeScrollerVue, PageHeader } from '@/components/index'
import { type ResumeItem } from '@/components/resume/ResumePage/ResumeCard.vue'
import { api } from "@/utils/user"

const userStore = useUserStore()
const router = useRouter()

const resumeList = ref<ResumeItem[]>([])
const loading = ref<boolean>(false)
const total = ref<number>(0)
const range = ref<PageRange>({ start: 1, end: 20 })

const handleClick = (item: ResumeItem) => {
  router.push(`/resume/${item.id}/detail`)
}

const createResume = () => {
  router.push('/resume/generator');
};

function onPageChange(newRange: PageRange) {
  range.value = newRange
  getResumeList()
}

const getResumeList = async () => {
  loading.value = true;
  try {
    const res = await api.get("/resumes/", {
      headers: { Authorization: "Bearer " + userStore.token },
      params: {
        page: Math.ceil(range.value.start / (range.value.end - range.value.start + 1)) || 1,
        limit: range.value.end - range.value.start + 1,
      }
    })
    
    if (res.status === 200) {
      if (Array.isArray(res.data)) {
        resumeList.value = res.data
        // 如果后端返回数组，无法获取总数，尝试根据返回数量判断是否还有下一页
        // 这里暂时保持 total 为 0 或手动设置一个大数如果列表不为空
        if (resumeList.value.length > 0 && total.value === 0) {
           total.value = 100 // 默认值，或者需要后端支持返回 total
        }
      } else if (res.data && res.data.items) {
        resumeList.value = res.data.items
        total.value = res.data.total || 0
      }
    } else {
      resumeList.value = []
    }
  } catch (error) {
    console.error('Failed to fetch resume list:', error);
    resumeList.value = []
  } finally {
    loading.value = false;
  }
}

// Initial fetch
getResumeList()
</script>

<style scoped>
/* 页面容器 */
.page-wrapper {
  width: 100%;
  min-height: 100%;
  padding: 24px 0 0 0;
  box-sizing: border-box;
  background: transparent;
  position: relative;
}

.resume-history-page {
  width: 100%;
  margin: 0;
  padding: 0 32px 80px 32px;
  min-height: 100%;
  box-sizing: border-box;
  position: relative;
}

.resume-container {
  flex: 1;
  overflow: visible; /* 允许内容撑开 */
  margin-bottom: 32px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px 0;
}

.loading-skeleton {
  height: 200px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 12px;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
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
}

.empty-state p {
  font-size: 15px;
  color: #6b7280;
  margin: 0 0 24px 0;
}

.create-button {
  padding: 12px 24px;
  background: rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  transition: all 0.3s ease;
}

.create-button:hover {
  background: rgba(0, 0, 0, 0.12);
  border-color: rgba(0, 0, 0, 0.2);
}

/* 分页容器 - 固定在底部 */
.pagination-container {
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 10;
}

@media (max-width: 768px) {
  .resume-history-page {
    padding: 32px 16px 80px 16px;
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

  .loading-skeleton {
    height: 160px;
  }
}
</style>
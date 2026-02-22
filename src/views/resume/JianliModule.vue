<template>
  <div class="page-wrapper">
    <div class="module-page">
      <PageHeader title="简历模块" subtitle="浏览和管理简历模板模块" />
      
      <div class="video-scroll-container">
        <div v-if="loading" class="loading-container">
          <div class="loading-skeleton" v-for="i in 6" :key="i"></div>
        </div>
        <ModuleCardDemoVue v-else-if="list.length > 0" :list="list" @click="handleClick" />
        <div v-else class="empty-state">
          <div class="empty-icon">🧩</div>
          <h3>暂无模块</h3>
          <p>当前页面没有可用的模块数据</p>
          <button class="refresh-button" @click="loadModules">刷新数据</button>
        </div>
      </div>
      <div class="pagination-container">
        <QuestionPagination :total="total" @page-change="onPageChange" />
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import QuestionPagination, { type PageRange } from '@/components/interview/QuestionPagination.vue'
import { ModuleCardDemoVue, PageHeader } from '@/components/index'
import type { ModuleItem } from '@/components/resume/ModuleCard/ModuleCard.vue'
import { api } from '@/utils/user'

const router = useRouter()
const total = ref<number>(0)
const data = ref<ModuleItem[]>([])
const loading = ref<boolean>(false)

// 当前区间
const range = ref<PageRange>({ start: 1, end: 20 })

const loadModules = async () => {
  loading.value = true
  try {
    // Fetch all templates for client-side pagination since API doesn't return total count
    const res = await api.get("/resume-templates/", {
      params: {
        page: 1,
        limit: 100 // Fetch up to 100 templates
      }
    })
    
    if (res.data) {
      data.value = res.data.map((t: any) => ({
        id: t.id,
        title: t.template_name,
        image: t.img_url || 'https://via.placeholder.com/300x400' // Fallback image
      }))
      total.value = data.value.length
    } else {
      data.value = []
      total.value = 0
    }
  } catch (error) {
    console.error('Failed to load modules:', error)
    ElMessage.error('加载模板失败')
    data.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

const list = computed(() => {
  const start = range.value.start - 1
  const end = range.value.end
  return data.value.slice(start, end)
})

const handleClick = (item: ModuleItem) => {
  console.log('Selected template:', item)
  router.push({
    path: '/resume/generator',
    query: { templateId: item.id }
  })
}

// 翻页事件
function onPageChange(newRange: PageRange) {
  range.value = newRange
  console.log('[父组件] 需要拉取区间：', newRange)
}

onMounted(() => {
  loadModules()
})
</script>


<style scoped>
.page-wrapper {
  width: 100%;
  min-height: 100%;
  overflow-x: hidden;
  box-sizing: border-box;
  background: linear-gradient(180deg, #fafbfc 0%, #f0f2f5 100%);
  position: relative;
  padding: 24px 0 0 0;
}

.module-page {
  width: 100%;
  margin: 0;
  padding: 0 20px 80px 20px;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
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
}

.video-scroll-container {
  flex: 1;
  min-height: 0;
  background: #fff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
  margin-bottom: 24px;
  /* overflow-y: auto; Removed internal scroll to let page scroll */
}

.pagination-container {
  display: flex;
  justify-content: center;
  padding: 0;
  width: 100%;
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 10;
  /* Removed background and shadow to match new style */
  background: transparent;
  box-shadow: none;
}

.loading-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
  padding: 20px;
}

.loading-skeleton {
  height: 200px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 12px;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #6b7280;
  padding: 48px;
}

.empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.refresh-button {
  margin-top: 16px;
  padding: 8px 16px;
  background-color: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.refresh-button:hover {
  background-color: #2563eb;
}
</style>

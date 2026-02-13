<template>
  <div class="page-wrapper">
    <div class="practice-history-page">
      <PageHeader title="练习历史" subtitle="查看你过去的练习记录和答题情况" />
      
      <div class="video-scroll-container">
        <div v-if="loading" class="loading-container">
          <div class="loading-skeleton" v-for="i in 6" :key="i"></div>
        </div>
        <div v-else-if="records.length > 0" class="records-list">
          <div class="record-item" v-for="record in records" :key="record.id" @click="viewRecord(record.id, record.question_id)">
            <div class="record-header">
              <div class="record-info">
                <span class="record-id">题目 #{{ record.question_id }}</span>
                <span class="record-score" :class="{ correct: record.is_correct, incorrect: !record.is_correct }">
                  {{ record.is_correct ? '✓ 正确' : '✗ 错误' }}
                </span>
                <span class="record-points">{{ record.score }} 分</span>
              </div>
              <span class="record-time">{{ formatTime(record.created_at) }}</span>
            </div>
            <div class="record-content">
              <div class="record-answer">
                <span class="answer-label">你的答案：</span>
                <span class="answer-text">{{ record.answer_text }}</span>
              </div>
              <div class="record-duration">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
                用时：{{ formatDuration(record.duration_ms) }}
              </div>
            </div>
          </div>
        </div>
        <div v-else class="empty-state">
          <div class="empty-icon">📝</div>
          <h3>暂无练习记录</h3>
          <p>你还没有练习记录</p>
          <button class="practice-button" @click="startPracticing">开始练习</button>
        </div>
      </div>
      <div class="pagination-container" v-if="total > 0">
        <QuestionPagination :total="total" @page-change="onPageChange" />
      </div>
    </div>
  </div>
</template>


<script setup lang="ts">
import { ref, onMounted } from 'vue'
import QuestionPagination, { type PageRange } from '@/components/interview/QuestionPagination.vue'
import { PageHeader } from '@/components'
import { api } from '@/utils/user'
import { useRouter } from 'vue-router'

const router = useRouter()
const records = ref<any[]>([])
const total = ref<number>(0)
const loading = ref<boolean>(false)
const currentPage = ref<number>(1)
const pageSize = ref<number>(20)

const startPracticing = () => {
  router.push('/questions')
}

const formatTime = (time: string) => {
  const date = new Date(time)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  
  return date.toLocaleDateString('zh-CN')
}

const formatDuration = (ms: number | null) => {
  if (!ms) return '未记录'
  const seconds = Math.floor(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  
  if (minutes > 0) {
    return `${minutes}分${remainingSeconds}秒`
  }
  return `${remainingSeconds}秒`
}

const viewRecord = (recordId: number, questionId: number) => {
  router.push(`/record/${questionId}/detail/${recordId}`)
}

const loadRecords = async () => {
  try {
    loading.value = true
    const response = await api.get('/record/my')
    records.value = response.data
    total.value = response.data.length
  } catch (error) {
    console.error('加载练习记录失败:', error)
  } finally {
    loading.value = false
  }
}

async function onPageChange(newRange: PageRange) {
  currentPage.value = newRange.start
  console.log('[父组件] 需要拉取区间：', newRange)
  // TODO: 如果后端支持分页，可以在这里调用分页接口
}

onMounted(() => {
  loadRecords()
})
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

.practice-history-page {
  max-width: 1800px;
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

.records-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.record-item {
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}

.record-item:hover {
  border-color: rgba(0, 0, 0, 0.15);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.record-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.record-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.record-id {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  padding: 4px 8px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 4px;
}

.record-score {
  font-size: 13px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 6px;
}

.record-score.correct {
  background: rgba(34, 197, 94, 0.1);
  color: #16a34a;
}

.record-score.incorrect {
  background: rgba(239, 68, 68, 0.1);
  color: #dc2626;
}

.record-points {
  font-size: 13px;
  font-weight: 500;
  color: #666;
  padding: 4px 8px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 4px;
}

.record-time {
  font-size: 12px;
  color: #999;
}

.record-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.record-answer {
  display: flex;
  gap: 8px;
  align-items: flex-start;
}

.answer-label {
  font-size: 13px;
  font-weight: 500;
  color: #666;
  flex-shrink: 0;
}

.answer-text {
  font-size: 14px;
  color: #333;
  line-height: 1.6;
  word-wrap: break-word;
  flex: 1;
}

.record-duration {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #666;
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.02);
  border-radius: 6px;
  align-self: flex-start;
}

.record-duration svg {
  width: 14px;
  height: 14px;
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

.practice-button {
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

.practice-button:hover {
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
  .practice-history-page {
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

  .record-item {
    padding: 16px;
  }

  .record-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .record-info {
    flex-wrap: wrap;
  }

  .record-answer {
    flex-direction: column;
    gap: 4px;
  }

  .answer-label {
    font-size: 12px;
  }

  .answer-text {
    font-size: 13px;
  }
}
</style>
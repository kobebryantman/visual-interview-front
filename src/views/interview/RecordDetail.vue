<template>
  <div class="page-wrapper">
    <div v-if="isResumeDetail" class="resume-detail-page">
      <div class="resume-detail-panel">
        <div class="panel-header">
          <div class="header-left">
            <span class="category-badge">简历详情</span>
            <span class="resume-title">{{ resumeDetail?.resume_name || '未命名简历' }}</span>
          </div>
          <div class="header-right">
            <button class="secondary-btn" @click="handleExport" :disabled="isExporting">
              {{ isExporting ? '导出中...' : '导出PDF' }}
            </button>
            <button class="primary-btn" @click="goToResumeEdit">修改简历</button>
          </div>
        </div>
        <div class="question-content">
          <div class="resume-meta">
            <span>创建时间：{{ formatTime(resumeDetail?.created_at) }}</span>
            <span>更新时间：{{ formatTime(resumeDetail?.updated_at) }}</span>
          </div>
          <div class="resume-preview">
            <div ref="resumePreviewRef" class="resume-content-wrapper">
              <RemoteTemplateLoader
                v-if="templateUrl && resumeInfo"
                :url="templateUrl"
                :info="resumeInfo"
              />
              <pre v-else class="resume-json">{{ resumeJson }}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="solve-page">
      <!-- 左侧：题目信息 -->
      <div class="question-panel">
        <div class="panel-header">
          <div class="header-left">
            <span :class="['difficulty-badge', question.difficulty]">
              {{ difficultyText }}
            </span>
            <span class="category-badge">{{ question.category }}</span>
          </div>
          <div class="header-right">
            <QuestionFavorite v-if="!isFavorited" :item="question" />
            <QuestionCancelFavorite v-else :item="question" />
          </div>
        </div>

        <div class="question-content">
          <h1 class="question-title">{{ question.title }}</h1>
          <div class="question-description" v-html="question.description"></div>
        </div>

        <div class="panel-footer">
          <div class="stats">
            <span class="stat-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v20M2 12h20"/>
              </svg>
              {{ question.time_limit || '无限制' }}
            </span>
            <span class="stat-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12a9 9 0 1 1-9 9 9 9 0 0 1-9 9 9 9 0 0 1-9 9z"/>
              </svg>
              {{ question.memory_limit || '无限制' }}
            </span>
          </div>
        </div>
      </div>

      <!-- 右侧：答案展示 -->
      <div class="answer-panel">
        <div class="panel-header">
          <div class="tabs">
            <button 
              v-for="tab in tabs" 
              :key="tab.id"
              :class="['tab-btn', { active: activeTab === tab.id }]"
              @click="activeTab = tab.id"
            >
              {{ tab.name }}
            </button>
          </div>
        </div>

        <div class="answer-content">
          <!-- 我的答案 -->
          <div v-show="activeTab === 'answer'" class="answer-display-section">
            <div class="answer-header">
              <span class="answer-label">我的答案</span>
              <span class="answer-timer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
                用时: {{ formatDuration(record?.duration_ms ?? null) }}
              </span>
            </div>
            <div class="answer-display">
              <pre class="answer-text">{{ record?.answer_text }}</pre>
            </div>
            <div class="answer-result">
              <span class="result-badge" :class="{ correct: record?.is_correct, incorrect: !record?.is_correct }">
                {{ record?.is_correct ? '✓ 正确' : '✗ 错误' }}
              </span>
              <span class="score-badge">{{ record?.score }} 分</span>
              <span class="time-badge">{{ formatTime(record?.created_at) }}</span>
            </div>
          </div>

          <!-- 答案解析 -->
          <div v-show="activeTab === 'solution'" class="solution-section">
            <div class="solution-content">
              <div class="solution-header">
                <h3>参考答案</h3>
              </div>
              <div class="solution-body" v-html="question.standard_answer"></div>
            </div>
          </div>

          <!-- 历史记录 -->
          <div v-show="activeTab === 'history'" class="history-section">
            <div class="history-content">
              <div class="history-header">
                <h3>历史记录</h3>
                <span class="record-count">共 {{ records.length }} 条</span>
              </div>
              <div class="records-scroll">
                <div 
                  v-for="r in records" 
                  :key="r.id"
                  :class="['record-item', { active: currentRecordId === r.id }]"
                  @click="switchRecord(r.id)"
                >
                  <div class="record-info">
                    <span class="record-time">{{ formatTime(r.created_at) }}</span>
                    <span class="record-status" :class="{ correct: r.is_correct, incorrect: !r.is_correct }">
                      {{ r.is_correct ? '✓' : '✗' }}
                    </span>
                    <span class="record-score">{{ r.score }}分</span>
                  </div>
                  <div class="record-duration">{{ formatDuration(r.duration_ms) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="panel-footer">
          <div class="footer-right">
            <button class="primary-btn" @click="retryQuestion">
              重新做题
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-if="!isResumeDetail" class="comments-container">
      <Comments entityType="Question" :entityId="questionId" />
    </div>
  </div>
  <div class="charts-section">
    <h2 class="section-title">简历数据分析</h2>
    <div class="charts-grid">
      <div class="chart-card">
        <CombinedChart title="技能趋势分析" />
      </div>
      <div class="chart-card">
        <RadarChart title="能力雷达图" subtext="基于简历内容分析" />
      </div>
      <div class="chart-card">
        <AQIRadarChart title="AQI - 空气质量指数雷达图" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { CombinedChart, RadarChart, AQIRadarChart } from '@/components/index'
import { api } from '@/utils/user'
import { useUserStore } from '@/stores/api'
import RemoteTemplateLoader from '@/components/resume/ResumeGenerater/RemoteTemplateLoader.vue'
import type { ResumeInfo } from '@/components/resume/ResumeGenerater/types'
import QuestionFavorite from '@/components/interview/QuestionFavorite.vue'
import QuestionCancelFavorite from '@/components/interview/QuestionCancelFavorite.vue'
import Comments from '@/components/community/Comments.vue'
import { exportToPDF } from '@/utils/print'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()

const userStore = useUserStore()
const isResumeDetail = computed(() => route.path.startsWith('/resume/'))
const questionId = computed(() => parseInt(route.params.id as string))
const recordId = computed(() => route.params.recordId ? parseInt(route.params.recordId as string) : null)
const resumeId = computed(() => parseInt(route.params.id as string))

const question = ref({
  id: 0,
  title: '',
  description: '',
  difficulty: 'easy',
  category: '',
  time_limit: '',
  memory_limit: '',
  standard_answer: '',
  tags: '',
})

interface RecordItem {
  id: number
  question_id: number
  duration_ms: number | null
  answer_text: string
  is_correct: boolean
  score: number
  created_at: string
}

const record = ref<RecordItem | null>(null)
const records = ref<RecordItem[]>([])
const currentRecordId = ref<number | null>(null)
const isFavorited = ref(false)
const activeTab = ref('answer')
const loading = ref(false)

interface ResumeDetail {
  id: number
  user_id: number
  template_id: number | null
  resume_name: string
  resume_data: string
  created_at: string
  updated_at: string
  is_default: boolean
}

const resumeDetail = ref<ResumeDetail | null>(null)
const resumeInfo = ref<ResumeInfo | null>(null)
const templateUrl = ref<string | null>(null)
const resumeJson = computed(() => {
  if (!resumeDetail.value?.resume_data) return '{}'
  try {
    return JSON.stringify(JSON.parse(resumeDetail.value.resume_data), null, 2)
  } catch {
    return resumeDetail.value.resume_data
  }
})

const tabs = [
  { id: 'answer', name: '我的答案' },
  { id: 'solution', name: '答案解析' },
  { id: 'history', name: '历史记录' }
]

const difficultyText = computed(() => {
  const map: Record<string, string> = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  }
  return map[question.value.difficulty] || '未知'
})

onMounted(async () => {
  if (isResumeDetail.value) {
    await loadResume()
    return
  }
  await loadQuestion()
  await checkFavorite()
  await loadRecords()
})

async function loadResume() {
  try {
    loading.value = true
    const response = await api.get(`/resumes/${resumeId.value}`, {
      headers: { Authorization: "Bearer " + userStore.token }
    })
    resumeDetail.value = response.data
    resumeInfo.value = parseResumeInfo(resumeDetail.value?.resume_data || '')
    templateUrl.value = null
    if (resumeDetail.value?.template_id) {
      const templateResponse = await api.get(`/resume-templates/${resumeDetail.value.template_id}`)
      templateUrl.value = templateResponse.data?.template_url || null
    }
  } catch (error) {
    console.error('加载简历失败:', error)
  } finally {
    loading.value = false
  }
}

function parseResumeInfo(data: string): ResumeInfo | null {
  if (!data) return null
  try {
    return JSON.parse(data) as ResumeInfo
  } catch {
    return null
  }
}

async function loadQuestion() {
  try {
    loading.value = true
    const response = await api.get(`/question/${questionId.value}`)
    question.value = response.data
  } catch (error) {
    console.error('加载题目失败:', error)
  } finally {
    loading.value = false
  }
}

async function checkFavorite() {
  try {
    const response = await api.get(`/favorited/${questionId.value}`)
    isFavorited.value = response.data
  } catch (error) {
    console.error('检查收藏状态失败:', error)
  }
}

async function loadRecords() {
  try {
    const response = await api.get('/record/my')
    records.value = response.data.filter((r: RecordItem) => r.question_id === questionId.value)
    
    if (records.value.length > 0) {
      if (recordId.value) {
        currentRecordId.value = recordId.value
        record.value = records.value.find((r) => r.id === recordId.value) || null
      } else {
        const firstRecord = records.value[0] || null
        currentRecordId.value = firstRecord?.id ?? null
        record.value = firstRecord
      }
    }
  } catch (error) {
    console.error('加载记录失败:', error)
  }
}

async function switchRecord(id: number) {
  currentRecordId.value = id
  record.value = records.value.find((r) => r.id === id) || null
  activeTab.value = 'answer'
}

function formatTime(time?: string | null) {
  if (!time) return '-'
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

function formatDuration(ms: number | null) {
  if (!ms) return '未记录'
  const seconds = Math.floor(ms / 1000)
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60
  
  if (minutes > 0) {
    return `${minutes}分${remainingSeconds}秒`
  }
  return `${remainingSeconds}秒`
}



function retryQuestion() {
  router.push(`/solve/${questionId.value}`)
}

const resumePreviewRef = ref<HTMLElement | null>(null)
const isExporting = ref(false)

const handleExport = async () => {
  if (!resumePreviewRef.value) {
    ElMessage.warning('简历内容尚未加载')
    return
  }
  
  try {
    isExporting.value = true
    const filename = `${resumeDetail.value?.resume_name || '我的简历'}.pdf`
    
    // 尝试获取最内层的简历根元素，避免包含外层容器样式
    let targetElement = resumePreviewRef.value
    if (targetElement) {
      const remoteContainer = targetElement.querySelector('.remote-template-container')
      if (remoteContainer && remoteContainer.firstElementChild) {
        // 获取 RemoteTemplateLoader 内部渲染的实际组件根节点
        targetElement = remoteContainer.firstElementChild as HTMLElement
      }
    }

    if (!targetElement) {
      throw new Error('无法找到简历内容元素')
    }

    await exportToPDF(targetElement, filename)
    ElMessage.success('导出成功')
  } catch (e) {
    console.error(e)
    ElMessage.error('导出失败')
  } finally {
    isExporting.value = false
  }
}

function goToResumeEdit() {
  router.push({
    path: '/resume/control',
    query: {
      id: resumeId.value,
    }
  })
}
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  min-height: 100%;
  overflow-x: hidden;
  background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%);
  padding: 16px 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.solve-page {
  display: flex;
  gap: 20px;
  width: 100%;
  margin: 0;
  padding: 0 16px;
  box-sizing: border-box;
}

.resume-detail-page {
  width: 100%;
  padding: 0 16px;
  box-sizing: border-box;
}

.resume-detail-panel {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(10px);
}

.question-panel,
.answer-panel {
  flex: 1;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(10px);
}

.question-panel {
  flex: 1;
  max-width: 50%;
}

.answer-panel {
  flex: 1;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  background: rgba(255, 255, 255, 0.5);
}

.header-left {
  display: flex;
  gap: 12px;
  align-items: center;
}

.difficulty-badge {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.difficulty-badge.easy {
  background: rgba(100, 100, 100, 0.1);
  color: #666;
}

.difficulty-badge.medium {
  background: rgba(150, 150, 150, 0.1);
  color: #999;
}

.difficulty-badge.hard {
  background: rgba(50, 50, 50, 0.1);
  color: #333;
}

.category-badge {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  background: rgba(0, 0, 0, 0.05);
  color: #666;
}

.header-right {
  display: flex;
  gap: 8px;
}

.question-content {
  flex: 1;
  padding: 24px 20px;
  overflow-y: auto;
}

.resume-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.resume-meta {
  display: flex;
  gap: 16px;
  font-size: 13px;
  color: #666;
  margin-bottom: 16px;
}

.resume-json {
  background: rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  padding: 16px;
  font-size: 13px;
  line-height: 1.6;
  white-space: pre-wrap;
  overflow: auto;
}

.resume-preview {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  padding: 16px;
  min-height: 320px;
}

.question-title {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  margin: 0 0 16px 0;
  line-height: 1.4;
}

.question-description {
  font-size: 15px;
  color: #666;
  line-height: 1.8;
  word-wrap: break-word;
}

.question-description :deep(code) {
  background: rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  padding: 2px 6px;
  font-family: 'Courier New', monospace;
  font-size: 14px;
}

.question-description :deep(pre) {
  background: rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  padding: 12px;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  overflow-x: auto;
}

.panel-footer {
  padding: 12px 20px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
  background: rgba(255, 255, 255, 0.5);
}

.stats {
  display: flex;
  gap: 20px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #666;
  font-weight: 500;
}

.stat-item svg {
  width: 16px;
  height: 16px;
}

.tabs {
  display: flex;
  gap: 4px;
}

.tab-btn {
  padding: 8px 16px;
  border: none;
  background: transparent;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  background: rgba(0, 0, 0, 0.05);
  color: #333;
}

.tab-btn.active {
  background: rgba(0, 0, 0, 0.08);
  color: #333;
  font-weight: 600;
}

.answer-content {
  flex: 1;
  overflow-y: auto;
}

.answer-display-section {
  height: 100%;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.answer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.answer-label {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.answer-timer {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #666;
  background: rgba(0, 0, 0, 0.05);
  padding: 6px 12px;
  border-radius: 6px;
  font-weight: 500;
}

.answer-timer svg {
  width: 14px;
  height: 14px;
}

.answer-display {
  flex: 1;
  min-height: 300px;
  padding: 16px;
  background: rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  overflow: auto;
}

.answer-text {
  margin: 0;
  font-size: 14px;
  font-family: 'Courier New', monospace;
  line-height: 1.6;
  color: #333;
  white-space: pre-wrap;
  word-wrap: break-word;
}

.answer-result {
  display: flex;
  gap: 12px;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
}

.result-badge {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
}

.result-badge.correct {
  background: rgba(34, 197, 94, 0.1);
  color: #16a34a;
}

.result-badge.incorrect {
  background: rgba(239, 68, 68, 0.1);
  color: #dc2626;
}

.score-badge {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  background: rgba(0, 0, 0, 0.05);
  color: #666;
}

.time-badge {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  background: rgba(0, 0, 0, 0.03);
  color: #999;
}

.solution-section {
  height: 100%;
  padding: 20px;
}

.solution-content {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.solution-header {
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

.solution-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.solution-body {
  flex: 1;
  font-size: 15px;
  color: #666;
  line-height: 1.8;
  overflow-y: auto;
}

.history-section {
  height: 100%;
  padding: 20px;
}

.history-content {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

.history-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.comments-container {
  width: 100%;
  margin: 0;
  padding: 0 16px;
  box-sizing: border-box;
}

.footer-left,
.footer-right {
  display: flex;
  gap: 8px;
}

.secondary-btn {
  padding: 10px 20px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  background: transparent;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  transition: all 0.2s ease;
}

.secondary-btn:hover {
  background: rgba(0, 0, 0, 0.05);
  color: #333;
}

.primary-btn {
  padding: 10px 20px;
  border: none;
  background: #333;
  color: #fff;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.primary-btn:hover {
  background: #555;
}

.record-switcher {
  width: 100%;
  margin: 0;
  padding: 16px 16px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.08);
}

.switcher-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

.switcher-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.record-count {
  font-size: 13px;
  color: #999;
}

.records-scroll {
  max-height: 400px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.record-item {
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.record-item:hover {
  background: rgba(0, 0, 0, 0.04);
  border-color: rgba(0, 0, 0, 0.15);
}

.record-item.active {
  background: rgba(0, 0, 0, 0.08);
  border-color: rgba(0, 0, 0, 0.2);
}

.record-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.record-time {
  font-size: 13px;
  color: #666;
}

.record-status {
  font-size: 13px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
}

.record-status.correct {
  background: rgba(34, 197, 94, 0.1);
  color: #16a34a;
}

.record-status.incorrect {
  background: rgba(239, 68, 68, 0.1);
  color: #dc2626;
}

.record-score {
  font-size: 13px;
  font-weight: 500;
  color: #666;
}

.record-duration {
  font-size: 12px;
  color: #999;
}

@media (max-width: 768px) {
  .solve-page {
    flex-direction: column;
    padding: 0 16px;
  }

  .question-panel {
    max-width: 100%;
  }

  .record-switcher {
    padding: 16px;
  }
}
.resume-content-wrapper {
  background-color: transparent;
  width: fit-content;
  box-shadow: none;
  margin: 0 auto;
}

.charts-section {
  margin: 40px 0;
  padding: 20px;
  background-color: #f9fafb;
  border-radius: 12px;
  box-sizing: border-box;
  width: 100%;
  gap: 20px;
}

.resume-preview {
  background: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 12px;
  padding: 16px;
  min-height: 320px;
}

.empty-template-placeholder {
  height: 100%;
  min-height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #a1a1aa;
  font-size: 14px;
}

.section-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 24px;
  text-align: center;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
}

.chart-card {
  background-color: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  height: 400px;
}

@media (max-width: 768px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
  
  .chart-card {
    height: 300px;
  }
  
  .section-title {
    font-size: 20px;
  }
  
  .charts-section {
    padding: 16px;
  }
}
</style>

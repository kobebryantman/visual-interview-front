<template>
  <div class="page-wrapper">
    <div class="question-management">
      <div class="management-header">
        <div class="header-content">
          <h1 class="page-title">题库管理</h1>
          <p class="page-subtitle">上传和管理面试题目</p>
        </div>
        <div class="header-actions">
          <button class="primary-btn" @click="goToUploadPage">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            上传题目
          </button>
        </div>
      </div>

      <div class="management-content">
        <div class="filter-section">
          <div class="filter-row">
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
              <input v-model="filter.search" type="text" class="filter-input" placeholder="搜索题目">
            </div>
            <div class="filter-actions">
              <button class="secondary-btn" @click="resetFilter">重置</button>
              <button class="primary-btn" @click="applyFilter">筛选</button>
            </div>
          </div>
        </div>

        <div class="table-section">
          <table class="question-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>题目</th>
                <th>难度</th>
                <th>分类</th>
                <th>标签</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="question in questions" :key="question.id">
                <td>{{ question.id }}</td>
                <td class="question-title">{{ question.title }}</td>
                <td>
                  <span :class="['difficulty-badge', question.difficulty]">
                    {{ getDifficultyText(question.difficulty) }}
                  </span>
                </td>
                <td>{{ question.category }}</td>
                <td>
                  <div class="tag-list">
                    <span v-for="(tag, index) in question.tags.split(',')" :key="index" class="tag">
                      {{ tag }}
                    </span>
                  </div>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="action-btn view" @click="viewQuestion(question)">
                      查看
                    </button>
                    <button class="action-btn edit" @click="goToEditPage(question)">
                      编辑
                    </button>
                    <button class="action-btn delete" @click="deleteQuestion(question.id)">
                      删除
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          
          <div v-if="questions.length === 0" class="empty-state">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 1-3 3H2z"></path>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 0 3 3h7z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
              </svg>
            </div>
            <h3 class="empty-title">暂无题目</h3>
            <p class="empty-desc">点击"上传题目"按钮添加新题目</p>
          </div>
        </div>

        <div class="pagination-section">
          <div class="pagination-info">
            显示 {{ (currentPage - 1) * pageSize + 1 }}-{{ Math.min(currentPage * pageSize, total) }} 条，共 {{ total }} 条
          </div>
          <div class="pagination-buttons">
            <button class="pagination-btn" :disabled="currentPage === 1" @click="handlePageChange(currentPage - 1)">
              上一页
            </button>
            <button 
              v-for="page in totalPages" 
              :key="page"
              class="pagination-btn" 
              :class="{ active: currentPage === page }"
              @click="handlePageChange(page)"
            >
              {{ page }}
            </button>
            <button class="pagination-btn" :disabled="currentPage === totalPages" @click="handlePageChange(currentPage + 1)">
              下一页
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue"
import { useRouter } from "vue-router"
import { api } from "@/utils/user"

// 类型定义
interface Question {
  id: number
  title: string
  description: string
  difficulty: string
  category: string
  tags: string
}

// 路由
const router = useRouter()

// 状态
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(0)
const loading = ref(false)

// 筛选条件
const filter = ref({
  difficulty: '',
  category: '',
  search: ''
})

// 题目数据
const questions = ref<Question[]>([])

// 计算总页数
const totalPages = computed(() => {
  return Math.ceil(total.value / pageSize.value)
})

const fetchQuestions = async (start: number, end: number) => {
  loading.value = true
  try {
    const response = await api.get(`/questions/?start=${start}&end=${end}`)
    return response.data
  } catch (error) {
    console.error('Error fetching questions:', error)
    return []
  } finally {
    loading.value = false
  }
}

const fetchQuestionDetail = async (questionId: number) => {
  try {
    const response = await api.get(`/question/${questionId}`)
    return response.data
  } catch (error) {
    console.error('Error fetching question detail:', error)
    return null
  }
}

// 初始化数据
onMounted(async () => {
  await loadQuestions()
})

const loadQuestions = async () => {
  const start = (currentPage.value - 1) * pageSize.value + 1
  const end = currentPage.value * pageSize.value
  const fetchedQuestions = await fetchQuestions(start, end)
  
  // 转换为前端需要的格式
  questions.value = fetchedQuestions.map((q: any) => ({
    id: q.id,
    title: q.title,
    description: q.description || '',
    difficulty: q.difficulty,
    category: q.category,
    tags: q.tags || ''
  }))
  total.value = 100 // 假设总共有100道题
}

// 获取难度文本
const getDifficultyText = (difficulty: string) => {
  const map = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  }
  return map[difficulty as keyof typeof map] || difficulty
}

// 重置筛选条件
const resetFilter = () => {
  filter.value = {
    difficulty: '',
    category: '',
    search: ''
  }
  applyFilter()
}

// 应用筛选条件
const applyFilter = async () => {
  currentPage.value = 1
  await loadQuestions()
  console.log('应用筛选条件:', filter.value)
}

// 跳转到上传页面
const goToUploadPage = () => {
  router.push('/admin/questions/upload')
}

// 跳转到编辑页面
const goToEditPage = (question: Question) => {
  router.push(`/admin/questions/edit/${question.id}`)
}

// 查看题目
const viewQuestion = async (question: any) => {
  console.log('查看题目:', question)
  // 获取题目详情
  const detail = await fetchQuestionDetail(question.id)
  if (detail) {
    console.log('题目详情:', detail)
    // 这里可以实现查看题目详情的逻辑
  }
}

// 删除题目
const deleteQuestion = async (id: number) => {
  if (confirm('确定要删除这个题目吗？')) {
    loading.value = true
    try {
      await api.delete(`/questions/${id}`)
      questions.value = questions.value.filter(q => q.id !== id)
      total.value = questions.value.length
      console.log('删除题目成功:', id)
    } catch (error) {
      console.error('删除题目时发生错误:', error)
      alert('删除题目时发生错误，请重试')
    } finally {
      loading.value = false
    }
  }
}

// 页面变化时加载数据
const handlePageChange = async (page: number) => {
  currentPage.value = page
  await loadQuestions()
}
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.question-management {
  min-height: 100%;
  background: linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 32px;
}

.management-header {
  background: #ffffff;
  border-radius: 16px;
  padding: 24px 32px;
  margin-bottom: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.header-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.page-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.primary-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: linear-gradient(135deg, #374151 0%, #1f2937 100%);
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.primary-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
}

.btn-icon {
  width: 18px;
  height: 18px;
}

.management-content {
  background: #ffffff;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.filter-section {
  margin-bottom: 24px;
}

.filter-row {
  display: flex;
  gap: 16px;
  align-items: flex-end;
}

.filter-item {
  flex: 1;
}

.filter-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 8px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.filter-select,
.filter-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-size: 14px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.filter-select:focus,
.filter-input:focus {
  outline: none;
  border-color: #374151;
  box-shadow: 0 0 0 3px rgba(55, 65, 81, 0.1);
}

.filter-actions {
  display: flex;
  gap: 12px;
  align-self: flex-end;
}

.secondary-btn {
  padding: 10px 20px;
  background: rgba(0, 0, 0, 0.04);
  color: #1a1a2e;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.secondary-btn:hover {
  background: rgba(0, 0, 0, 0.08);
  border-color: rgba(0, 0, 0, 0.2);
}

.table-section {
  margin-bottom: 24px;
  overflow-x: auto;
}

.question-table {
  width: 100%;
  border-collapse: collapse;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.question-table th,
.question-table td {
  padding: 16px;
  text-align: left;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.question-table th {
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  background: rgba(0, 0, 0, 0.02);
}

.question-table td {
  font-size: 14px;
  color: #1a1a2e;
}

.question-title {
  max-width: 300px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.difficulty-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.difficulty-badge.easy {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.difficulty-badge.medium {
  background: rgba(245, 158, 11, 0.1);
  color: #f59e0b;
}

.difficulty-badge.hard {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.tag-list {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.tag {
  display: inline-block;
  padding: 2px 8px;
  background: rgba(55, 65, 81, 0.1);
  color: #374151;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.action-btn {
  padding: 6px 12px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.action-btn.view {
  background: rgba(55, 65, 81, 0.1);
  color: #374151;
  border-color: rgba(55, 65, 81, 0.3);
}

.action-btn.view:hover {
  background: rgba(55, 65, 81, 0.2);
}

.action-btn.edit {
  background: rgba(245, 158, 11, 0.1);
  color: #f59e0b;
  border-color: rgba(245, 158, 11, 0.3);
}

.action-btn.edit:hover {
  background: rgba(245, 158, 11, 0.2);
}

.action-btn.delete {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
  border-color: rgba(239, 68, 68, 0.3);
}

.action-btn.delete:hover {
  background: rgba(239, 68, 68, 0.2);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 40px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.empty-icon {
  width: 80px;
  height: 80px;
  margin-bottom: 24px;
  color: #9ca3af;
}

.empty-icon svg {
  width: 100%;
  height: 100%;
}

.empty-title {
  font-size: 24px;
  font-weight: 600;
  color: #1a1a2e;
  margin: 0 0 12px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.empty-desc {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.pagination-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
}

.pagination-info {
  font-size: 14px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.pagination-buttons {
  display: flex;
  gap: 8px;
}

.pagination-btn {
  padding: 8px 16px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.pagination-btn:hover:not(:disabled) {
  background: rgba(0, 0, 0, 0.04);
}

.pagination-btn.active {
  background: linear-gradient(135deg, #374151 0%, #1f2937 100%);
  color: #ffffff;
  border-color: #374151;
}

.pagination-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.dialog {
  background: #ffffff;
  border-radius: 16px;
  width: 95%;
  max-width: 900px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}

.dialog-header {
  padding: 24px 24px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.dialog-title {
  font-size: 20px;
  font-weight: 600;
  color: #1a1a2e;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.dialog-close {
  background: none;
  border: none;
  color: #6b7280;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.dialog-close:hover {
  background: rgba(0, 0, 0, 0.04);
  color: #1a1a2e;
}

.dialog-close svg {
  width: 20px;
  height: 20px;
}

.dialog-content {
  padding: 24px;
}

.form-group {
  margin-bottom: 20px;
}

.form-row {
  display: flex;
  gap: 16px;
}

.form-row .form-group {
  flex: 1;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 8px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-size: 14px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.form-textarea {
  resize: vertical;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #374151;
  box-shadow: 0 0 0 3px rgba(55, 65, 81, 0.1);
}

.dialog-footer {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 24px;
}

/* 多题目上传样式 */
.multiple-questions-container {
  max-height: 600px;
  overflow-y: auto;
  margin-bottom: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.question-item {
  flex: 1 1 calc(50% - 12px);
  min-width: 400px;
  margin-bottom: 0;
  padding: 24px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 12px;
  background: #f9fafb;
}

.question-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.question-item-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.remove-btn {
  background-color: #f56c6c;
  color: white;
  border: none;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.remove-btn:hover:not(:disabled) {
  background-color: #f78989;
  transform: translateY(-1px);
}

.remove-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.add-question-btn {
  margin-bottom: 24px;
  text-align: center;
}

.mode-toggle {
  font-size: 14px;
  color: #6b7280;
}

.mode-toggle input {
  margin-right: 6px;
}

@media (max-width: 768px) {
  .question-management {
    padding: 16px;
  }

  .management-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .filter-row {
    flex-direction: column;
    align-items: stretch;
  }

  .form-row {
    flex-direction: column;
  }

  .pagination-section {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }

  .pagination-buttons {
    justify-content: center;
  }
}
</style>

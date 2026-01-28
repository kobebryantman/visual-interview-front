<template>
  <div class="page-wrapper">
    <div class="question-edit">
      <div class="management-header">
        <div class="header-content">
          <h1 class="page-title">编辑题目</h1>
          <p class="page-subtitle">修改现有的面试题目</p>
        </div>
        <div class="header-actions">
          <button class="secondary-btn" @click="goBack">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            返回
          </button>
        </div>
      </div>

      <div v-if="loading" class="loading-container">
        <div class="loading-spinner"></div>
        <p class="loading-text">加载题目信息...</p>
      </div>

      <div v-else-if="!question" class="error-container">
        <p class="error-text">题目不存在或已被删除</p>
        <button class="primary-btn" @click="goBack">返回</button>
      </div>

      <div v-else class="edit-form-container">
        <div class="form-card">
          <form @submit.prevent="updateQuestion">
            <div class="form-group">
              <label class="form-label">题目</label>
              <input 
                v-model="form.title" 
                type="text" 
                class="form-input" 
                placeholder="输入题目" 
                required
              >
            </div>
            <div class="form-group">
              <label class="form-label">参考答案</label>
              <textarea 
                v-model="form.description" 
                class="form-textarea" 
                placeholder="输入参考答案" 
                rows="6"
                required
              ></textarea>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">难度</label>
                <select v-model="form.difficulty" class="form-select" required>
                  <option value="">选择难度</option>
                  <option value="easy">简单</option>
                  <option value="medium">中等</option>
                  <option value="hard">困难</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">分类</label>
                <input 
                  v-model="form.category" 
                  type="text" 
                  class="form-input" 
                  placeholder="输入分类" 
                  required
                >
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">标签</label>
              <input 
                v-model="form.tags" 
                type="text" 
                class="form-input" 
                placeholder="输入标签，用逗号分隔"
              >
            </div>
            <div class="form-actions">
              <button type="button" class="secondary-btn" @click="goBack">
                取消
              </button>
              <button type="submit" class="primary-btn" :disabled="submitting">
                {{ submitting ? '更新中...' : '更新' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { api } from '@/utils/user'

const router = useRouter()
const route = useRoute()
const loading = ref(true)
const submitting = ref(false)
const question = ref<any>(null)

const form = ref({
  title: '',
  description: '',
  difficulty: '',
  category: '',
  tags: ''
})

const loadQuestion = async () => {
  const questionId = route.params.id as string
  if (!questionId) {
    loading.value = false
    return
  }

  try {
    const response = await api.get(`/questions/${questionId}`)
    question.value = response.data
    
    // 填充表单数据
    form.value = {
      title: question.value.title,
      description: question.value.description,
      difficulty: question.value.difficulty,
      category: question.value.category,
      tags: question.value.tags ? question.value.tags.join(', ') : ''
    }
  } catch (error) {
    console.error('加载题目信息失败:', error)
    alert('加载题目信息失败，请重试')
  } finally {
    loading.value = false
  }
}

const updateQuestion = async () => {
  // 表单验证
  if (!form.value.title || !form.value.description || !form.value.difficulty || !form.value.category) {
    alert('请填写所有必填字段')
    return
  }
  
  submitting.value = true
  try {
    const questionId = question.value.id
    // 处理 tags 字段，如果为空则设置为空数组
    const tagsArray = form.value.tags ? form.value.tags.split(',').map((tag: string) => tag.trim()) : []
    
    // 更新题目
    await api.put(`/questions/${questionId}`, {
      title: form.value.title,
      description: form.value.description,
      difficulty: form.value.difficulty,
      category: form.value.category,
      tags: tagsArray
    })
    
    alert('题目更新成功！')
    goBack()
  } catch (error) {
    console.error('更新题目时发生错误:', error)
    alert('更新题目时发生错误，请重试')
  } finally {
    submitting.value = false
  }
}

const goBack = () => {
  router.push('/admin/questions')
}

// 组件挂载时加载题目信息
onMounted(() => {
  loadQuestion()
})
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.question-edit {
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

.primary-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
}

.primary-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.secondary-btn {
  display: flex;
  align-items: center;
  gap: 8px;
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

.btn-icon {
  width: 16px;
  height: 16px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400px;
  gap: 16px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  border-top: 4px solid #374151;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-text {
  font-size: 14px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.error-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 400px;
  gap: 16px;
}

.error-text {
  font-size: 16px;
  color: #ef4444;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.edit-form-container {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}

.form-card {
  background: #ffffff;
  border-radius: 16px;
  padding: 32px;
  width: 100%;
  max-width: 600px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.form-group {
  margin-bottom: 24px;
}

.form-row {
  display: flex;
  gap: 24px;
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
  padding: 12px 16px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  font-size: 14px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #374151;
  box-shadow: 0 0 0 3px rgba(55, 65, 81, 0.1);
}

.form-actions {
  display: flex;
  gap: 16px;
  justify-content: flex-end;
  margin-top: 32px;
}

@media (max-width: 768px) {
  .question-edit {
    padding: 16px;
  }

  .management-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .form-row {
    flex-direction: column;
  }

  .form-actions {
    flex-direction: column;
  }

  .form-actions button {
    width: 100%;
    justify-content: center;
  }
}
</style>
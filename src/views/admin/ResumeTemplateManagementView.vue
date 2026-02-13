<template>
  <div class="page-wrapper">
    <div class="resume-template-management">
      <div class="management-header">
        <div class="header-content">
          <h1 class="page-title">简历模板管理</h1>
          <p class="page-subtitle">上传和管理简历模板</p>
        </div>
        <div class="header-actions">
          <button class="primary-btn" @click="showUploadDialog = true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            上传模板
          </button>
        </div>
      </div>

      <div class="management-content">
        <div class="filter-section">
          <div class="filter-row">
            <div class="filter-item">
              <label class="filter-label">搜索</label>
              <input v-model="filter.search" type="text" class="filter-input" placeholder="搜索模板名称">
            </div>
            <div class="filter-actions">
              <button class="secondary-btn" @click="resetFilter">重置</button>
              <button class="primary-btn" @click="applyFilter">筛选</button>
            </div>
          </div>
        </div>

        <div class="table-section">
          <table class="template-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>模板名称</th>
                <th>模板 URL</th>
                <th>创建时间</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="template in templates" :key="template.id">
                <td>{{ template.id }}</td>
                <td>{{ template.name }}</td>
                <td>
                  <a :href="template.url" target="_blank" class="url-link">{{ template.url }}</a>
                </td>
                <td>{{ template.createdAt }}</td>
                <td>
                  <div class="action-buttons">
                    <button class="action-btn view" @click="viewTemplate(template)">
                      查看
                    </button>
                    <button class="action-btn edit" @click="editTemplate(template)">
                      编辑
                    </button>
                    <button class="action-btn delete" @click="deleteTemplate(template.id)">
                      删除
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          
          <div v-if="templates.length === 0" class="empty-state">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <h3 class="empty-title">暂无模板</h3>
            <p class="empty-desc">点击"上传模板"按钮添加新模板</p>
          </div>
        </div>

        <div class="pagination-section" v-if="templates.length > 0">
          <div class="pagination-info">
            显示 {{ (currentPage - 1) * pageSize + 1 }}-{{ Math.min(currentPage * pageSize, total) }} 条，共 {{ total }} 条
          </div>
          <div class="pagination-buttons">
            <button class="pagination-btn" :disabled="currentPage === 1" @click="currentPage--">
              上一页
            </button>
            <button 
              v-for="page in totalPages" 
              :key="page"
              class="pagination-btn" 
              :class="{ active: currentPage === page }"
              @click="currentPage = page"
            >
              {{ page }}
            </button>
            <button class="pagination-btn" :disabled="currentPage === totalPages" @click="currentPage++">
              下一页
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 上传模板对话框 -->
    <div v-if="showUploadDialog" class="dialog-overlay" @click="closeUploadDialog">
      <div class="dialog" @click.stop>
        <div class="dialog-header">
          <h2 class="dialog-title">{{ editingTemplate ? '编辑模板' : '上传模板' }}</h2>
          <button class="dialog-close" @click="closeUploadDialog">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="dialog-content">
          <form @submit.prevent="submitTemplate">
            <div class="form-group">
              <label class="form-label">模板名称</label>
              <input 
                v-model="form.name" 
                type="text" 
                class="form-input" 
                placeholder="输入模板名称" 
                required
              >
            </div>
            <div class="form-group">
              <label class="form-label">模板 URL</label>
              <input 
                v-model="form.url" 
                type="url" 
                class="form-input" 
                placeholder="输入模板 URL" 
                required
              >
            </div>
            <div class="form-group">
              <label class="form-label">模板代码</label>
              <textarea 
                v-model="form.code" 
                class="form-textarea" 
                placeholder="输入模板代码" 
                rows="10"
                required
              ></textarea>
            </div>
            <div class="dialog-footer">
              <button type="button" class="secondary-btn" @click="closeUploadDialog">
                取消
              </button>
              <button type="submit" class="primary-btn">
                {{ editingTemplate ? '更新' : '上传' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue"

interface Template {
  id: number
  name: string
  url: string
  code: string
  createdAt: string
}

// 状态
const showUploadDialog = ref(false)
const editingTemplate = ref<Template | null>(null)
const currentPage = ref(1)
const pageSize = ref(6)
const total = ref(0)

// 筛选条件
const filter = ref({
  search: ''
})

// 表单数据
const form = ref({
  name: '',
  url: '',
  code: ''
})

// 模拟模板数据
const templates = ref<Template[]>([
  {
    id: 1,
    name: '现代简约简历模板',
    url: 'https://example.com/templates/modern-simple',
    code: `<div class="resume">\n  <header>\n    <h1>{{ name }}</h1>\n    <p>{{ title }}</p>\n  </header>\n  <section class="experience">\n    <h2>工作经验</h2>\n    <div v-for="exp in experiences" :key="exp.id">\n      <h3>{{ exp.company }}</h3>\n      <p>{{ exp.position }}</p>\n      <p>{{ exp.date }}</p>\n      <p>{{ exp.description }}</p>\n    </div>\n  </section>\n</div>`,
    createdAt: '2024-01-01'
  },
  {
    id: 2,
    name: '专业技术简历模板',
    url: 'https://example.com/templates/technical',
    code: `<div class="resume technical">\n  <header>\n    <h1>{{ name }}</h1>\n    <p>{{ title }}</p>\n    <div class="skills">\n      <span v-for="skill in skills" :key="skill">{{ skill }}</span>\n    </div>\n  </header>\n  <section class="projects">\n    <h2>项目经验</h2>\n    <div v-for="project in projects" :key="project.id">\n      <h3>{{ project.name }}</h3>\n      <p>{{ project.description }}</p>\n      <p>{{ project.technologies }}</p>\n    </div>\n  </section>\n</div>`,
    createdAt: '2024-01-02'
  },
  {
    id: 3,
    name: '创意设计简历模板',
    url: 'https://example.com/templates/creative',
    code: `<div class="resume creative">\n  <header>\n    <div class="profile-image">{{ profileImage }}</div>\n    <h1>{{ name }}</h1>\n    <p>{{ title }}</p>\n  </header>\n  <section class="portfolio">\n    <h2>作品集</h2>\n    <div class="portfolio-items">\n      <div v-for="item in portfolio" :key="item.id">\n        <img :src="item.image" :alt="item.title">\n        <h3>{{ item.title }}</h3>\n        <p>{{ item.description }}</p>\n      </div>\n    </div>\n  </section>\n</div>`,
    createdAt: '2024-01-03'
  }
])

// 计算总页数
const totalPages = computed(() => {
  return Math.ceil(total.value / pageSize.value)
})

// 初始化数据
onMounted(() => {
  total.value = templates.value.length
})

// 重置筛选条件
const resetFilter = () => {
  filter.value = {
    search: ''
  }
  applyFilter()
}

// 应用筛选条件
const applyFilter = () => {
  // 这里可以实现实际的筛选逻辑
  console.log('应用筛选条件:', filter.value)
}

// 关闭上传对话框
const closeUploadDialog = () => {
  showUploadDialog.value = false
}

// 查看模板
const viewTemplate = (template: Template) => {
  console.log('查看模板:', template)
  // 这里可以实现查看模板详情的逻辑
}

// 编辑模板
const editTemplate = (template: Template) => {
  editingTemplate.value = template
  form.value = {
    name: template.name,
    url: template.url,
    code: template.code
  }
  showUploadDialog.value = true
}

// 删除模板
const deleteTemplate = (id: number) => {
  if (confirm('确定要删除这个模板吗？')) {
    templates.value = templates.value.filter(t => t.id !== id)
    total.value = templates.value.length
    console.log('删除模板:', id)
  }
}

// 提交模板
const submitTemplate = () => {
  if (editingTemplate.value) {
    // 更新模板
    const index = templates.value.findIndex(t => t.id === editingTemplate.value!.id)
    if (index !== -1 && templates.value[index]) {
      templates.value[index] = {
        id: templates.value[index].id,
        name: form.value.name,
        url: form.value.url,
        code: form.value.code,
        createdAt: templates.value[index].createdAt
      }
      console.log('更新模板:', form.value)
    }
  } else {
    // 新增模板
    const newTemplate: Template = {
      id: templates.value.length + 1,
      name: form.value.name,
      url: form.value.url,
      code: form.value.code,
      createdAt: new Date().toISOString().split('T')[0] || ''
    }
    templates.value.push(newTemplate)
    total.value = templates.value.length
    console.log('新增模板:', newTemplate)
  }
  closeUploadDialog()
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

.resume-template-management {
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

.filter-input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-size: 14px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.filter-input:focus {
  outline: none;
  border-color: #374151;
  box-shadow: 0 0 0 3px rgba(55, 65, 81, 0.1);
}

.filter-actions {
  display: flex;
  gap: 12px;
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

.template-table {
  width: 100%;
  border-collapse: collapse;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.template-table th,
.template-table td {
  padding: 16px;
  text-align: left;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.template-table th {
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  background: rgba(0, 0, 0, 0.02);
}

.template-table td {
  font-size: 14px;
  color: #1a1a2e;
}

.url-link {
  font-size: 14px;
  color: #374151;
  text-decoration: none;
  word-break: break-all;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.url-link:hover {
  text-decoration: underline;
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
  width: 90%;
  max-width: 800px;
  max-height: 80vh;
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

@media (max-width: 768px) {
  .resume-template-management {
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

  .template-table {
    font-size: 12px;
  }
  
  .template-table th,
  .template-table td {
    padding: 12px;
  }
  
  .action-buttons {
    flex-direction: column;
    gap: 4px;
  }
  
  .action-btn {
    font-size: 11px;
    padding: 4px 8px;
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

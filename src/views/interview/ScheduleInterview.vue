<template>
  <div class="schedule-interview">
    <header class="page-header">
      <h1 class="page-title">安排新面试</h1>
      <p class="page-subtitle">填写面试信息，创建新的面试安排</p>
    </header>

    <div class="schedule-content">
      <div class="form-section">
        <div class="form-card">
          <h2 class="card-title">基本信息</h2>
          
          <div class="form-group">
            <label class="form-label">候选人姓名 <span class="required">*</span></label>
            <input 
              v-model="formData.candidateName" 
              type="text" 
              class="form-input"
              placeholder="请输入候选人姓名"
            />
          </div>

          <div class="form-group">
            <label class="form-label">应聘职位 <span class="required">*</span></label>
            <input 
              v-model="formData.position" 
              type="text" 
              class="form-input"
              placeholder="请输入应聘职位"
            />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label class="form-label">面试日期 <span class="required">*</span></label>
              <input 
                v-model="formData.date" 
                type="date" 
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label class="form-label">面试时间 <span class="required">*</span></label>
              <input 
                v-model="formData.time" 
                type="time" 
                class="form-input"
              />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">面试时长（分钟）</label>
            <select v-model="formData.duration" class="form-select">
              <option value="30">30 分钟</option>
              <option value="45">45 分钟</option>
              <option value="60">60 分钟</option>
              <option value="90">90 分钟</option>
              <option value="120">120 分钟</option>
            </select>
          </div>
        </div>

        <div class="form-card">
          <h2 class="card-title">面试设置</h2>
          
          <div class="form-group">
            <label class="form-label">面试类型</label>
            <div class="radio-group">
              <label class="radio-label">
                <input 
                  v-model="formData.type" 
                  type="radio" 
                  value="technical"
                />
                <span>技术面试</span>
              </label>
              <label class="radio-label">
                <input 
                  v-model="formData.type" 
                  type="radio" 
                  value="hr"
                />
                <span>HR面试</span>
              </label>
              <label class="radio-label">
                <input 
                  v-model="formData.type" 
                  type="radio" 
                  value="comprehensive"
                />
                <span>综合面试</span>
              </label>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">面试官</label>
            <select v-model="formData.interviewer" class="form-select">
              <option value="">请选择面试官</option>
              <option value="1">张经理</option>
              <option value="2">李总监</option>
              <option value="3">王工程师</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">备注说明</label>
            <textarea 
              v-model="formData.notes" 
              class="form-textarea"
              placeholder="请输入备注信息（可选）"
              rows="4"
            ></textarea>
          </div>
        </div>
      </div>

      <div class="action-section">
        <div class="preview-card">
          <h3 class="preview-title">面试信息预览</h3>
          <div class="preview-content">
            <div class="preview-item">
              <span class="preview-label">候选人：</span>
              <span class="preview-value">{{ formData.candidateName || '未填写' }}</span>
            </div>
            <div class="preview-item">
              <span class="preview-label">职位：</span>
              <span class="preview-value">{{ formData.position || '未填写' }}</span>
            </div>
            <div class="preview-item">
              <span class="preview-label">时间：</span>
              <span class="preview-value">{{ formatDateTime() }}</span>
            </div>
            <div class="preview-item">
              <span class="preview-label">时长：</span>
              <span class="preview-value">{{ formData.duration }} 分钟</span>
            </div>
            <div class="preview-item">
              <span class="preview-label">类型：</span>
              <span class="preview-value">{{ getTypeLabel(formData.type) }}</span>
            </div>
          </div>
        </div>

        <div class="button-group">
          <button @click="goBack" class="btn-cancel">
            取消
          </button>
          <button @click="submitSchedule" class="btn-submit" :disabled="loading">
            {{ loading ? '创建中...' : '创建面试' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '@/utils/user';

const router = useRouter();
const loading = ref(false);

const formData = reactive({
  candidateName: '',
  position: '',
  date: '',
  time: '',
  duration: '60',
  type: 'technical',
  interviewer: '',
  notes: ''
});

const formatDateTime = () => {
  if (!formData.date || !formData.time) return '未填写';
  return `${formData.date} ${formData.time}`;
};

const getTypeLabel = (type: string) => {
  const typeMap: Record<string, string> = {
    'technical': '技术面试',
    'hr': 'HR面试',
    'comprehensive': '综合面试'
  };
  return typeMap[type] || '未选择';
};

const goBack = () => {
  router.push('/interview/dashboard');
};

const submitSchedule = async () => {
  if (!formData.candidateName || !formData.position || !formData.date || !formData.time) {
    alert('请填写所有必填项');
    return;
  }

  loading.value = true;
  try {
    const startTime = `${formData.date}T${formData.time}:00`;
    
    const response = await api.post('/visual-interview/schedule', {
      candidate_name: formData.candidateName,
      position: formData.position,
      start_time: startTime,
      duration: parseInt(formData.duration)
    });

    if (response.data) {
      alert(`面试创建成功！\n房间号：${response.data.room_id}`);
      router.push('/interview/dashboard');
    }
  } catch (error: any) {
    console.error('Failed to create schedule:', error);
    alert(error.response?.data?.detail || '创建面试失败');
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.schedule-interview {
  width: 100%;
  margin: 0;
}

.page-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 28px;
  font-weight: 600;
  color: #18181b;
  margin: 0 0 8px 0;
}

.page-subtitle {
  font-size: 14px;
  color: #71717a;
  margin: 0;
}

.schedule-content {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  border: 1px solid #f4f4f5;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #18181b;
  margin: 0 0 24px 0;
}

.form-group {
  margin-bottom: 20px;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 8px;
}

.required {
  color: #ef4444;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  font-size: 14px;
  color: #18181b;
  transition: all 0.2s;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: #a1a1aa;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.radio-group {
  display: flex;
  gap: 16px;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #374151;
}

.radio-label input[type="radio"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.action-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.preview-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  border: 1px solid #f4f4f5;
}

.preview-title {
  font-size: 14px;
  font-weight: 600;
  color: #71717a;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.preview-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.preview-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-bottom: 1px solid #f4f4f5;
}

.preview-item:last-child {
  border-bottom: none;
}

.preview-label {
  font-size: 13px;
  color: #71717a;
}

.preview-value {
  font-size: 13px;
  font-weight: 500;
  color: #18181b;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btn-cancel,
.btn-submit {
  width: 100%;
  padding: 14px 24px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.btn-cancel {
  background: white;
  border: 1px solid #e4e4e7;
  color: #71717a;
}

.btn-cancel:hover {
  background: #f4f4f5;
  color: #18181b;
}

.btn-submit {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  border: none;
  color: white;
}

.btn-submit:hover {
  background: linear-gradient(135deg, #4338ca, #6d28d9);
  transform: translateY(-1px);
}

@media (max-width: 1024px) {
  .schedule-content {
    grid-template-columns: 1fr;
  }
  
  .action-section {
    order: -1;
  }
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .radio-group {
    flex-direction: column;
    gap: 8px;
  }
}
</style>

<template>
  <div class="schedule-interview">
    <!-- 创建成功确认页面 -->
    <div v-if="createdSchedule" class="success-page">
      <div class="success-card">
        <div class="success-icon">✓</div>
        <h2 class="success-title">面试创建成功</h2>
        <p class="success-subtitle">请将房间码分享给面试者</p>

        <div class="room-code-box">
          <span class="room-code-label">房间码</span>
          <div class="room-code-row">
            <span class="room-code">{{ createdSchedule.room_id }}</span>
            <button @click="copyRoomCode" class="btn-copy">
              {{ copied ? '已复制' : '复制' }}
            </button>
          </div>
        </div>

        <div class="schedule-info">
          <div class="info-row">
            <span class="info-label">候选人</span>
            <span class="info-value">{{ createdSchedule.candidate_name }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">职位</span>
            <span class="info-value">{{ createdSchedule.position }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">时间</span>
            <span class="info-value">{{ formatScheduleTime(createdSchedule.start_time) }}</span>
          </div>
        </div>

        <div class="success-actions">
          <button @click="startNow" class="btn-start">
            立即开始
          </button>
          <button @click="goToDashboard" class="btn-done">
            完成
          </button>
        </div>
      </div>
    </div>

    <!-- 表单页面 -->
    <template v-else>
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
              <label class="form-label">备注说明</label>
              <textarea
                v-model="formData.notes"
                class="form-textarea"
                placeholder="请输入备注信息（可选）"
                rows="3"
              ></textarea>
            </div>
          </div>
        </div>

        <div class="action-section">
          <div class="preview-card">
            <h3 class="preview-title">面试信息预览</h3>
            <div class="preview-content">
              <div class="preview-item">
                <span class="preview-label">候选人</span>
                <span class="preview-value">{{ formData.candidateName || '-' }}</span>
              </div>
              <div class="preview-item">
                <span class="preview-label">职位</span>
                <span class="preview-value">{{ formData.position || '-' }}</span>
              </div>
              <div class="preview-item">
                <span class="preview-label">时间</span>
                <span class="preview-value">{{ formatDateTime() }}</span>
              </div>
              <div class="preview-item">
                <span class="preview-label">时长</span>
                <span class="preview-value">{{ formData.duration }} 分钟</span>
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
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { api } from '@/utils/user';
import { useUserStore } from '@/stores/api';

const router = useRouter();
const userStore = useUserStore();
const loading = ref(false);
const copied = ref(false);
const createdSchedule = ref<any>(null);

// 企业用户权限检查
const canCreateSchedule = computed(() => {
  return ['interviewer', 'admin'].includes(userStore.user?.role || '');
});

// 非企业用户重定向
onMounted(() => {
  if (!canCreateSchedule.value) {
    ElMessage.warning('您没有权限创建面试安排');
    router.push('/interview/dashboard');
  }
});

const formData = reactive({
  candidateName: '',
  position: '',
  date: '',
  time: '',
  duration: '60',
  type: 'technical',
  notes: ''
});

const formatDateTime = () => {
  if (!formData.date || !formData.time) return '未设置';
  return `${formData.date} ${formData.time}`;
};

const formatScheduleTime = (isoTime: string) => {
  if (!isoTime) return '-';
  const d = new Date(isoTime);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
};

const copyRoomCode = async () => {
  if (!createdSchedule.value?.room_id) return;
  try {
    await navigator.clipboard.writeText(createdSchedule.value.room_id);
    copied.value = true;
    ElMessage.success('房间码已复制');
    setTimeout(() => { copied.value = false; }, 2000);
  } catch {
    ElMessage.error('复制失败');
  }
};

const startNow = () => {
  if (createdSchedule.value?.room_id) {
    router.push(`/interview/room/${createdSchedule.value.room_id}`);
  }
};

const goToDashboard = () => {
  router.push('/interview/dashboard');
};

const goBack = () => {
  router.push('/interview/dashboard');
};

const submitSchedule = async () => {
  if (!formData.candidateName || !formData.position || !formData.date || !formData.time) {
    ElMessage.warning('请填写必填项');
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
      createdSchedule.value = response.data;
    }
  } catch (error: any) {
    console.error('Failed to create schedule:', error);
    ElMessage.error(error.response?.data?.detail || '创建面试失败');
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.schedule-interview {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
  box-sizing: border-box;
  overflow-x: hidden;
}

.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 22px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 4px 0;
}

.page-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

.schedule-content {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 20px;
  align-items: start;
}

.form-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.form-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  border: 1px solid #e5e7eb;
  min-width: 0;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 16px 0;
}

.form-group {
  margin-bottom: 16px;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 6px;
}

.required {
  color: #ef4444;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  color: #111827;
  transition: border-color 0.2s;
  font-family: inherit;
  box-sizing: border-box;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #111827;
  box-shadow: 0 0 0 2px rgba(17, 24, 39, 0.08);
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: #9ca3af;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.radio-group {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  font-size: 14px;
  color: #374151;
}

.radio-label input[type="radio"] {
  width: 16px;
  height: 16px;
  cursor: pointer;
  accent-color: #111827;
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

.action-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: sticky;
  top: 24px;
}

.preview-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  border: 1px solid #e5e7eb;
}

.preview-title {
  font-size: 13px;
  font-weight: 600;
  color: #6b7280;
  margin: 0 0 12px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.preview-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.preview-item {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  border-bottom: 1px solid #f3f4f6;
  min-width: 0;
}

.preview-item:last-child {
  border-bottom: none;
}

.preview-label {
  font-size: 13px;
  color: #6b7280;
}

.preview-value {
  font-size: 13px;
  font-weight: 500;
  color: #111827;
  text-align: right;
  word-break: break-all;
}

.button-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.btn-cancel,
.btn-submit {
  width: 100%;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}

.btn-cancel {
  background: white;
  border: 1px solid #d1d5db;
  color: #374151;
}

.btn-cancel:hover {
  background: #f9fafb;
  color: #111827;
}

.btn-submit {
  background: #111827;
  border: none;
  color: white;
}

.btn-submit:hover:not(:disabled) {
  background: #374151;
}

.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 900px) {
  .schedule-content {
    grid-template-columns: 1fr;
  }

  .action-section {
    order: -1;
    position: static;
  }
}

@media (max-width: 640px) {
  .schedule-interview {
    padding: 16px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .radio-group {
    flex-direction: column;
    gap: 8px;
  }
}

/* 成功确认页面 */
.success-page {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 60px;
}

.success-card {
  background: white;
  border-radius: 16px;
  padding: 40px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
  text-align: center;
  max-width: 400px;
  width: 100%;
}

.success-icon {
  width: 64px;
  height: 64px;
  background: #111827;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  margin: 0 auto 20px;
}

.success-title {
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0 0 4px 0;
}

.success-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 24px 0;
}

.room-code-box {
  background: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 16px 20px;
  margin-bottom: 20px;
}

.room-code-label {
  display: block;
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 8px;
}

.room-code-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.room-code {
  font-size: 24px;
  font-weight: 700;
  color: #111827;
  letter-spacing: 2px;
  font-family: monospace;
}

.btn-copy {
  padding: 8px 16px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 13px;
  color: #374151;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-copy:hover {
  background: #f3f4f6;
  color: #111827;
}

.schedule-info {
  text-align: left;
  margin-bottom: 24px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f3f4f6;
}

.info-row:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 13px;
  color: #6b7280;
}

.info-value {
  font-size: 13px;
  font-weight: 500;
  color: #111827;
}

.success-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.btn-start,
.btn-done {
  width: 100%;
  padding: 14px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  font-family: inherit;
}

.btn-start {
  background: #111827;
  border: none;
  color: white;
}

.btn-start:hover {
  background: #374151;
}

.btn-done {
  background: white;
  border: 1px solid #d1d5db;
  color: #374151;
}

.btn-done:hover {
  background: #f9fafb;
  color: #111827;
}
</style>

<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal-container" @click.stop>
      <!-- 头部 -->
      <div class="modal-header">
        <button class="btn-back" @click="$emit('close')">
          <span>←</span>
        </button>
        <div class="header-title">
          <h2>{{ isEditing ? '修改面试安排' : '安排新面试' }}</h2>
          <p>您可以管理职位、时间及参与者信息</p>
        </div>
        <div class="header-actions">
          <button class="btn-cancel" @click="$emit('close')">取消</button>
          <button class="btn-submit" @click="submit" :disabled="!isValid">
            {{ isEditing ? '保存修改' : '确认发布' }}
          </button>
        </div>
      </div>

      <!-- 内容 -->
      <div class="modal-body">
        <div class="form-grid">
          <!-- 左侧：职位与时间安排 -->
          <div class="form-section">
            <div class="section-header">
              <span class="icon">⏱</span>
              <h3>职位与时间安排</h3>
            </div>

            <div class="form-group">
              <label>招聘职位</label>
              <select v-model="form.position" class="form-select">
                <option value="">选择职位</option>
                <option value="资深后端开发工程师">资深后端开发工程师</option>
                <option value="前端开发工程师">前端开发工程师</option>
                <option value="产品经理">产品经理</option>
                <option value="UI设计师">UI设计师</option>
                <option value="测试工程师">测试工程师</option>
                <option value="运维工程师">运维工程师</option>
              </select>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>日期</label>
                <input v-model="form.date" type="date" class="form-input" />
              </div>
              <div class="form-group">
                <label>时间</label>
                <input v-model="form.time" type="time" class="form-input" />
              </div>
            </div>

            <div class="form-group">
              <label>面试时长</label>
              <div class="duration-options">
                <button 
                  v-for="d in [30, 45, 60, 90]" 
                  :key="d"
                  :class="['duration-btn', { active: form.duration === d }]"
                  @click="form.duration = d"
                >
                  {{ d }}分钟
                </button>
              </div>
            </div>
          </div>

          <!-- 右侧：简历附件 -->
          <div class="form-section">
            <div class="section-header">
              <span class="icon">📄</span>
              <h3>候选人简历附件</h3>
            </div>

            <div class="upload-area" @click="triggerUpload" @drop.prevent="handleDrop" @dragover.prevent>
              <input 
                ref="fileInput"
                type="file" 
                accept=".pdf,.doc,.docx"
                style="display: none"
                @change="handleFileChange"
              />
              <div v-if="!form.resumeFile" class="upload-placeholder">
                <div class="upload-icon">📤</div>
                <p class="upload-text">点击更新简历 PDF</p>
                <p class="upload-hint">更新后，面试官在房间内将看到最新版本</p>
              </div>
              <div v-else class="upload-file">
                <div class="file-icon">📄</div>
                <div class="file-info">
                  <p class="file-name">{{ form.resumeFile.name }}</p>
                  <p class="file-size">{{ formatFileSize(form.resumeFile.size) }}</p>
                </div>
                <button class="file-remove" @click.stop="removeFile">✕</button>
              </div>
            </div>
          </div>

          <!-- 左下：参与者详情 -->
          <div class="form-section">
            <div class="section-header">
              <span class="icon">👤</span>
              <h3>参与者详情</h3>
            </div>

            <div class="form-group">
              <label>应聘者姓名</label>
              <input v-model="form.candidateName" type="text" placeholder="姓名" class="form-input" />
            </div>

            <div class="form-group">
              <label>联系邮箱</label>
              <input v-model="form.candidateEmail" type="email" placeholder="邮箱地址" class="form-input" />
            </div>

            <div class="form-group">
              <label>面试标题（可选）</label>
              <input v-model="form.title" type="text" placeholder="例如：技术终面" class="form-input" />
            </div>

            <div class="form-group">
              <label>备注说明（可选）</label>
              <textarea v-model="form.description" placeholder="添加面试注意事项..." class="form-textarea" rows="3"></textarea>
            </div>
          </div>

          <!-- 右下：面试控制策略 -->
          <div class="form-section strategy">
            <div class="section-header">
              <h3>面试控制策略</h3>
            </div>

            <div class="strategy-list">
              <div class="strategy-item">
                <div class="strategy-info">
                  <span class="strategy-label">启用 AI 实时辅助</span>
                </div>
                <label class="toggle">
                  <input v-model="form.enableAI" type="checkbox" />
                  <span class="toggle-slider"></span>
                </label>
              </div>

              <div class="strategy-item">
                <div class="strategy-info">
                  <span class="strategy-label">允许共享演示屏幕</span>
                </div>
                <label class="toggle">
                  <input v-model="form.allowScreenShare" type="checkbox" />
                  <span class="toggle-slider"></span>
                </label>
              </div>

              <div class="strategy-item">
                <div class="strategy-info">
                  <span class="strategy-label">禁止录制</span>
                </div>
                <label class="toggle">
                  <input v-model="form.allowRecord" type="checkbox" />
                  <span class="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div class="meeting-link">
              <span class="link-label">面试链接</span>
              <div class="link-box">
                <span class="link-text">steel.ai/room/{{ generatedRoomId }}</span>
                <button class="btn-copy" @click="copyLink">
                  <span>🔗</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import type { Meeting } from './types';

const props = defineProps<{
  editingMeeting?: Meeting | null;
}>();

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'submit', data: any): void;
}>();

const fileInput = ref<HTMLInputElement>();
const isEditing = computed(() => !!props.editingMeeting);

// 生成房间号
const generatedRoomId = computed(() => {
  if (props.editingMeeting) {
    return props.editingMeeting.roomId;
  }
  return Math.random().toString(36).substring(2, 11).toUpperCase().replace(/(.{3})/g, '$1-').slice(0, 11);
});

const form = ref({
  position: '',
  date: '',
  time: '',
  duration: 60,
  candidateName: '',
  candidateEmail: '',
  title: '',
  description: '',
  resumeFile: null as File | null,
  enableAI: true,
  allowScreenShare: true,
  allowRecord: false,
});

const isValid = computed(() => {
  return form.value.position && 
         form.value.date && 
         form.value.time && 
         form.value.candidateName;
});

onMounted(() => {
  if (props.editingMeeting) {
    const m = props.editingMeeting;
    form.value.position = m.position || '';
    form.value.candidateName = m.candidateName || '';
    form.value.candidateEmail = m.candidateEmail || '';
    form.value.title = m.title || '';
    form.value.description = m.description || '';
    form.value.duration = m.duration;
    form.value.allowScreenShare = m.allowScreenShare;
    form.value.enableAI = m.enableAI;
    form.value.allowRecord = m.allowRecord;
    
    const startTime = new Date(m.startTime);
    const dateStr = startTime.toISOString().split('T')[0];
    form.value.date = dateStr || '';
    form.value.time = startTime.toTimeString().slice(0, 5);
  } else {
    // 设置默认日期为今天
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    form.value.date = todayStr || '';
    form.value.time = '10:00';
  }
});

const triggerUpload = () => {
  fileInput.value?.click();
};

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    form.value.resumeFile = target.files[0];
  }
};

const handleDrop = (e: DragEvent) => {
  if (e.dataTransfer?.files && e.dataTransfer.files[0]) {
    form.value.resumeFile = e.dataTransfer.files[0];
  }
};

const removeFile = () => {
  form.value.resumeFile = null;
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

const formatFileSize = (bytes: number) => {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
};

const copyLink = () => {
  const link = `steel.ai/room/${generatedRoomId.value}`;
  navigator.clipboard.writeText(link);
  // 可以添加 toast 提示
};

const submit = () => {
  if (!isValid.value) return;
  
  const dateTime = new Date(`${form.value.date}T${form.value.time}`);
  
  emit('submit', {
    ...form.value,
    roomId: generatedRoomId.value,
    startTime: dateTime.toISOString(),
  });
};
</script>

<style scoped>
.modal-overlay {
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
  padding: 20px;
}

.modal-container {
  background: white;
  border-radius: 20px;
  width: 100%;
  max-width: 900px;
  max-height: 90vh;
  overflow: hidden;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);
}

/* 头部 */
.modal-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  border-bottom: 1px solid #f4f4f5;
}

.btn-back {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: none;
  background: #f4f4f5;
  color: #71717a;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-back:hover {
  background: #e4e4e7;
  color: #18181b;
}

.header-title {
  flex: 1;
}

.header-title h2 {
  font-size: 18px;
  font-weight: 600;
  color: #18181b;
  margin: 0 0 4px 0;
}

.header-title p {
  font-size: 13px;
  color: #71717a;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.btn-cancel {
  padding: 10px 20px;
  background: transparent;
  border: none;
  color: #71717a;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 10px;
  transition: all 0.2s;
}

.btn-cancel:hover {
  background: #f4f4f5;
  color: #18181b;
}

.btn-submit {
  padding: 10px 24px;
  background: #18181b;
  color: white;
  border: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 10px;
  transition: all 0.2s;
}

.btn-submit:hover:not(:disabled) {
  background: #27272a;
}

.btn-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* 内容 */
.modal-body {
  padding: 24px;
  overflow-y: auto;
  max-height: calc(90vh - 80px);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-section {
  background: #fafafa;
  border-radius: 16px;
  padding: 20px;
  border: 1px solid #f4f4f5;
}

.form-section.strategy {
  background: #18181b;
  color: white;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
}

.section-header .icon {
  font-size: 16px;
}

.section-header h3 {
  font-size: 14px;
  font-weight: 600;
  color: #18181b;
  margin: 0;
}

.form-section.strategy .section-header h3 {
  color: white;
}

/* 表单元素 */
.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #71717a;
  margin-bottom: 6px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #e4e4e7;
  border-radius: 10px;
  font-size: 14px;
  color: #18181b;
  background: white;
  transition: all 0.2s;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  border-color: #18181b;
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

/* 时长选择 */
.duration-options {
  display: flex;
  gap: 8px;
}

.duration-btn {
  flex: 1;
  padding: 10px;
  background: white;
  border: 1px solid #e4e4e7;
  border-radius: 8px;
  font-size: 13px;
  color: #71717a;
  cursor: pointer;
  transition: all 0.2s;
}

.duration-btn:hover {
  border-color: #18181b;
  color: #18181b;
}

.duration-btn.active {
  background: #18181b;
  border-color: #18181b;
  color: white;
}

/* 文件上传 */
.upload-area {
  border: 2px dashed #e4e4e7;
  border-radius: 12px;
  padding: 32px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
}

.upload-area:hover {
  border-color: #18181b;
  background: #fafafa;
}

.upload-placeholder .upload-icon {
  font-size: 32px;
  margin-bottom: 12px;
}

.upload-text {
  font-size: 14px;
  color: #18181b;
  font-weight: 500;
  margin: 0 0 4px 0;
}

.upload-hint {
  font-size: 12px;
  color: #a1a1aa;
  margin: 0;
}

.upload-file {
  display: flex;
  align-items: center;
  gap: 12px;
  background: white;
  padding: 16px;
  border-radius: 10px;
  border: 1px solid #e4e4e7;
}

.file-icon {
  font-size: 24px;
}

.file-info {
  flex: 1;
  text-align: left;
}

.file-name {
  font-size: 14px;
  font-weight: 500;
  color: #18181b;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-size {
  font-size: 12px;
  color: #a1a1aa;
  margin: 0;
}

.file-remove {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  border: none;
  background: #fee2e2;
  color: #ef4444;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.file-remove:hover {
  background: #fecaca;
}

/* 策略列表 */
.strategy-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.strategy-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.strategy-label {
  font-size: 13px;
  color: #d4d4d8;
}

/* Toggle Switch */
.toggle {
  position: relative;
  width: 44px;
  height: 24px;
  cursor: pointer;
}

.toggle input {
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-slider {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: #3f3f46;
  border-radius: 24px;
  transition: 0.3s;
}

.toggle-slider:before {
  content: '';
  position: absolute;
  height: 18px;
  width: 18px;
  left: 3px;
  bottom: 3px;
  background: white;
  border-radius: 50%;
  transition: 0.3s;
}

.toggle input:checked + .toggle-slider {
  background: #22c55e;
}

.toggle input:checked + .toggle-slider:before {
  transform: translateX(20px);
}

/* 会议链接 */
.meeting-link {
  padding-top: 20px;
  border-top: 1px solid #3f3f46;
}

.link-label {
  display: block;
  font-size: 11px;
  color: #a1a1aa;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.link-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #27272a;
  padding: 12px 16px;
  border-radius: 10px;
}

.link-text {
  font-family: 'JetBrains Mono', monospace;
  font-size: 13px;
  color: #d4d4d8;
}

.btn-copy {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: none;
  background: #3f3f46;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-copy:hover {
  background: #52525b;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .modal-header {
    flex-wrap: wrap;
  }
  
  .header-actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>

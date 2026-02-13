<template>
  <div class="file-upload-container">
    <div 
      class="upload-area"
      :class="{ 'is-dragging': isDragging, 'has-file': file }"
      @dragover.prevent="handleDragOver"
      @dragleave.prevent="handleDragLeave"
      @drop.prevent="handleDrop"
      @click="handleClick"
    >
      <input 
        ref="fileInput"
        type="file"
        class="file-input"
        :accept="accept"
        @change="handleFileChange"
      />
      
      <div v-if="!file" class="upload-placeholder">
        <div class="upload-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
        </div>
        <div class="upload-text">
          <p class="upload-title">点击或拖拽文件到此处上传</p>
          <p class="upload-hint">{{ acceptText }}</p>
        </div>
      </div>
      
      <div v-else class="file-preview">
        <div class="file-info">
          <div class="file-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
              <polyline points="13 2 13 9 20 9"/>
            </svg>
          </div>
          <div class="file-details">
            <p class="file-name">{{ file.name }}</p>
            <p class="file-size">{{ formatFileSize(file.size) }}</p>
          </div>
        </div>
        
        <div v-if="uploadProgress > 0 && uploadProgress < 100" class="upload-progress">
          <div class="progress-bar">
            <div class="progress-fill" :style="{ width: uploadProgress + '%' }"></div>
          </div>
          <p class="progress-text">{{ uploadProgress }}%</p>
        </div>
        
        <div class="file-actions">
          <button class="action-btn remove-btn" @click.stop="handleRemove">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
          <button class="action-btn upload-btn" @click.stop="handleUpload" :disabled="isUploading">
            {{ isUploading ? '上传中...' : '上传' }}
          </button>
        </div>
      </div>
    </div>
    
    <div v-if="errorMessage" class="error-message">
      {{ errorMessage }}
    </div>
    
    <div v-if="successMessage" class="success-message">
      {{ successMessage }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { ElMessage } from 'element-plus';

interface Props {
  accept?: string;
  maxSize?: number;
  uploadUrl?: string;
}

const props = withDefaults(defineProps<Props>(), {
  accept: '*',
  maxSize: 10 * 1024 * 1024,
  uploadUrl: '/api/files/upload'
});

const emit = defineEmits<{
  'upload-success': [response: any];
  'upload-error': [error: any];
  'file-selected': [file: File];
}>();

const fileInput = ref<HTMLInputElement>();
const file = ref<File | null>(null);
const isDragging = ref(false);
const isUploading = ref(false);
const uploadProgress = ref(0);
const errorMessage = ref('');
const successMessage = ref('');

const acceptText = computed(() => {
  if (props.accept === '*') return '支持所有文件格式';
  return `支持格式: ${props.accept}`;
});

const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

const handleClick = () => {
  fileInput.value?.click();
};

const handleDragOver = () => {
  isDragging.value = true;
};

const handleDragLeave = () => {
  isDragging.value = false;
};

const handleDrop = (e: DragEvent) => {
  isDragging.value = false;
  const droppedFile = e.dataTransfer?.files[0];
  if (droppedFile) {
    validateAndSetFile(droppedFile);
  }
};

const handleFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement;
  const selectedFile = target.files?.[0];
  if (selectedFile) {
    validateAndSetFile(selectedFile);
  }
};

const validateAndSetFile = (selectedFile: File) => {
  errorMessage.value = '';
  successMessage.value = '';
  
  if (selectedFile.size > props.maxSize) {
    errorMessage.value = `文件大小不能超过 ${formatFileSize(props.maxSize)}`;
    return;
  }
  
  if (props.accept !== '*' && !selectedFile.type.match(props.accept.replace('*', ''))) {
    errorMessage.value = `不支持的文件类型: ${selectedFile.type}`;
    return;
  }
  
  file.value = selectedFile;
  emit('file-selected', selectedFile);
};

const handleRemove = () => {
  file.value = null;
  uploadProgress.value = 0;
  errorMessage.value = '';
  successMessage.value = '';
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

const handleUpload = async () => {
  if (!file.value || isUploading.value) return;
  
  isUploading.value = true;
  uploadProgress.value = 0;
  errorMessage.value = '';
  successMessage.value = '';
  
  const formData = new FormData();
  formData.append('file', file.value);
  
  try {
    const response = await fetch(props.uploadUrl, {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error(`上传失败: ${response.statusText}`);
    }
    
    const result = await response.json();
    uploadProgress.value = 100;
    successMessage.value = '文件上传成功！';
    emit('upload-success', result);
    ElMessage.success('文件上传成功！');
    
    setTimeout(() => {
      handleRemove();
    }, 2000);
  } catch (error) {
    console.error('上传失败:', error);
    errorMessage.value = '文件上传失败，请重试';
    emit('upload-error', error);
    ElMessage.error('文件上传失败');
  } finally {
    isUploading.value = false;
  }
};
</script>

<style scoped>
.file-upload-container {
  width: 100%;
  max-width: 600px;
  margin: 0 auto;
}

.upload-area {
  border: 2px dashed #dcdfe6;
  border-radius: 8px;
  padding: 40px 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: #fafafa;
  min-height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.upload-area:hover {
  border-color: #409eff;
  background-color: #f0f9ff;
}

.upload-area.is-dragging {
  border-color: #409eff;
  background-color: #e6f7ff;
  transform: scale(1.02);
}

.upload-area.has-file {
  padding: 20px;
  min-height: auto;
}

.file-input {
  display: none;
}

.upload-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.upload-icon {
  width: 64px;
  height: 64px;
  color: #909399;
  transition: color 0.3s ease;
}

.upload-area:hover .upload-icon {
  color: #409eff;
}

.upload-icon svg {
  width: 100%;
  height: 100%;
}

.upload-text {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.upload-title {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
  margin: 0;
}

.upload-hint {
  font-size: 14px;
  color: #909399;
  margin: 0;
}

.file-preview {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.file-info {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background-color: #f5f7fa;
  border-radius: 6px;
}

.file-icon {
  width: 48px;
  height: 48px;
  color: #409eff;
  flex-shrink: 0;
}

.file-icon svg {
  width: 100%;
  height: 100%;
}

.file-details {
  flex: 1;
  min-width: 0;
}

.file-name {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
  margin: 0 0 4px 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-size {
  font-size: 12px;
  color: #909399;
  margin: 0;
}

.upload-progress {
  display: flex;
  align-items: center;
  gap: 12px;
}

.progress-bar {
  flex: 1;
  height: 8px;
  background-color: #e4e7ed;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background-color: #409eff;
  transition: width 0.3s ease;
  border-radius: 4px;
}

.progress-text {
  font-size: 12px;
  color: #909399;
  min-width: 40px;
  text-align: right;
}

.file-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.remove-btn {
  background-color: #f5f7fa;
  color: #f56c6c;
  border: 1px solid #e4e7ed;
}

.remove-btn:hover {
  background-color: #fef0f0;
  border-color: #fbc4c4;
}

.remove-btn svg {
  width: 16px;
  height: 16px;
}

.upload-btn {
  background-color: #409eff;
  color: white;
  border: 1px solid #409eff;
}

.upload-btn:hover:not(:disabled) {
  background-color: #66b1ff;
  border-color: #66b1ff;
}

.upload-btn:disabled {
  background-color: #a0cfff;
  border-color: #a0cfff;
  cursor: not-allowed;
}

.error-message {
  margin-top: 12px;
  padding: 12px;
  background-color: #fef0f0;
  border: 1px solid #fbc4c4;
  border-radius: 6px;
  color: #f56c6c;
  font-size: 14px;
  text-align: center;
}

.success-message {
  margin-top: 12px;
  padding: 12px;
  background-color: #f0f9ff;
  border: 1px solid #b3d8ff;
  border-radius: 6px;
  color: #409eff;
  font-size: 14px;
  text-align: center;
}

@media (max-width: 768px) {
  .upload-area {
    padding: 30px 16px;
    min-height: 180px;
  }
  
  .upload-icon {
    width: 48px;
    height: 48px;
  }
  
  .upload-title {
    font-size: 14px;
  }
  
  .upload-hint {
    font-size: 12px;
  }
  
  .file-actions {
    flex-direction: column;
  }
  
  .action-btn {
    width: 100%;
  }
}
</style>

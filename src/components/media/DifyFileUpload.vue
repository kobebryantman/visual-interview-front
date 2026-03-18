<template>
  <div class="dify-file-upload-container">
    <button 
      class="upload-button"
      :class="{ 'is-loading': isUploading, 'has-file': selectedFile }"
      @click="handleClick"
      :disabled="isUploading"
    >
      <input 
        ref="fileInput"
        type="file"
        class="file-input"
        @change="handleFileChange"
      />
      
      <svg v-if="!isUploading && !selectedFile" class="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="17 8 12 3 7 8"/>
        <line x1="12" y1="3" x2="12" y2="15"/>
      </svg>
      
      <svg v-else-if="selectedFile" class="file-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
        <polyline points="13 2 13 9 20 9"/>
      </svg>
      
      <div v-else class="loading-spinner"></div>
    </button>
    
    <div v-if="selectedFile" class="file-info">
      <span class="file-name">{{ selectedFile.name }}</span>
      <button class="remove-button" @click="handleRemove">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { ElMessage } from 'element-plus';
import { useUserStore } from '@/stores/api';

const envUrl = import.meta.env.VITE_API_BASE_URL;
const API_BASE_URL = envUrl !== undefined ? envUrl : 'http://localhost:8000';

interface DifyFile {
  id: string;
  name: string;
  size: number;
  mime_type: string;
}

const userStore = useUserStore();

const emit = defineEmits<{
  'file-selected': [file: DifyFile];
}>();

const fileInput = ref<HTMLInputElement>();
const selectedFile = ref<DifyFile | null>(null);
const isUploading = ref(false);

const handleClick = () => {
  fileInput.value?.click();
};

const handleFileChange = async (e: Event) => {
  const target = e.target as HTMLInputElement;
  const file = target.files?.[0];
  
  if (file) {
    await uploadFile(file);
  }
};

const uploadFile = async (file: File) => {
  isUploading.value = true;

  const formData = new FormData();
  formData.append('file', file);

  const baseUrl = API_BASE_URL ? `${API_BASE_URL}/api` : '/api';
  try {
    const response = await fetch(`${baseUrl}/files/upload`, {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + userStore.token,
      },
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error(`上传失败: ${response.statusText}`);
    }
    
    const result = await response.json();
    
    selectedFile.value = {
      id: result.id,
      name: result.name || file.name,
      size: result.size || file.size,
      mime_type: result.mime_type || file.type || "application/octet-stream",
    };
    
    emit('file-selected', selectedFile.value);
    ElMessage.success('文件上传成功！');
    
  } catch (error) {
    console.error('上传失败:', error);
    ElMessage.error('文件上传失败');
  } finally {
    isUploading.value = false;
  }
};

const handleRemove = () => {
  selectedFile.value = null;
  if (fileInput.value) {
    fileInput.value.value = '';
  }
};

defineExpose({
  handleRemove,
  getSelectedFile: () => selectedFile.value,
});
</script>

<style scoped>
.dify-file-upload-container {
  display: flex;
  align-items: center;
  gap: 8px;
}

.upload-button {
  width: 35px;
  height: 35px;
  border-radius: 50%;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  position: relative;
}

.upload-button:hover:not(:disabled) {
  background: #f8fafc;
  border-color: #94a3b8;
}

.upload-button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.upload-button.has-file {
  border-color: #10b981;
  background: #ecfdf5;
}

.file-input {
  display: none;
}

.upload-icon,
.file-icon {
  width: 18px;
  height: 18px;
  color: #64748b;
}

.upload-button.has-file .file-icon {
  color: #10b981;
}

.loading-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid #e2e8f0;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.file-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
}

.file-name {
  font-size: 13px;
  color: #303133;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.remove-button {
  width: 20px;
  height: 20px;
  border: none;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ef4444;
  border-radius: 4px;
  transition: background 0.2s ease;
  flex-shrink: 0;
}

.remove-button:hover {
  background: #fef2f2;
}

.remove-button svg {
  width: 14px;
  height: 14px;
}

@media (max-width: 600px) {
  .file-name {
    font-size: 12px;
  }
}
</style>

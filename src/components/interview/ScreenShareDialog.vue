<template>
  <Teleport to="body">
    <div v-if="visible" class="screen-share-dialog-overlay" @click="close">
      <div class="screen-share-dialog" @click.stop>
        <!-- 对话框标题 -->
        <div class="dialog-header">
          <h3>🖥️ 开始屏幕共享</h3>
          <button @click="close" class="close-btn" title="关闭">
            ✕
          </button>
        </div>
        
        <!-- 对话框内容 -->
        <div class="dialog-content">
          <p class="dialog-description">
            请选择您要共享的内容类型
          </p>
          
          <!-- 共享选项 -->
          <div class="share-options">
            <!-- 共享整个屏幕 -->
            <div 
              @click="selectOption('screen')"
              class="share-option"
              :class="{ 'selected': selectedOption === 'screen' }"
            >
              <div class="option-icon screen-icon">
                🖥️
              </div>
              <div class="option-info">
                <h4>共享整个屏幕</h4>
                <p>共享您的整个显示器屏幕</p>
              </div>
              <div class="option-select">
                <div class="radio-button" :class="{ 'checked': selectedOption === 'screen' }">
                  <div v-if="selectedOption === 'screen'" class="radio-inner"></div>
                </div>
              </div>
            </div>
            
            <!-- 共享应用窗口 -->
            <div 
              @click="selectOption('window')"
              class="share-option"
              :class="{ 'selected': selectedOption === 'window' }"
            >
              <div class="option-icon window-icon">
                📱
              </div>
              <div class="option-info">
                <h4>共享应用窗口</h4>
                <p>仅共享特定应用程序的窗口</p>
              </div>
              <div class="option-select">
                <div class="radio-button" :class="{ 'checked': selectedOption === 'window' }">
                  <div v-if="selectedOption === 'window'" class="radio-inner"></div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 提示信息 -->
          <div class="dialog-tips">
            <div class="tip-item">
              <span class="tip-icon">💡</span>
              <span class="tip-text">屏幕共享期间，您的所有操作都会被对方看到</span>
            </div>
            <div class="tip-item">
              <span class="tip-icon">🔒</span>
              <span class="tip-text">请确保共享内容不包含敏感信息</span>
            </div>
            <div class="tip-item">
              <span class="tip-icon">⏹️</span>
              <span class="tip-text">点击控制栏中的屏幕共享按钮可停止共享</span>
            </div>
          </div>
        </div>
        
        <!-- 对话框底部 -->
        <div class="dialog-footer">
          <button @click="close" class="btn cancel-btn">
            取消
          </button>
          <button 
            @click="startScreenShare"
            :disabled="!selectedOption"
            class="btn start-btn"
          >
            开始共享
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue';

// Props
interface Props {
  visible: boolean;
}

const props = defineProps<Props>();

// Events
const emit = defineEmits<{
  (e: 'start-screen-share', type: 'screen' | 'window'): void;
  (e: 'cancel'): void;
}>();

// Refs
const selectedOption = ref<'screen' | 'window' | null>(null);

// 方法
const selectOption = (option: 'screen' | 'window') => {
  selectedOption.value = option;
};

const startScreenShare = () => {
  if (selectedOption.value) {
    emit('start-screen-share', selectedOption.value);
    close();
  }
};

const close = () => {
  emit('cancel');
};
</script>

<style scoped>
.screen-share-dialog-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.screen-share-dialog {
  background: white;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  width: 90%;
  max-width: 500px;
  max-height: 90vh;
  overflow: hidden;
  animation: slideUp 0.3s ease;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e9ecef;
  background: #f8f9fa;
}

.dialog-header h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  display: flex;
  align-items: center;
  gap: 8px;
}

.close-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  font-size: 16px;
  padding: 4px;
  border-radius: 4px;
  transition: all 0.3s ease;
  opacity: 0.6;
}

.close-btn:hover {
  opacity: 1;
  background: #e9ecef;
}

.dialog-content {
  padding: 24px;
}

.dialog-description {
  margin: 0 0 24px 0;
  font-size: 14px;
  color: #6c757d;
  line-height: 1.4;
}

.share-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.share-option {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.share-option:hover {
  border-color: #3498db;
  background: #f8f9fa;
  transform: translateY(-1px);
}

.share-option.selected {
  border-color: #3498db;
  background: #e3f2fd;
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
}

.option-icon {
  font-size: 32px;
  flex-shrink: 0;
}

.option-info {
  flex: 1;
  min-width: 0;
}

.option-info h4 {
  margin: 0 0 4px 0;
  font-size: 14px;
  font-weight: 600;
  color: #333333;
}

.option-info p {
  margin: 0;
  font-size: 12px;
  color: #868e96;
  line-height: 1.3;
}

.option-select {
  flex-shrink: 0;
}

.radio-button {
  width: 20px;
  height: 20px;
  border: 2px solid #adb5bd;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.radio-button.checked {
  border-color: #3498db;
  background: #3498db;
}

.radio-inner {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: white;
  animation: pulse 0.3s ease;
}

.dialog-tips {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 24px;
}

.tip-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 12px;
  line-height: 1.4;
}

.tip-item:last-child {
  margin-bottom: 0;
}

.tip-icon {
  font-size: 14px;
  flex-shrink: 0;
  margin-top: 1px;
}

.tip-text {
  color: #6c757d;
  flex: 1;
}

.dialog-footer {
  display: flex;
  gap: 12px;
  padding: 0 24px 24px 24px;
}

.btn {
  flex: 1;
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-btn {
  background: #f8f9fa;
  color: #333333;
  border: 1px solid #e9ecef;
}

.cancel-btn:hover {
  background: #e9ecef;
  transform: translateY(-1px);
}

.start-btn {
  background: #3498db;
  color: white;
}

.start-btn:hover:not(:disabled) {
  background: #2980b9;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.4);
}

.start-btn:disabled {
  background: #dee2e6;
  color: #adb5bd;
  cursor: not-allowed;
}

/* 动画 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  from {
    transform: scale(0.5);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .screen-share-dialog {
    width: 95%;
    max-width: 400px;
  }
  
  .dialog-header {
    padding: 16px 20px;
  }
  
  .dialog-header h3 {
    font-size: 14px;
  }
  
  .dialog-content {
    padding: 20px;
  }
  
  .dialog-description {
    font-size: 13px;
    margin-bottom: 20px;
  }
  
  .share-option {
    padding: 14px;
    gap: 12px;
  }
  
  .option-icon {
    font-size: 28px;
  }
  
  .option-info h4 {
    font-size: 13px;
  }
  
  .option-info p {
    font-size: 11px;
  }
  
  .dialog-tips {
    padding: 14px;
    margin-bottom: 20px;
  }
  
  .tip-item {
    font-size: 11px;
  }
  
  .dialog-footer {
    padding: 0 20px 20px 20px;
  }
  
  .btn {
    padding: 10px 20px;
    font-size: 13px;
  }
}

@media (max-width: 480px) {
  .share-option {
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
  }
  
  .option-select {
    align-self: flex-end;
    margin-top: 8px;
  }
}
</style>

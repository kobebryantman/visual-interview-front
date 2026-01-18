<template>
  <div class="agri-form-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-icon-wrapper">
          <svg class="header-icon" width="56" height="56" viewBox="0 0 24 24" fill="none">
            <g class="icon-animation">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#27AE60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2 17L12 22L22 17" stroke="#27AE60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="#27AE60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          </svg>
        </div>
        <div class="header-text">
          <h1 class="page-title">智慧农业信息采集系统</h1>
          <p class="page-subtitle">精准记录 · 科学种植 · 丰收保障</p>
        </div>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <div class="form-container">
        <!-- 基本信息区块 -->
        <div class="form-block">
          <div class="block-header">
            <div class="block-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#27AE60" stroke-width="2"/>
                <path d="M12 8V12L14 14" stroke="#27AE60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <h2 class="block-title">🌾 基本信息</h2>
          </div>
          
          <div class="form-grid">
            <div class="input-group">
              <label class="input-label">
                <svg class="label-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" stroke="#34495E" stroke-width="2"/>
                </svg>
                作物类型
              </label>
              <select v-model="formData.cropType" class="form-select" @focus="animateFocus" @blur="animateBlur">
                <option value="">请选择作物类型</option>
                <option value="wheat">🌾 小麦</option>
                <option value="rice">🌾 水稻</option>
                <option value="corn">🌽 玉米</option>
                <option value="soybean">🫘 大豆</option>
                <option value="cotton">🧵 棉花</option>
              </select>
            </div>

            <div class="input-group">
              <label class="input-label">
                <svg class="label-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M20 9v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9" stroke="#34495E" stroke-width="2"/>
                  <path d="M9 22V12h6v10" stroke="#34495E" stroke-width="2"/>
                  <path d="M2 10.6L12 2l10 8.6" stroke="#34495E" stroke-width="2"/>
                </svg>
                种植面积(亩)
              </label>
              <input 
                type="number" 
                v-model="formData.area" 
                placeholder="请输入种植面积" 
                class="form-input"
                @focus="animateFocus"
                @blur="animateBlur"
                min="0"
                step="0.1"
              />
            </div>

            <div class="input-group">
              <label class="input-label">
                <svg class="label-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="#34495E" stroke-width="2"/>
                  <line x1="16" y1="2" x2="16" y2="6" stroke="#34495E" stroke-width="2"/>
                  <line x1="8" y1="2" x2="8" y2="6" stroke="#34495E" stroke-width="2"/>
                  <line x1="3" y1="10" x2="21" y2="10" stroke="#34495E" stroke-width="2"/>
                </svg>
                种植日期
              </label>
              <input 
                type="date" 
                v-model="formData.plantDate" 
                class="form-input"
                @focus="animateFocus"
                @blur="animateBlur"
              />
            </div>

            <div class="input-group">
              <label class="input-label">
                <svg class="label-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="#34495E" stroke-width="2"/>
                  <line x1="16" y1="2" x2="16" y2="6" stroke="#34495E" stroke-width="2"/>
                  <line x1="8" y1="2" x2="8" y2="6" stroke="#34495E" stroke-width="2"/>
                  <line x1="3" y1="10" x2="21" y2="10" stroke="#34495E" stroke-width="2"/>
                </svg>
                预计收获日期
              </label>
              <input 
                type="date" 
                v-model="formData.harvestDate" 
                class="form-input"
                @focus="animateFocus"
                @blur="animateBlur"
              />
            </div>
          </div>
        </div>

        <!-- 生长环境区块 -->
        <div class="form-block">
          <div class="block-header">
            <div class="block-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" stroke="#3498DB" stroke-width="2"/>
              </svg>
            </div>
            <h2 class="block-title">🌡️ 生长环境</h2>
          </div>
          
          <div class="form-grid">
            <div class="input-group">
              <label class="input-label">
                <svg class="label-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" stroke="#34495E" stroke-width="2"/>
                  <circle cx="12" cy="13" r="4" stroke="#34495E" stroke-width="2"/>
                </svg>
                平均温度(°C)
              </label>
              <input 
                type="number" 
                step="0.1" 
                v-model="formData.temperature" 
                placeholder="请输入平均温度" 
                class="form-input"
                @focus="animateFocus"
                @blur="animateBlur"
              />
            </div>

            <div class="input-group">
              <label class="input-label">
                <svg class="label-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0L12 2.69z" stroke="#34495E" stroke-width="2"/>
                </svg>
                平均湿度(%)
              </label>
              <input 
                type="number" 
                v-model="formData.humidity" 
                placeholder="请输入平均湿度" 
                class="form-input"
                @focus="animateFocus"
                @blur="animateBlur"
                min="0"
                max="100"
              />
            </div>

            <div class="input-group">
              <label class="input-label">
                <svg class="label-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M16.17 8.94a4 4 0 1 1-5.66 5.66L12 20l3.54-3.54a4 4 0 0 1 0-5.66l-1.41-1.42z" stroke="#34495E" stroke-width="2"/>
                </svg>
                降雨量(mm)
              </label>
              <input 
                type="number" 
                step="0.1" 
                v-model="formData.rainfall" 
                placeholder="请输入降雨量" 
                class="form-input"
                @focus="animateFocus"
                @blur="animateBlur"
                min="0"
              />
            </div>

            <div class="input-group">
              <label class="input-label">
                <svg class="label-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M2 12h20M12 2v20" stroke="#34495E" stroke-width="2"/>
                </svg>
                土壤类型
              </label>
              <select v-model="formData.soilType" class="form-select" @focus="animateFocus" @blur="animateBlur">
                <option value="">请选择土壤类型</option>
                <option value="loam">🌱 壤土</option>
                <option value="clay">🟤 黏土</option>
                <option value="sand">🏖️ 砂土</option>
                <option value="silt">💨 粉土</option>
              </select>
            </div>
          </div>
        </div>

        <!-- 施肥情况区块 -->
        <div class="form-block">
          <div class="block-header">
            <div class="block-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" stroke="#E67E22" stroke-width="2"/>
                <circle cx="12" cy="7" r="4" stroke="#E67E22" stroke-width="2"/>
              </svg>
            </div>
            <h2 class="block-title">🧪 施肥情况</h2>
          </div>
          
          <div class="form-grid">
            <div class="input-group">
              <label class="input-label">
                <svg class="label-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="#34495E" stroke-width="2"/>
                </svg>
                肥料类型
              </label>
              <select v-model="formData.fertilizerType" class="form-select" @focus="animateFocus" @blur="animateBlur">
                <option value="">请选择肥料类型</option>
                <option value="organic">🌿 有机肥</option>
                <option value="chemical">⚗️ 化肥</option>
                <option value="mixed">🔄 混合肥</option>
              </select>
            </div>

            <div class="input-group">
              <label class="input-label">
                <svg class="label-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="#34495E" stroke-width="2"/>
                  <path d="M12 6v6l4 2" stroke="#34495E" stroke-width="2"/>
                </svg>
                施肥量(kg/亩)
              </label>
              <input 
                type="number" 
                step="0.1" 
                v-model="formData.fertilizerAmount" 
                placeholder="请输入施肥量" 
                class="form-input"
                @focus="animateFocus"
                @blur="animateBlur"
                min="0"
              />
            </div>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="action-panel">
          <button @click="resetForm" class="btn btn-secondary">
            <svg class="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" stroke="currentColor" stroke-width="2"/>
              <path d="M3 3v5h5" stroke="currentColor" stroke-width="2"/>
            </svg>
            重置表单
          </button>
          
          <button @click="submitForm" :disabled="!isFormValid" class="btn btn-primary">
            <svg class="btn-icon" width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" stroke="currentColor" stroke-width="2"/>
              <polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" stroke-width="2"/>
            </svg>
            {{ isSubmitting ? '提交中...' : '提交信息' }}
          </button>
        </div>
      </div>
    </div>

    <!-- 成功提示弹窗 -->
    <div v-if="showSuccessModal" class="modal-overlay" @click="closeModal">
      <div class="success-modal" @click.stop>
        <div class="success-icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="#27AE60" stroke-width="2"/>
            <path d="M9 12l2 2 4-4" stroke="#27AE60" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h3>提交成功！</h3>
        <p>农业信息已成功录入系统</p>
        <button @click="closeModal" class="btn btn-primary">确定</button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive, computed, onMounted } from 'vue';
import gsap from 'gsap';
import { api } from '@/utils/user';
import { log } from 'console';

// 表单数据类型
interface AgricultureFormData {
  cropType: string;
  area: string;
  plantDate: string;
  harvestDate: string;
  temperature: string;
  humidity: string;
  rainfall: string;
  soilType: string;
  fertilizerType: string;
  fertilizerAmount: string;
}

// 表单数据
const formData = reactive<AgricultureFormData>({
  cropType: '',
  area: '',
  plantDate: '',
  harvestDate: '',
  temperature: '',
  humidity: '',
  rainfall: '',
  soilType: '',
  fertilizerType: '',
  fertilizerAmount: ''
});

// 状态管理
const isSubmitting = ref(false);
const showSuccessModal = ref(false);

// 表单验证
const isFormValid = computed(() => {
  return formData.cropType && formData.area && formData.plantDate;
});

// 动画函数
const animateFocus = (event: Event) => {
  const element = event.target as HTMLElement;
  gsap.to(element, {
    scale: 1.02,
    duration: 0.3,
    ease: "power2.out"
  });
};

const animateBlur = (event: Event) => {
  const element = event.target as HTMLElement;
  gsap.to(element, {
    scale: 1,
    duration: 0.3,
    ease: "power2.out"
  });
};


// 重置表单
const resetForm = () => {
  Object.keys(formData).forEach(key => {
    formData[key as keyof AgricultureFormData] = '';
  });
  
  // 重置动画
  gsap.from('.form-input, .form-select', {
    scale: 0.95,
    duration: 0.3,
    stagger: 0.05,
    ease: "power2.out"
  });
};

// 提交表单
const submitForm = async () => {
  if (!isFormValid.value || isSubmitting.value) return;
  
  isSubmitting.value = true;
  
  try {
    // 构建提交数据
    const submitData = {
      cropType: formData.cropType,
      area: parseFloat(formData.area),
      plantDate: formData.plantDate,
      harvestDate: formData.harvestDate || null,
      temperature: formData.temperature ? parseFloat(formData.temperature) : null,
      humidity: formData.humidity ? parseInt(formData.humidity) : null,
      rainfall: formData.rainfall ? parseFloat(formData.rainfall) : null,
      soilType: formData.soilType || null,
      fertilizerType: formData.fertilizerType || null,
      fertilizerAmount: formData.fertilizerAmount ? parseFloat(formData.fertilizerAmount) : null
    };

    const response = await fetch('http://localhost:8080/agriculture/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(submitData)
    });

    // 处理响应
    if (response.ok) {
      const result = await response.json();
      if (result.code === 0) {
        showSuccessModal.value = true;
        gsap.to('.header-icon', {
          rotation: 360,
          scale: 1.1,
          duration: 0.8,
          ease: "back.out(1.7)"
        });
      } else {
        console.log(result);
        alert('提交失败：' + (result.msg || '服务器返回错误'));
      }
    } else {
      alert('HTTP错误：' + response.status + ' ' + response.statusText);
    }
  } catch (error) {
    console.error('提交错误:', error);
    alert('网络连接失败，请确保后端服务在 localhost:8080 正常运行');
  } finally {
    isSubmitting.value = false;
  }
};

// 关闭成功弹窗
const closeModal = () => {
  showSuccessModal.value = false;
  resetForm();
};
</script>

<style scoped>
.agri-form-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #94ffbf 0%, #ffffff 100%);
  padding: 20px;
}

.page-header {
  margin-bottom: 30px;
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background: rgba(255, 255, 255, 0.95);
  padding: 30px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.header-icon-wrapper {
  background: linear-gradient(135deg, #27AE60, #2ECC71);
  border-radius: 50%;
  padding: 15px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.header-icon {
  filter: drop-shadow(0 4px 8px rgba(39, 174, 96, 0.3));
}

.icon-animation path {
  animation: drawPath 2s ease-out forwards;
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
}

.icon-animation path:nth-child(2) { animation-delay: 0.3s; }
.icon-animation path:nth-child(3) { animation-delay: 0.6s; }

@keyframes drawPath {
  to { stroke-dashoffset: 0; }
}

.header-text {
  text-align: center;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  background: linear-gradient(135deg, #27AE60, #3498DB);
  -webkit-text-fill-color: transparent;
  margin-bottom: 8px;
}

.page-subtitle {
  font-size: 1.1rem;
  color: #7F8C8D;
  font-weight: 400;
}

.main-content {
  max-width: 1200px;
  margin: 0 auto;
}

.form-container {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

.form-block {
  margin-bottom: 40px;
  padding: 30px;
  background: #FFF;
  border-radius: 15px;
  border-left: 5px solid;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.form-block:nth-child(1) { border-left-color: #27AE60; }
.form-block:nth-child(2) { border-left-color: #3498DB; }
.form-block:nth-child(3) { border-left-color: #E67E22; }

.form-block:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.block-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
}

.block-icon {
  background: #F8F9FA;
  border-radius: 10px;
  padding: 10px;
}

.block-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #2C3E50;
  margin: 0;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 25px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: #34495E;
  font-size: 0.95rem;
}

.label-icon {
  color: #7F8C8D;
}

.form-input, .form-select {
  padding: 12px 16px;
  border: 2px solid #ECF0F1;
  border-radius: 10px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #FFF;
}

.form-input:focus, .form-select:focus {
  outline: none;
  border-color: #3498DB;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.1);
  transform: translateY(-2px);
}

.form-input:hover, .form-select:hover {
  border-color: #BDC3C7;
}

.action-panel {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 40px;
  padding-top: 30px;
  border-top: 2px solid #ECF0F1;
}

.btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px 30px;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 140px;
  justify-content: center;
}

.btn-primary {
  background: linear-gradient(135deg, #27AE60, #2ECC71);
  color: white;
  box-shadow: 0 5px 15px rgba(39, 174, 96, 0.3);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(39, 174, 96, 0.4);
}

.btn-secondary {
  background: #F8F9FA;
  color: #6C757D;
  border: 2px solid #DEE2E6;
}

.btn-secondary:hover {
  background: #E9ECEF;
  border-color: #ADB5BD;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none !important;
}

.btn-icon {
  flex-shrink: 0;
}

/* 成功弹窗样式 */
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
  backdrop-filter: blur(5px);
}

.success-modal {
  background: white;
  padding: 40px;
  border-radius: 20px;
  text-align: center;
  max-width: 400px;
  margin: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: modalSlideIn 0.5s ease-out;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: scale(0.7) translateY(-50px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.success-icon {
  margin-bottom: 20px;
}

.success-modal h3 {
  color: #27AE60;
  font-size: 1.5rem;
  margin-bottom: 10px;
}

.success-modal p {
  color: #7F8C8D;
  margin-bottom: 25px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .agri-form-page {
    padding: 10px;
  }
  
  .header-content {
    flex-direction: column;
    text-align: center;
    padding: 20px;
  }
  
  .page-title {
    font-size: 2rem;
  }
  
  .form-container {
    padding: 20px;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .action-panel {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 100%;
    max-width: 280px;
  }
}
</style>
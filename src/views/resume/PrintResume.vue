<template>
  <div class="print-resume-page">
    <!-- 调试信息面板 (打印时隐藏) -->
    <div class="debug-panel" v-if="debugMode">
      <h3>Debug Info</h3>
      <div><strong>Status:</strong> {{ status }}</div>
      <div><strong>Template ID:</strong> {{ route.query.id }}</div>
      <div><strong>Has Resume Data:</strong> {{ !!resumeData }}</div>
      <div><strong>Template URL:</strong> {{ templateUrl || 'None' }}</div>
      <div><strong>Error:</strong> {{ error || 'None' }}</div>
      <button @click="retry">Retry</button>
      <button @click="forcePrint">Force Print</button>
    </div>

    <div v-if="loading" class="loading-state">
      <div class="loading-content">
        <div class="spinner"></div>
        <p>{{ status }}</p>
      </div>
    </div>
    
    <div v-else-if="error" class="error-state">
      <div class="error-content">
        <p class="error-title">打印准备失败</p>
        <p class="error-msg">{{ error }}</p>
        <button class="retry-btn" @click="retry">重试</button>
      </div>
    </div>
    
    <div v-else class="resume-container">
      <RemoteTemplateLoader
        v-if="templateUrl && resumeData"
        :url="templateUrl"
        :info="resumeData"
        @vue:mounted="onTemplateMounted" 
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';
import { useRoute } from 'vue-router';
import { api } from '@/utils/user';
import RemoteTemplateLoader from '@/components/resume/ResumeGenerater/RemoteTemplateLoader.vue';
import type { ResumeInfo } from '@/components/resume/ResumeGenerater/types';

import { exportToPDF } from '@/utils/print';

const route = useRoute();
const loading = ref(true);
const error = ref<string | null>(null);
const templateUrl = ref<string | null>(null);
const resumeData = ref<ResumeInfo | null>(null);
const status = ref('初始化中...');
const debugMode = ref(true); // 默认开启调试模式以便排查

const init = async () => {
  try {
    loading.value = true;
    error.value = null;
    status.value = '正在读取简历数据...';
    
    // 1. 获取简历数据
    const dataStr = localStorage.getItem('print_resume_data');
    if (!dataStr) {
      throw new Error('localStorage 中未找到 print_resume_data');
    }
    try {
      resumeData.value = JSON.parse(dataStr);
      console.log('简历数据加载成功:', resumeData.value);
    } catch (e) {
      throw new Error('简历数据 JSON 解析失败');
    }

    // 2. 获取模板ID
    const templateId = route.query.id;
    if (!templateId) {
      throw new Error('URL 参数中未指定模板 ID (id)');
    }
    status.value = `正在获取模板信息 (ID: ${templateId})...`;

    // 3. 获取模板详情
    const res = await api.get(`/resume-templates/`);
    console.log('模板列表 API 响应:', res.data);
    
    const template = res.data?.find((t: any) => String(t.id) === String(templateId));
    
    if (template) {
      console.log('找到模板:', template);
      if (template.template_url) {
        templateUrl.value = template.template_url;
      } else {
        if (String(templateId) === '1') {
           status.value = '默认模板无远程地址，尝试加载本地备用...';
           throw new Error(`模板 ID ${templateId} (默认模板) 未配置远程 URL，无法通过远程加载器打印。请联系管理员配置模板 URL。`);
        }
        throw new Error(`模板 ID ${templateId} 未配置 template_url`);
      }
    } else {
      throw new Error(`未找到 ID 为 ${templateId} 的模板`);
    }

    status.value = '正在渲染模板...';
    
    // 4. 等待渲染
    waitForRender();

  } catch (e: any) {
    loading.value = false;
    error.value = e.message || '未知错误';
    console.error('打印初始化错误:', e);
  }
};

const waitForRender = (attempts = 0) => {
  if (attempts > 20) { // 10秒超时
    loading.value = false;
    error.value = '模板渲染超时。请检查控制台日志或网络连接。';
    return;
  }

  const container = document.querySelector('.remote-template-container');
  
  if (container) {
    status.value = '渲染完成，准备打印...';
    setTimeout(async () => {
      loading.value = false;
      await nextTick();
      setTimeout(async () => {
         try {
           const resumeName = localStorage.getItem('print_resume_filename') || 'resume';
           
           let target = document.querySelector('.resume-container') as HTMLElement;
           // 尝试获取最内层的简历根元素
           if (target) {
             const inner = target.querySelector('.remote-template-container');
             if (inner && inner.firstElementChild) {
                target = inner.firstElementChild as HTMLElement;
             }
           }
           
           if (!target) throw new Error('Cannot find resume element');
           
           await exportToPDF(target, `${resumeName}.pdf`);
         } catch (e) {
           console.error('自动导出失败', e);
           error.value = '自动导出失败，请重试';
         }
      }, 500);
    }, 1000);
  } else {
    status.value = `等待渲染中... (${attempts}/20)`;
    setTimeout(() => {
      waitForRender(attempts + 1);
    }, 500);
  }
};

const retry = () => {
  init();
};

const forcePrint = async () => {
  // window.print();
  try {
     const resumeName = localStorage.getItem('print_resume_filename') || 'resume';
     await exportToPDF(document.querySelector('.resume-container') as HTMLElement, `${resumeName}.pdf`);
  } catch (e) {
    console.error('强制导出失败', e);
  }
};

const onTemplateMounted = () => {
  console.log('RemoteTemplateLoader vnode mounted');
};

onMounted(() => {
  init();
});
</script>

<style>
/* 打印时隐藏非简历内容 */
@media print {
  @page {
    margin: 0;
  }
  
  body {
    margin: 0;
    padding: 0;
  }
  
  .print-resume-page {
    width: 100%;
    overflow: visible;
    padding: 0;
    background: white;
  }

  .debug-panel,
  .loading-state, 
  .error-state {
    display: none !important;
  }
  
  .resume-container {
    display: block !important;
  }
}

/* 屏幕显示样式 */
.print-resume-page {
  padding: 20px;
  min-height: 100vh;
  background: #f3f4f6;
  font-family: sans-serif;
}

.debug-panel {
  background: #333;
  color: #fff;
  padding: 15px;
  margin-bottom: 20px;
  border-radius: 8px;
  font-family: monospace;
}

.debug-panel h3 {
  margin-top: 0;
  border-bottom: 1px solid #555;
  padding-bottom: 5px;
}

.debug-panel button {
  margin-right: 10px;
  margin-top: 10px;
  cursor: pointer;
  padding: 5px 10px;
}

.loading-state, .error-state {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
}

.loading-content {
  text-align: center;
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin: 0 auto 15px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error-content {
  text-align: center;
  background: white;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  max-width: 500px;
}

.error-title {
  font-size: 18px;
  font-weight: bold;
  color: #ef4444;
  margin-bottom: 10px;
}

.error-msg {
  color: #4b5563;
  margin-bottom: 20px;
  word-break: break-all;
}

.retry-btn {
  background: #2563eb;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.retry-btn:hover {
  background: #1d4ed8;
}

.resume-container {
  background: white;
  box-shadow: 0 0 10px rgba(0,0,0,0.1);
  margin: 0 auto;
  min-height: 1123px; /* A4 height approx */
}
</style>
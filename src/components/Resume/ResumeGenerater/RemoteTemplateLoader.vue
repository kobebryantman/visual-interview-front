<template>
  <div class="remote-template-container">
    <component 
      :is="remoteComponent" 
      v-if="remoteComponent" 
      :info="info"
      v-bind="$attrs"
    />
    <div v-else-if="loading" class="loading-state">
      模板加载中...
    </div>
    <div v-else-if="error" class="error-state">
      <div class="error-content">
        <p>模板加载失败: {{ error }}</p>
        <div class="debug-info" v-if="info">
          <p>当前数据预览:</p>
          <pre>{{ JSON.stringify(info, null, 2) }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { shallowRef, watch, ref } from 'vue';
import * as Vue from 'vue';
import * as ElementPlus from 'element-plus';
import { loadModule } from 'vue3-sfc-loader/dist/vue3-sfc-loader.esm.js';
import type { ResumeInfo } from './types';

const props = defineProps<{
  url: string;
  info: ResumeInfo;
}>();
const remoteComponent = shallowRef<any>(null);
const loading = shallowRef(false);
const error = shallowRef<string | null>(null);

const options = {
  moduleCache: {
    vue: Vue,
    'element-plus': ElementPlus,
  },
  async getFile(url: string) {
    const res = await fetch(url);
    if (!res.ok) throw Object.assign(new Error(res.statusText + ' ' + url), { res });
    return {
      getContentData: (asBinary: boolean) => asBinary ? res.arrayBuffer() : res.text(),
    }
  },
  addStyle(textContent: string) {
    const style = document.createElement('style');
    style.textContent = textContent;
    const ref = document.head.getElementsByTagName('style')[0] || null;
    document.head.insertBefore(style, ref);
  },
};

watch(() => props.url, async (newUrl) => {
  if (newUrl) {
    // 处理URL可能包含的空白字符
    const cleanUrl = newUrl.trim();
    loading.value = true;
    error.value = null;
    remoteComponent.value = null;
    
    try {
      // 动态加载组件
      const component = await loadModule(cleanUrl, options);
      remoteComponent.value = component;
    } catch (e: any) {
      console.error("Failed to load remote template:", e);
      error.value = e.message || "Unknown error";
    } finally {
      loading.value = false;
    }
  }
}, { immediate: true });
</script>

<style scoped>
.remote-template-container {
  width: 100%;
  height: 100%;
}
.loading-state, .error-state {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  min-height: 200px;
  color: #666;
}
.error-state {
  color: #ff4d4f;
  flex-direction: column;
  text-align: center;
}
.error-content {
  max-width: 80%;
}
.debug-info {
  margin-top: 20px;
  text-align: left;
  background: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  overflow: auto;
  max-height: 200px;
  color: #333;
  font-size: 12px;
}
</style>

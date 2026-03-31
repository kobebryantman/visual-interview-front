<!-- ModuleCard.vue -->
<template>
  <div class="module-card" @click="handleClick">
    <div class="button-container">
      <button class="use-button">使用此模板</button>
    </div>

    <!-- 渲染实际模板组件 -->
    <div v-if="props.item.component" class="template-preview" @click.stop>
      <component
        :is="props.item.component"
        :info="mockInfo"
        class="preview-component"
      />
    </div>

    <!-- 回退到渐变背景 -->
    <div
      v-else-if="isGradient(props.item.image)"
      class="module-image gradient-bg"
      :style="{ background: props.item.image }"
    >
      <span class="gradient-title">{{ props.item.title }}</span>
    </div>
    <img v-else :src="props.item.image" :alt="props.item.title" class="module-image" />
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

export interface ModuleItem {
  id: number;
  title: string;
  image: string;
  component?: Component;
}

const props = defineProps<{
  item: ModuleItem;
}>();

const emit = defineEmits<{
  click: [item: ModuleItem];
}>();

const handleClick = () => emit("click", props.item);

const isGradient = (value: string) => {
  return value && (value.startsWith('linear-gradient') || value.startsWith('radial-gradient'));
};

// 用于预览的模拟数据
const mockInfo = {
  identity: {
    name: '张三',
    note: '高级前端开发工程师',
    contents: [
      { alt: '电话', text: '138-0000-0000' },
      { alt: '邮箱', text: 'zhangsan@email.com' },
      { alt: '城市', text: '北京市' }
    ]
  },
  sections: [
    {
      title: '工作经历',
      items: [
        {
          headers: ['公司名称', '2022.06 - 至今'],
          contents: [[['高级前端开发工程师', '负责前端架构设计与核心业务开发']]]
        },
        {
          headers: ['公司名称', '2020.03 - 2022.05'],
          contents: [[['前端开发工程师', '参与多个项目开发']]]
        }
      ]
    },
    {
      title: '技能特长',
      items: [
        {
          headers: [],
          contents: [[['Vue / React / TypeScript', 'Node.js / Python', '微服务架构']]]
        }
      ]
    }
  ]
};
</script>

<style scoped>
.module-card {
  position: relative;
  width: 300px;
  height: 420px;
  cursor: pointer;
  padding: 12px;
  border-radius: 8px;
  background-color: #dadada;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
  transition: all 0.2s ease;
  overflow: hidden;
}

.module-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.module-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: auto;
  border-radius: 4px;
}

.gradient-bg {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.gradient-title {
  color: rgb(255, 249, 249);
  font-size: 16px;
  font-weight: 600;
  text-shadow: 0 1px 3px rgba(0,0,0,0.3);
}

.button-container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  position: absolute;
  z-index: 10;
}

.use-button {
  z-index: 11;
  height: 50px;
  visibility: hidden;
  opacity: 0.9;
}

.module-card:hover .use-button {
  visibility: visible;
  background-color: rgba(188, 227, 255, 0.6);
  color: black;
  border: none;
  border-radius: 4px;
  padding: 8px 16px;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-top: 20px;
}

.template-preview {
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
  align-items: center;
  justify-content: center;
  padding: 12px;
  box-sizing: border-box;
}

/* 模板原始宽度210mm约等于793px，按比例缩放以适应卡片 */
.preview-component {
  width: 793px;
  height: auto;
  max-height: calc(100% - 24px);
  transform-origin: top left;
  /* 卡片内容区约276px (300-24padding)，793/276≈2.87，需要scale(0.35) */
  /* 但0.35 scale仍然会让内容偏小，考虑改为0.5 scale配合更宽的卡片 */
  transform: scale(0.35);
  opacity: 0.95;
  pointer-events: none;
  user-select: none;
}
</style>

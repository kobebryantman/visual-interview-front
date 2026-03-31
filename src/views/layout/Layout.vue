<template>
  <el-container class="app-container" >
    <TopBarVue />
     <div class="main-content-container">
      <el-aside class="side-bar">
        <SidebarVue />
      </el-aside>
      <el-main class="main-content" :class="{ 'full-screen': isFullScreenPage }">
        <router-view />
      </el-main>
     </div>
  </el-container>
</template>

<script lang="ts" setup>
import SidebarVue from '@/components/layout/Sidebar.vue'
import TopBarVue from '@/components/layout/TopBar.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isFullScreenPage = computed(() => {
  const fullScreenPaths = [
    '/ai-interview/mock',
    '/ai-interview/deepmock',
    '/ai-interview/deepmock/room'
  ]
  // Check if current path starts with any of the fullScreenPaths
  // Using exact match for now as per requirement, or startsWith if we want to cover sub-routes
  return fullScreenPaths.some(path => route.path === path || route.path.startsWith(path + '/'))
})
</script>

<style scoped>
.app-container{
  height: 100vh; /* 使用 vh 确保填满视口 */
  width: 100vw; /* 使用 vw 确保填满视口 */
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  background-color: #f8f8f8; /* Zinc-100 */
  overflow: hidden; /* 关键：防止整体页面出现滚动条 */
}
.main-content-container{
  display: flex;
  flex-direction: row;
  flex: 1;
  overflow: hidden; /* 确保子区域各自滚动 */
  box-sizing: border-box;
  width: 100%;
}
.side-bar{
  overflow-y: hidden;
  box-sizing: border-box;
  overflow-x: hidden;
  width: 240px; /* 默认宽度 */
  background: white;
  border-right: 1px solid #e4e4e7; /* Zinc-200 */
  box-sizing: border-box;
  transition: width 0.3s ease, transform 0.3s ease;
  z-index: 50;
  flex-shrink: 0; /* 防止被挤压 */
}
.main-content{
  flex: 1;
  padding: 24px 32px;
  overflow-y: auto; /* 只允许纵向滚动 */
  overflow-x: hidden; /* 禁止横向滚动 */
  background: #f8f8f8; /* Zinc-100 */
  min-width: 0; /* 关键：防止 flex 子项撑开父容器 */
  box-sizing: border-box;
  position: relative;
  width: 100%;
}

.main-content.full-screen {
  padding: 0;
  overflow: hidden;
}

.main-content :deep(.page-wrapper) {
  width: 100%;
  margin: 0;
  padding: 0; /* 移除内边距，交给 main-content 控制 */
  box-sizing: border-box;
  background: transparent;
  overflow: visible; /* 让滚动条由 main-content 接管 */
  height: auto; /* 高度自适应 */
}

.main-content.full-screen :deep(.page-wrapper) {
  height: 100%;
  overflow: hidden;
}

/* 响应式适配 */
@media (max-width: 1024px) {
  .side-bar {
    width: 200px;
  }
  .main-content {
    padding: 20px 24px;
  }
}

@media (max-width: 768px) {
  .main-content-container {
    position: relative;
  }
  
  .side-bar {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 240px;
    transform: translateX(-100%);
    box-shadow: 4px 0 12px rgba(0, 0, 0, 0.1);
  }
  
  /* 添加侧边栏激活态类名（需配合JS逻辑） */
  .side-bar.is-active {
    transform: translateX(0);
  }
  
  .main-content {
    padding: 16px;
    width: 100%;
  }
}
</style>

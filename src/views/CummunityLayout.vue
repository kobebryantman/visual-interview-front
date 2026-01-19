<template>
  <!-- 最外层布局容器：垂直排列（顶部 + 主内容） -->
  <el-container class="app-container">
    <!-- 顶部栏（可选） -->
    <!-- 主内容区：水平排列（侧边栏 + 主内容） -->
      <!-- 左侧边栏 -->
      <el-aside width="200px" class="side-bar">
        <CummunitySidebar /> <!-- 你的侧边栏组件 -->
      </el-aside>

      <!-- 右侧主内容 -->
      <el-main class="main-content">
        <router-view /> <!-- 动态渲染路由页面 -->
      </el-main>

  </el-container>
</template>

<script lang="ts" setup>
import { CummunitySidebar } from "@/components/index"
</script>

<style scoped>
/* 可根据需要添加自定义样式 */
.app-container{
  height: 98vh;
}
.side-bar{
  overflow-y: hidden;
  overflow-x: auto;
  width: 300px;
}
.main-content{
  height: 98vh;
}
</style>
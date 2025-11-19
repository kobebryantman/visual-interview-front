<template>
  <el-menu
    default-active="1"
    class="sidebar-menu"
    background-color="#fafbfc"         
    text-color="#495057"               
    active-text-color="#1976d2"        
    router                             
  >
    <!-- 一级菜单：首页 -->
    <el-menu-item index="/">
      <el-icon><House /></el-icon>
      <span>首页</span>
    </el-menu-item>

    <!-- 一级菜单：用户管理（含二级菜单） -->
    <el-sub-menu index="/user">
      <template #title>
        <el-icon><User /></el-icon>
        <span>用户管理</span>
      </template>
      <el-menu-item index="/user/list">用户列表</el-menu-item>
      <el-menu-item index="/user/roles">用户角色</el-menu-item>
      <el-menu-item index="/user/permissions">用户权限</el-menu-item>
    </el-sub-menu>

    <!-- 一级菜单：角色管理（含二级菜单） -->
    <el-sub-menu index="/roles">
      <template #title>
        <el-icon><UserFilled /></el-icon>
        <span>角色管理</span>
      </template>
      <el-menu-item index="/roles/list">角色列表</el-menu-item>
      <el-menu-item index="/roles/permissions">角色权限</el-menu-item>
    </el-sub-menu>

    <!-- 一级菜单：权限管理 -->
    <el-menu-item index="/permissions">
      <el-icon><Setting /></el-icon>
      <span>权限管理</span>
    </el-menu-item>

    <!-- 一级菜单：系统设置 -->
    <el-menu-item index="/settings">
      <el-icon><Tools /></el-icon>
      <span>系统设置</span>
    </el-menu-item>
  </el-menu>
</template>

<script lang="ts" setup>
// 引入 Element Plus 图标（确保你已安装 @element-plus/icons-vue 并全局注册）
import { House, User, UserFilled, Setting, Tools } from '@element-plus/icons-vue'
</script>

<style scoped>
/* ===== 侧边栏菜单容器样式 ===== */
.sidebar-menu {
  height: 100vh;             /* 侧边栏占满整个视口高度 */
  border-right: none;        /* 去掉右边框 */
}

/* ===== 一级和二级菜单项的 hover 效果 ===== */
.sidebar-menu :deep(.el-menu-item),
.sidebar-menu :deep(.el-sub-menu__title) {
  transition: all 0.2s ease-in-out; /* 平滑过渡动画 */
}

.sidebar-menu :deep(.el-menu-item:hover),
.sidebar-menu :deep(.el-sub-menu__title:hover) {
  background-color: #e3f2fd !important; /* hover 背景色（浅蓝） */
  color: #1976d2 !important;           /* hover 文字颜色（蓝色） */
}

/* ===== 激活的菜单项样式（当前路由高亮） ===== */
.sidebar-menu :deep(.el-menu-item.is-active),
.sidebar-menu :deep(.el-sub-menu.is-active > .el-sub-menu__title) {
  background-color: #e1f5fe !important; /* 激活项背景（更浅的蓝） */
  color: #0d47a1 !important;            /* 激活项文字（深蓝） */
}

/* ===== 二级菜单展开动画（Element Plus 默认自带，无需额外写） ===== */
/* 如果你想自定义二级菜单背景，可以添加如下（可选）： */
.sidebar-menu :deep(.el-menu-item-group__title) {
  padding: 0;
  background-color: transparent;
  color: #6c757d;
  font-size: 12px;
}

.sidebar-menu :deep(.el-sub-menu .el-menu-item) {
  background-color: #ffffff !important; /* 二级菜单项背景（纯白） */
  padding-left: 40px !important;        /* 二级菜单缩进，区别于一级 */
}

.sidebar-menu :deep(.el-sub-menu .el-menu-item:hover) {
  background-color: #f0f8ff !important; /* 二级菜单 hover 背景 */
}
</style>
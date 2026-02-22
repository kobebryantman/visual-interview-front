<template>
  <el-container class="admin-layout">
    <div class="admin-sidebar-wrapper">
      <AdminSidebarVue />
    </div>
    <el-main class="admin-main">
      <router-view />
    </el-main>
  </el-container>
</template>

<script lang="ts" setup>
import AdminSidebarVue from '@/components/layout/AdminSidebar.vue'
</script>

<style scoped>
.admin-layout {
  height: 100%;
  min-height: 100%;
  width: 100%;
  display: flex;
  flex-direction: row;
  background: #f8fafc;
}

.admin-sidebar-wrapper {
  width: 210px;
  height: 100%;
  overflow: hidden;
  border-right: 1px solid #e5e7eb;
  background: #ffffff;
}

.admin-main {
  flex: 1;
  height: 100%;
  padding: 16px 20px;
  overflow: auto;
  background: #f8fafc;
}
</style>

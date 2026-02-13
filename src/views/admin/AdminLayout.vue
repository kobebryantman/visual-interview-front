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
  height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: row;
}

.admin-sidebar-wrapper {
  width: 200px;
  height: 100%;
  border: 1px solid black;
  overflow-y: hidden;
  overflow-x: auto;
}

.admin-main {
  flex: 1;
  height: 100vh;
  border: 1px solid black;
  padding: 15px;
  overflow: hidden;
}
</style>

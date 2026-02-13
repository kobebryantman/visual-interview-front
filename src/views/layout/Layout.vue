<template>
  <el-container class="app-container">
    <TopBarVue />
     <div class="main-content-container">
      <el-aside width="200px" class="side-bar">
        <SidebarVue />
      </el-aside>
      <el-main class="main-content">
        <router-view />
      </el-main>
     </div>
  </el-container>
</template>

<script lang="ts" setup>
import SidebarVue from '@/components/layout/Sidebar.vue'
import TopBarVue from '@/components/layout/TopBar.vue'
</script>

<style scoped>
.app-container{
  height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
}
.main-content-container{
  display: flex;
  flex-direction: row;
  flex: 1;
  overflow: hidden;
}
.side-bar{
  overflow-y: auto;
  overflow-x: hidden;
  width: 200px;
  background: white;
  border-right: 1px solid #e4e4e7;
}
.main-content{
  flex: 1;
  padding: 24px 32px;
  overflow: auto;
  background: #fafafa;
}
</style>
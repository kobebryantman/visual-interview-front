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
import SidebarVue from '@/components/Sidebar.vue'
import TopBarVue from '@/components/TopBar.vue'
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
  border: 1px solid black;
  overflow-y: hidden;
  overflow-x: auto;
  width: 200px;
}
.main-content{
  flex: 1;
  border: 1px solid black;
  padding: 15px;
  overflow: hidden;
}
</style>
<template>
  <div class="app-container">
    <InterviewTopBar />
    <div class="main-content-container">
      <!-- <div class="side-bar">
        <Sidebar :menuItems="interviewMenuItems" />
      </div> -->
      <div class="main-content">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Sidebar from '@/components/Sidebar.vue';
import InterviewTopBar from '@/components/interview/InterviewTopBar.vue';

// 面试系统菜单数据
const interviewMenuItems = [
  {
    id: 1,
    label: "面试系统",
    path: "/interview",
    children: [
      { id: 11, label: "面试工作台", path: "/interview/dashboard" },
      { id: 12, label: "预定面试", path: "/interview/schedule" },
    ],
  },
  {
    id: 2,
    label: "返回主页",
    path: "/dashboard",
  },
];
</script>

<style scoped>
.app-container{
  height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  background: #f8fafc;
}
.main-content-container{
  display: flex;
  flex-direction: row;
  flex: 1;
  overflow: hidden;
}
.side-bar{
  overflow-y: hidden;
  overflow-x: auto;
  width: 200px;
  background: white;
  border-right: 1px solid rgba(0, 0, 0, 0.06);
}
.main-content{
  flex: 1;
  padding: 24px 32px;
  overflow: auto;
  background: #f8fafc;
}
</style>

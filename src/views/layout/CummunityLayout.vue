<template>
  <el-container class="app-container">
    <TopBarVue />
    <el-main class="main-content">
      <div class="content-wrapper">
        <div class="bg-decoration left-top">
          <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="200" r="150" stroke="#E4E4E7" stroke-width="1" stroke-dasharray="10 10" opacity="0.5"/>
            <circle cx="200" cy="200" r="100" stroke="#E4E4E7" stroke-width="1" opacity="0.5"/>
            <path d="M200 50V350M50 200H350" stroke="#E4E4E7" stroke-width="1" opacity="0.3"/>
          </svg>
        </div>
        
        <div class="bg-decoration right-bottom">
          <svg width="300" height="300" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="50" y="50" width="200" height="200" rx="20" stroke="#E4E4E7" stroke-width="1" opacity="0.5"/>
            <rect x="80" y="80" width="140" height="140" rx="10" stroke="#E4E4E7" stroke-width="1" stroke-dasharray="5 5" opacity="0.5"/>
          </svg>
        </div>

        <router-view />
      </div>
    </el-main>
  </el-container>
</template>

<script lang="ts" setup>
import { TopBarVue } from "@/components/index"
</script>

<style scoped>
.app-container {
  height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  background-color: #f8fafc;
  overflow: hidden;
  position: relative;
}

.main-content {
  flex: 1;
  padding: 0;
  overflow-y: auto;
  position: relative;
  z-index: 1;
}

.content-wrapper {
  width: 100%;
  margin: 0;
  padding: 24px;
  min-height: 100%;
  position: relative;
  box-sizing: border-box;
}

.bg-decoration {
  position: fixed;
  z-index: -1;
  pointer-events: none;
}

.left-top {
  top: -100px;
  left: -100px;
  transform: rotate(-15deg);
}

.right-bottom {
  bottom: -50px;
  right: -50px;
  transform: rotate(15deg);
}
</style>

<template>
  <div class="botton-box">
    <NavigationBarVue />
    <div class="content-area">
        
    </div>
    <div class="footer"></div>
  </div>
</template>
<script setup lang="ts">
import { NavigationBarVue, LoginVue } from "@/components";
import { useUserStore } from "@/stores/user";
const userStore = useUserStore();
console.log(userStore.token,userStore.isLoggedIn)
</script>
<style lang="css" scoped>
.botton-box{
    width: 100%;
    height: 2000px;
    overflow-y: auto;
}
/*
//整个滚动条 
.botton-box::-webkit-scrollbar {
  width: 8px;            
}

// 滚动条轨道（背景条）
.botton-box::-webkit-scrollbar-track {
  background: #f1f1f1;   
  border-radius: 4px;
}

//滚动条滑块（可拖动部分） 
.botton-box::-webkit-scrollbar-thumb {
  background: #c1c1c1;   
  border-radius: 4px;

//鼠标悬停时滑块颜色变深（可选） 
  &:hover {
    background: #a8a8a8;
  }
}
*/
</style>

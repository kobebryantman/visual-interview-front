<template>
  <div class="room-manager-page">
    <div class="page-header">
      <h1>面试房间管理</h1>
      <p>创建或加入面试房间，开始您的面试体验</p>
    </div>
    
    <div class="manager-container">
      <RoomManager @room-joined="onRoomJoined" @room-left="onRoomLeft" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import RoomManager from "@/components/interview/RoomManager.vue";
import type { RoomDetail } from "@/components/interview/RoomManager.vue";

const router = useRouter();

const onRoomJoined = async (room: RoomDetail) => {
  // 加入房间后跳转到房间页面
  router.push(`/interview/room/${room.room_id}`);
};

const onRoomLeft = async () => {
  // 如果离开房间，可以选择跳转回房间管理页面或其他页面
  // 当前保持在房间管理页面
};
</script>

<style scoped>
.room-manager-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-header h1 {
  font-size: 2.5rem;
  color: #2c3e50;
  margin-bottom: 10px;
}

.page-header p {
  font-size: 1.1rem;
  color: #7f8c8d;
}

.manager-container {
  width: 100%;
  max-width: 800px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}
</style>
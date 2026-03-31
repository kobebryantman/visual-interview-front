<template>
  <div class="interview-room">
    <!-- 中间：视频区域 -->
    <div class="center-panel">
      <!-- 视频区域组件 -->
      <VideoArea 
        :currentRoom="currentRoom" 
        :isRemoteScreenSharing="isRemoteScreenSharing" 
        :isCurrentUserScreenSharing="isCurrentUserScreenSharing"
        :remoteScreenSharerName="remoteScreenSharerName"
        :mediaStream="localStream"
        :remoteStreamEntries="remoteStreamEntries"
        :remoteStreamNames="remoteStreamNames"
        :screenShareStream="screenShareStream"
        :remoteScreenShareStream="remoteScreenShareStream"
        @watch-screen-share="watchScreenShare"
        @stop-watching-screen="stopWatchingScreen"
      />

      <!-- 控制栏组件 -->
      <ControlBar 
        :currentRoom="currentRoom" 
        :isRemoteScreenSharing="isRemoteScreenSharing" 
        :isCurrentUserScreenSharing="isCurrentUserScreenSharing"
        @toggle-audio="toggleAudio"
        @toggle-video="toggleVideo"
        @toggle-screen-share="toggleScreenShare"
        @end-meeting="endMeeting"
        @leave-meeting="disconnectMedia"
      />
    </div>

    <!-- 右侧：参与者列表和日志 -->
    <div class="right-panel">
      <!-- 参与者列表组件 -->
      <ParticipantsList 
        :currentRoom="currentRoom" 
        :participants="allParticipants"
      />

      <!-- 事件日志组件 -->
      <EventLog 
        :logs="logs" 
        :currentUserId="getCurrentUserId()"
        :currentUsername="currentUsername"
        @clear-logs="clearLogs"
        @send-message="sendMessage"
      />
    </div>

    <!-- 屏幕共享对话框 -->
    <ScreenShareDialog 
      :visible="showScreenShareDialog"
      @start-screen-share="startScreenShare"
      @cancel="cancelScreenShare"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useRoomManager } from "@/utils/roomManager";

import VideoArea from "@/components/interview/VideoArea.vue";
import ControlBar from "@/components/interview/ControlBar.vue";
import ParticipantsList from "@/components/interview/ParticipantsList.vue";
import EventLog from "@/components/interview/EventLog.vue";
import ScreenShareDialog from "@/components/interview/ScreenShareDialog.vue";

const route = useRoute();
const router = useRouter();

const roomManager = useRoomManager(
  import.meta.env.VITE_MEDIASOUP_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'),
  router
);

const {
  currentRoom,
  currentUsername,
  currentUserId,
  localStream,
  remoteStreams,
  remoteStreamEntries,
  remoteStreamNames,
  screenShareStream,
  remoteScreenShareStream,
  showScreenShareDialog,
  logs,
  isCurrentUserScreenSharing,
  isRemoteScreenSharing,
  remoteScreenSharerName,
  allParticipants,
  clearLogs,
  sendMessage,
  toggleAudio,
  toggleVideo,
  toggleScreenShare,
  startScreenShare,
  stopScreenShare,
  cancelScreenShare,
  endMeeting,
  disconnectMedia,
  enterRoom,
  dispose,
} = roomManager;

const getCurrentUserId = (): number => {
  return currentUserId.value;
};

const watchScreenShare = () => {
  roomManager.addLog("开始观看屏幕共享", "info");
};

const stopWatchingScreen = () => {
  roomManager.addLog("停止观看屏幕共享", "info");
};

watch(() => route.params.id, async (newId) => {
  if (newId) {
    await dispose();
    await enterRoom(newId as string);
  }
});

onMounted(async () => {
  roomManager.addLog("面试房间页面已加载", "info");
  await enterRoom(route.params.id as string);
});

onUnmounted(async () => {
  await dispose();
});
</script>

<style scoped>
.interview-room {
  display: flex;
  height: 100%;
  background-color: #f5f7fa;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  padding: 16px;
  box-sizing: border-box;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: row;
  gap: 16px;
  max-width: 100%;
}

.panel {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin: auto;
  width: 100%;
  text-align: center;
}

.center-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 0;
}

.right-panel {
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding-left: 16px;
  flex-shrink: 0;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .right-panel {
    width: 280px;
    padding-left: 12px;
  }
}

@media (max-width: 1024px) {
  .interview-room {
    flex-direction: column;
    padding: 12px;
  }
  
  .main-content {
    flex-direction: column;
  }
  
  .center-panel {
    order: 1;
  }
  
  .right-panel {
    order: 2;
    width: 100%;
    padding-left: 0;
    max-height: 400px;
    flex-direction: row;
  }
  
  .right-panel > * {
    flex: 1;
    min-width: 200px;
  }
}

@media (max-width: 768px) {
  .interview-room {
    padding: 8px;
  }
  
  .main-content {
    gap: 12px;
  }
  
  .panel {
    padding: 20px;
    margin: 20px auto;
  }
  
  .center-panel {
    gap: 12px;
  }
  
  .right-panel {
    flex-direction: column;
    max-height: 350px;
  }
  
  .right-panel > * {
    min-width: 100%;
  }
}

@media (max-width: 480px) {
  .interview-room {
    padding: 4px;
  }
  
  .panel {
    padding: 16px;
    margin: 16px auto;
  }
  
  .right-panel {
    max-height: 300px;
  }
}
</style>

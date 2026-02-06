<template>
  <div class="control-bar-container">
    <div class="control-bar-content">
      <!-- 左侧：设备控制 -->
      <div class="control-group">
        <!-- 麦克风控制 -->
        <el-button @click="toggleAudio" :type="hasAudio ? 'primary' : 'default'" size="small">
          <template #icon>
            <component :is="hasAudio ? 'Microphone' : 'Mute'" />
          </template>
          麦克风
        </el-button>

        <!-- 摄像头控制 -->
        <el-button @click="toggleVideo" :type="hasVideo ? 'primary' : 'default'" size="small">
          <template #icon>
            <component :is="hasVideo ? 'VideoCamera' : 'VideoCameraFilled'" />
          </template>
          摄像头
        </el-button>

        <!-- 屏幕共享控制 -->
        <el-button
          @click="toggleScreenShare"
          :type="isCurrentUserScreenSharing ? 'primary' : 'default'"
          size="small"
        >
          <template #icon>
            <Monitor />
          </template>
          屏幕共享
        </el-button>

        <!-- 设备选择 -->
        <el-dropdown trigger="click" @command="handleDeviceCommand">
          <el-button size="small">
            <template #icon>
              <Setting />
            </template>
            设备
          </el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item divided>
                <template #title>
                  <span class="text-xs text-gray-500">麦克风</span>
                </template>
              </el-dropdown-item>
              <el-dropdown-item
                v-for="device in audioDevices"
                :key="device.deviceId"
                :command="{ type: 'audio', deviceId: device.deviceId }"
                :disabled="selectedAudioDevice === device.deviceId"
              >
                <span class="text-xs">{{ device.label || "默认麦克风" }}</span>
              </el-dropdown-item>
              <el-dropdown-item divided>
                <template #title>
                  <span class="text-xs text-gray-500">摄像头</span>
                </template>
              </el-dropdown-item>
              <el-dropdown-item
                v-for="device in videoDevices"
                :key="device.deviceId"
                :command="{ type: 'video', deviceId: device.deviceId }"
                :disabled="selectedVideoDevice === device.deviceId"
              >
                <span class="text-xs">{{ device.label || "默认摄像头" }}</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>

      <!-- 右侧：会议控制 -->
      <div class="control-group">
        <!-- 聊天控制 -->
        <el-button @click="toggleChat" :type="showChat ? 'primary' : 'default'" size="small">
          <template #icon>
            <ChatDotRound />
          </template>
          聊天
        </el-button>

        <!-- 参与者列表控制 -->
        <el-button
          @click="toggleParticipants"
          :type="showParticipants ? 'primary' : 'default'"
          size="small"
        >
          <template #icon>
            <UserFilled />
          </template>
          参与者
        </el-button>

        <!-- 离开会议 -->
        <el-button @click="leaveMeeting" type="info" size="small">
          <template #icon>
            <ArrowRight />
          </template>
          离开
        </el-button>

        <!-- 结束会议（仅主持人） -->
        <el-button v-if="currentRoom?.is_host" @click="endMeeting" type="danger" size="small">
          <template #icon>
            <Close />
          </template>
          结束会议
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from "vue";
import { mediaService } from "./MediaService";
import type { RoomDetail } from "./types";
import {
  Microphone,
  Mute,
  VideoCamera,
  VideoCameraFilled,
  Monitor,
  Setting,
  ChatDotRound,
  UserFilled,
  ArrowRight,
  Close,
} from "@element-plus/icons-vue";

// Props
interface Props {
  currentRoom: RoomDetail | null;
  isRemoteScreenSharing: boolean;
  isCurrentUserScreenSharing: boolean;
}

const props = defineProps<Props>();

// Events
const emit = defineEmits<{
  (e: "toggle-audio"): void;
  (e: "toggle-video"): void;
  (e: "toggle-screen-share"): void;
  (e: "end-meeting"): void;
  (e: "leave-meeting"): void;
  (e: "toggle-chat"): void;
  (e: "toggle-participants"): void;
}>();

// Refs
const showChat = ref(true);
const showParticipants = ref(true);

// 设备列表
const audioDevices = ref<MediaDeviceInfo[]>([]);
const videoDevices = ref<MediaDeviceInfo[]>([]);
const selectedAudioDevice = ref<string>("");
const selectedVideoDevice = ref<string>("");

// 计算属性
const hasAudio = computed(() => mediaService.hasAudio());
const hasVideo = computed(() => mediaService.hasVideo());

// 方法
const toggleAudio = () => {
  mediaService.toggleAudio();
  emit("toggle-audio");
};

const toggleVideo = () => {
  mediaService.toggleVideo();
  emit("toggle-video");
};

const toggleScreenShare = () => {
  emit("toggle-screen-share");
};

const toggleChat = () => {
  showChat.value = !showChat.value;
  emit("toggle-chat");
};

const toggleParticipants = () => {
  showParticipants.value = !showParticipants.value;
  emit("toggle-participants");
};

const leaveMeeting = () => {
  emit("leave-meeting");
};

const endMeeting = () => {
  emit("end-meeting");
};

const loadDevices = async () => {
  try {
    const devices = await mediaService.getAvailableDevices();
    audioDevices.value = devices.audio;
    videoDevices.value = devices.video;
  } catch (error) {
    console.error("加载设备列表失败:", error);
  }
};

const handleDeviceCommand = (command: { type: "audio" | "video"; deviceId: string }) => {
  if (command.type === "audio") {
    selectedAudioDevice.value = command.deviceId;
    mediaService.switchDevice("audio", command.deviceId);
  } else if (command.type === "video") {
    selectedVideoDevice.value = command.deviceId;
    mediaService.switchDevice("video", command.deviceId);
  }
};

// 生命周期
onMounted(() => {
  loadDevices();
});
</script>

<style scoped>
/* 控制栏容器 */
.control-bar-container {
  background: #ffffff;
  border-radius: 8px;
  border: 1px solid #e4e7ed;
  padding: 8px 12px;
  margin: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

/* 控制栏内容 */
.control-bar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

/* 按钮组 */
.control-group {
  display: flex;
  align-items: center;
  gap: 4px;
}

/* 自定义按钮样式 */
:deep(.el-button) {
  font-size: 12px;
  padding: 6px 12px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

:deep(.el-button:hover) {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

:deep(.el-button--primary) {
  background-color: #409eff;
  border-color: #409eff;
}

:deep(.el-button--primary:hover) {
  background-color: #66b1ff;
  border-color: #66b1ff;
}

:deep(.el-button--danger) {
  background-color: #f56c6c;
  border-color: #f56c6c;
}

:deep(.el-button--danger:hover) {
  background-color: #f78989;
  border-color: #f78989;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .control-bar-content {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 4px;
  }

  .control-bar-content::-webkit-scrollbar {
    height: 4px;
  }

  .control-bar-content::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 2px;
  }

  .control-bar-content::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 2px;
  }

  .control-bar-content::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }
}
</style>

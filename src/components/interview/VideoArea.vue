<template>
  <div class="video-area">
    <!-- 远程屏幕共享（全屏显示） -->
    <div v-if="isRemoteScreenSharing" class="screen-share-container">
      <div class="screen-share-label">
        <span>🖥️ {{ remoteScreenSharerName }} 正在屏幕共享</span>
        <button @click="$emit('stop-watching-screen')" class="close-screen-btn" title="停止查看屏幕共享">
          ✕
        </button>
      </div>
      <div class="screen-share-content">
        <video 
          ref="remoteScreenVideo" 
          :srcObject="remoteScreenShareStream"
          autoplay 
          playsinline 
          class="screen-share-video"
          @click="$emit('watch-screen-share')"
        ></video>
      </div>
    </div>

    <!-- 多人视频网格 -->
    <div v-else class="video-grid" :class="`grid-${Math.min(remoteStreamEntries.length + 1, 4)}`">
      <!-- 本地视频 -->
      <div class="video-item local">
        <div class="video-label">
          {{ isCurrentUserScreenSharing ? '我正在屏幕共享' : '我' }}
        </div>
        <video
          v-if="isCurrentUserScreenSharing && screenShareStream"
          :srcObject="screenShareStream"
          autoplay
          muted
          playsinline
          class="video-element"
        ></video>
        <video
          v-else-if="mediaStream"
          :srcObject="mediaStream"
          autoplay
          muted
          playsinline
          class="video-element"
        ></video>
        <div v-else class="video-placeholder">
          <div class="avatar">我</div>
        </div>
      </div>

      <!-- 远程视频列表 -->
      <div v-for="[producerId, stream] in remoteStreamEntries" :key="producerId" class="video-item remote">
        <div class="video-label">{{ remoteStreamNames.get(producerId) || '对方' }}</div>
        <video
          :srcObject="stream"
          autoplay
          playsinline
          class="video-element"
        ></video>
      </div>
    </div>

    <!-- 本地屏幕共享预览（当远程有人共享时显示） -->
    <div class="local-screen-preview-container" v-if="isRemoteScreenSharing && isCurrentUserScreenSharing">
      <div class="video-label">我正在屏幕共享</div>
      <video
        v-if="screenShareStream"
        :srcObject="screenShareStream"
        autoplay
        muted
        playsinline
        class="local-screen-preview"
      ></video>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue';
import type { RoomDetail } from './types';

// Props
interface Props {
  currentRoom: RoomDetail | null;
  isRemoteScreenSharing: boolean;
  isCurrentUserScreenSharing: boolean;
  remoteScreenSharerName: string;
  mediaStream?: MediaStream | null;
  screenShareStream?: MediaStream | null;
  remoteStreamEntries: Array<[string, MediaStream]>;
  remoteStreamNames: Map<string, string>;
  remoteScreenShareStream?: MediaStream | null;
}

const props = withDefaults(defineProps<Props>(), {
  mediaStream: null,
  screenShareStream: null,
  remoteStreamEntries: () => [],
  remoteStreamNames: () => new Map(),
  remoteScreenShareStream: null
});

// Refs
const remoteScreenVideo = ref<HTMLVideoElement | null>(null);

// 监听 remoteStreams 变化
watch(() => props.remoteStreamEntries, (newEntries) => {
  console.log('🔍 [DEBUG VideoArea] remoteStreams changed, count:', newEntries.length);
  newEntries.forEach(([producerId, stream]) => {
    console.log(`  - ${producerId}:`, stream?.id, 'video tracks:', stream?.getVideoTracks().length);
  });
}, { deep: true, immediate: true });

// Watch remoteScreenShareStream changes (屏幕共享)
watch(() => props.remoteScreenShareStream, (newStream) => {
  if (newStream && remoteScreenVideo.value) {
    nextTick(() => {
      remoteScreenVideo.value!.srcObject = newStream;
    });
  }
}, { immediate: true });

// Events
const emit = defineEmits<{
  (e: 'watch-screen-share'): void;
  (e: 'stop-watching-screen'): void;
}>();
</script>

<style scoped>
.video-area {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 400px;
  overflow: hidden;
  background: #111827;
  border-radius: 12px;
}

/* 视频网格布局 */
.video-grid {
  width: 100%;
  height: 100%;
  display: grid;
  gap: 8px;
  padding: 8px;
}

.grid-1 {
  grid-template-columns: 1fr;
}

.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}

.grid-3 {
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
}

.grid-3 .video-item:first-child {
  grid-column: span 2;
}

.grid-4 {
  grid-template-columns: repeat(2, 1fr);
  grid-template-rows: repeat(2, 1fr);
}

.video-item {
  position: relative;
  background: #000;
  border-radius: 10px;
  overflow: hidden;
  min-height: 200px;
}

.video-element {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-label {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  z-index: 10;
}

.video-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1f2937;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #374151;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #9ca3af;
}

/* 屏幕共享容器 */
.screen-share-container {
  position: relative;
  width: 100%;
  height: 100%;
  background: #000;
  border-radius: 12px;
  overflow: hidden;
}

.screen-share-label {
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 13px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 20;
}

.close-screen-btn {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.close-screen-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.screen-share-content {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.screen-share-video {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* 本地屏幕共享预览 */
.local-screen-preview-container {
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 200px;
  height: 150px;
  background: #000;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  z-index: 100;
  border: 2px solid rgba(255, 255, 255, 0.1);
}

.local-screen-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 响应式 */
@media (max-width: 768px) {
  .video-grid {
    gap: 4px;
    padding: 4px;
  }
  
  .video-item {
    min-height: 150px;
  }
  
  .local-screen-preview-container {
    width: 120px;
    height: 90px;
  }
}
</style>

<template>
  <div class="video-area">
    <!-- 主视频区（对方视频或屏幕共享） -->
    <div class="main-video-area">
      <!-- 对方视频 -->
      <div v-if="!isRemoteScreenSharing" class="video-container remote-video">
        <div class="video-label">
          {{ remoteUsername }}
        </div>
        <video
          v-if="remoteStream"
          :key="remoteStream.id || 'remote'"
          ref="remoteVideo"
          :srcObject="remoteStream"
          autoplay
          playsinline
          class="remote-video-element"
        ></video>
        <div v-else class="video-placeholder">
          <div class="avatar">👤</div>
          <p>{{ remoteUsername }}</p>
        </div>
      </div>

      <!-- 远程屏幕共享 -->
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
    </div>

    <!-- 本地视频小窗或屏幕共享预览 -->
    <div class="local-video-container" v-if="!isRemoteScreenSharing">
      <div class="video-label">
        {{ isCurrentUserScreenSharing ? '我正在屏幕共享' : `我 (${currentRoom?.my_role === "interviewer" ? "面试官" : "面试者"})` }}
      </div>
      <video
        v-if="isCurrentUserScreenSharing && screenShareStream"
        ref="localScreenPreview"
        :srcObject="screenShareStream"
        autoplay
        muted
        playsinline
        class="local-video"
      ></video>
      <video
        v-else-if="mediaStream"
        ref="localVideo"
        :srcObject="mediaStream"
        autoplay
        muted
        playsinline
        class="local-video"
      ></video>
      <div v-else class="video-placeholder small">
        <div class="avatar">👤</div>
      </div>
    </div>

    <!-- 本地屏幕共享预览（当远程有人共享时显示） -->
    <div class="local-screen-preview-container" v-if="isRemoteScreenSharing && isCurrentUserScreenSharing">
      <div class="video-label">
        我正在屏幕共享
      </div>
      <video
        v-if="screenShareStream"
        ref="localScreenPreview"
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
  remoteUsername: string;
  mediaStream?: MediaStream | null;
  screenShareStream?: MediaStream | null;
  remoteStream?: MediaStream | null;
  remoteScreenShareStream?: MediaStream | null;
}

const props = withDefaults(defineProps<Props>(), {
  mediaStream: null,
  screenShareStream: null,
  remoteStream: null,
  remoteScreenShareStream: null
});

// Refs
const remoteVideo = ref<HTMLVideoElement | null>(null);
const remoteScreenVideo = ref<HTMLVideoElement | null>(null);
const localVideo = ref<HTMLVideoElement | null>(null);
const localScreenPreview = ref<HTMLVideoElement | null>(null);

// Watch remoteStream changes (主视频 - 对方摄像头)
watch(() => props.remoteStream, (newStream) => {
  console.log('🔍 [DEBUG VideoArea] remoteStream changed:', newStream?.id);
  if (newStream) {
    nextTick(() => {
      console.log('🔍 [DEBUG VideoArea] nextTick, remoteVideo element:', remoteVideo.value);
      if (remoteVideo.value) {
        console.log('🔍 [DEBUG VideoArea] Setting srcObject to remoteVideo');
        remoteVideo.value.srcObject = newStream;
        
        remoteVideo.value.onloadedmetadata = () => {
          console.log('🔍 [DEBUG VideoArea] Remote video metadata loaded');
          console.log('🔍 [DEBUG VideoArea] Video dimensions:', remoteVideo.value?.videoWidth, 'x', remoteVideo.value?.videoHeight);
          
          remoteVideo.value?.play().then(() => {
            console.log('🔍 [DEBUG VideoArea] Remote video playing');
          }).catch((error) => {
            console.error('❌ [DEBUG VideoArea] Failed to play remote video:', error);
          });
        };
      } else {
        console.error('❌ [DEBUG VideoArea] remoteVideo element is null');
      }
    });
  }
}, { immediate: true });

// Watch remoteScreenShareStream changes (屏幕共享)
watch(() => props.remoteScreenShareStream, (newStream) => {
  console.log('🔍 [DEBUG] remoteScreenShareStream changed:', newStream);
  if (newStream) {
    nextTick(() => {
      console.log('🔍 [DEBUG] nextTick called, remoteScreenVideo:', remoteScreenVideo.value);
      if (remoteScreenVideo.value) {
        console.log('🔍 [DEBUG] Setting srcObject to remoteScreenVideo');
        console.log('🔍 [DEBUG] Video element:', remoteScreenVideo.value);
        console.log('🔍 [DEBUG] Stream tracks:', newStream.getTracks());
        
        // 手动设置 srcObject
        remoteScreenVideo.value.srcObject = newStream;
        console.log('🔍 [DEBUG] srcObject set to:', remoteScreenVideo.value.srcObject);
        
        // 确保视频元素已加载
        remoteScreenVideo.value.onloadedmetadata = () => {
          console.log('🔍 [DEBUG] Video metadata loaded');
          console.log('🔍 [DEBUG] Video width:', remoteScreenVideo.value?.videoWidth);
          console.log('🔍 [DEBUG] Video height:', remoteScreenVideo.value?.videoHeight);
          
          // 尝试播放视频
          if (remoteScreenVideo.value) {
            remoteScreenVideo.value.play().then(() => {
              console.log('🔍 [DEBUG] Video played successfully');
            }).catch((error) => {
              console.error('❌ [DEBUG] Failed to play video:', error);
            });
          }
        };
        
        remoteScreenVideo.value.onplay = () => {
          console.log('🔍 [DEBUG] Video started playing');
        };
        
        remoteScreenVideo.value.onerror = (e) => {
          console.error('❌ [DEBUG] Video error:', e);
        };
        
        // 检查视频元素的样式
        console.log('🔍 [DEBUG] Video element styles:', {
          display: getComputedStyle(remoteScreenVideo.value).display,
          visibility: getComputedStyle(remoteScreenVideo.value).visibility,
          opacity: getComputedStyle(remoteScreenVideo.value).opacity,
          width: getComputedStyle(remoteScreenVideo.value).width,
          height: getComputedStyle(remoteScreenVideo.value).height,
        });
      } else {
        console.error('❌ [DEBUG] remoteScreenVideo.value is null');
      }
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
  background: #f8f9fa;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* 主视频区域 */
.main-video-area {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  aspect-ratio: 16/9;
  max-height: 720px;
  z-index: 1;
}

/* 视频容器 */
.video-container {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
}

.remote-video-element {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.video-label {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 12px;
  font-weight: 500;
  z-index: 10;
}

.video-placeholder {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.video-placeholder.small {
  min-height: 120px;
}

.avatar {
  font-size: 48px;
  margin-bottom: 16px;
  animation: pulse 2s infinite;
}

.video-placeholder p {
  color: #6c757d;
  font-size: 14px;
  margin: 0;
}

/* 屏幕共享容器 */
.screen-share-container {
  position: relative;
  width: 100%;
  height: 100%;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
}

.screen-share-label {
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 20;
}

.close-screen-btn {
  background: rgba(255, 255, 255, 0.2);
  border: none;
  color: white;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.close-screen-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.1);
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
  cursor: pointer;
  transition: all 0.3s ease;
}

.screen-share-video:hover {
  opacity: 0.95;
}

/* 本地视频小窗 */
.local-video-container {
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 200px;
  height: 150px;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 100;
  transition: all 0.3s ease;
  max-width: 30vw;
  max-height: 22.5vw;
}

.local-video-container:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
}

.local-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 本地屏幕共享预览 */
.local-screen-preview-container {
  position: absolute;
  bottom: 16px;
  right: 16px;
  width: 240px;
  height: 180px;
  background: #000;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 100;
  transition: all 0.3s ease;
  max-width: 35vw;
  max-height: 26.25vw;
}

.local-screen-preview-container:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
}

.local-screen-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 动画 */
@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
  }
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .local-video-container {
    width: 180px;
    height: 135px;
  }
  
  .local-screen-preview-container {
    width: 210px;
    height: 157.5px;
  }
}

@media (max-width: 768px) {
  .video-area {
    min-height: 300px;
  }
  
  .main-video-area {
    max-height: 480px;
  }
  
  .local-video-container {
    width: 150px;
    height: 112px;
    bottom: 12px;
    right: 12px;
  }
  
  .local-screen-preview-container {
    width: 180px;
    height: 135px;
    bottom: 12px;
    right: 12px;
  }
  
  .video-label {
    font-size: 10px;
    padding: 4px 8px;
  }
  
  .screen-share-label {
    font-size: 12px;
    padding: 6px 12px;
  }
  
  .avatar {
    font-size: 36px;
    margin-bottom: 12px;
  }
  
  .video-placeholder p {
    font-size: 12px;
  }
}

@media (max-width: 480px) {
  .video-area {
    min-height: 250px;
  }
  
  .main-video-area {
    max-height: 360px;
  }
  
  .local-video-container {
    width: 120px;
    height: 90px;
  }
  
  .local-screen-preview-container {
    width: 150px;
    height: 112px;
  }
  
  .avatar {
    font-size: 28px;
    margin-bottom: 8px;
  }
  
  .video-placeholder p {
    font-size: 10px;
  }
}
</style>
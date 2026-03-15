<template>
  <video ref="localVideo" autoplay muted class="fill"></video>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { videoCapture } from '@/utils/carema'

const localVideo = ref<HTMLVideoElement>()

const pc = new RTCPeerConnection({
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
})

/* 监听 VideoCapture 事件 */
videoCapture.on('streamStart', (event: CustomEvent) => {
  const { stream } = event.detail || {};
  if (stream) {
    stream.getTracks().forEach((t: MediaStreamTrack) => pc.addTrack(t, stream))
  }
})

/* 异步逻辑放进 onMounted */
onMounted(async () => {
  try {
    const { stream, settings } = await videoCapture.start()
    if (localVideo.value) localVideo.value.srcObject = stream
    console.log('实际分辨率:', settings.width, '×', settings.height)
  } catch (e: any) {
    console.error('启动失败', e.code || e)
  }
})
</script>

<style scoped>
.fill {
  height: 100%;
  width: 100%;
}
</style>
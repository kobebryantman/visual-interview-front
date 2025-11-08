<script setup lang="ts">
import { useVADRecorder } from '@/utils/slivroDetect'
import { log } from 'console';

const VAD = useVADRecorder({
  onPCM: (pcmBuffer) => {
    // 直接发给 ASR WebSocket
    //ws.send(pcmBuffer)
    console.log(VAD.isSpeaking.value)
  },
  onError: (msg) => console.error('VADRecorder:', msg),
})
</script>

<template>
  <button @click="VAD.start">开始实时语音</button>
  <button @click="VAD.stop">停止</button>
  <div>{{ VAD.prob }}</div>
  <span v-if="VAD.isSpeaking.value">🎤 正在说话… </span>
</template>
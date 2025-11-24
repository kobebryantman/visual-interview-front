<script setup lang="ts">
import { useUserStore } from "@/stores/user";
import { useAudioWS } from "@/utils/audioWs";

const userStore = useUserStore();
const audioWS = useAudioWS({
  wsUrl: `ws://localhost:8000/ws/audio/${userStore.$state.user?.id}`,
  vadPositiveThreshold: 0.3,
});
const startRecord = () => audioWS.start();
const stopRecord = () => audioWS.stop();
</script>

<template>
  <button @click="startRecord">开始实时语音</button>
  <button @click="stopRecord">停止</button>
  <span v-if="audioWS.isSpeaking.value">🎤 正在说话…</span>
</template>
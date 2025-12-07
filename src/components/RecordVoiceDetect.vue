<script setup lang="ts">
import { useUserStore } from "@/stores/user";
import { useAudioWS } from "@/utils/audioWs";
import { ref, watch } from "vue";

const userStore = useUserStore();
const audioWS = useAudioWS({
  wsUrl: `ws://localhost:8000/ws/audio/${userStore.$state.user?.id}`,
  vadPositiveThreshold: 0.3,
  sendEvent: (event: JSON) => {
    // console.log(event);
    emit("responseText", event);
  }
});
const startRecord = () => audioWS.start();
const stopRecord = () => audioWS.stop();
const emit = defineEmits<{
  (e: "responseText", message: JSON): void;
}>();
</script>

<template>
  <div class="controls">
    <button class="btn btn-start" @click="startRecord">开始实时语音</button>
    <button class="btn btn-stop" @click="stopRecord">停止</button>
    <span class="status">
      <span v-if="audioWS.isSpeaking.value">🎤 正在说话…</span>
      <span v-else>😶 安静</span>
    </span>
  </div>
</template>

<style scoped>
/* ---------- 整体布局 ---------- */
.controls {
  --primary: #0c0c0c;
  --primary-light: #e0e7ff;
  --bg: #ffffff;
  --text: #1e293b;
  --text-sub: #64748b;
  --line: #e2e8f0;
  --radius: 20px;
  --fast: 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: 0 2px 8px rgba(0,0,0,.05);
  font-size: 14px;
  color: var(--text);
}

/* ---------- 按钮 ---------- */
.btn {
  padding: 6px 14px;
  border: none;
  border-radius: 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background var(--fast), color var(--fast);
}
.btn-start {
  background: var(--primary);
  color: #fff;
}
.btn-start:hover {
  background: #8b8b8b;
}
.btn-stop {
  background: var(--line);
  color: var(--text-sub);
}
.btn-stop:hover {
  background: #cbd5e1;
}

/* ---------- 状态文字 ---------- */
.status {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 12px;
  background: var(--primary-light);
  color: var(--primary);
  font-weight: 500;
}
</style>
<script setup lang="ts">
import { useUserStore } from "@/stores/api";
import { useAudioWS } from "@/utils/audioWs";
import { ref, watch } from "vue";

const userStore = useUserStore();
const wsBaseUrl = import.meta.env.PROD ? '' : (import.meta.env.VITE_WS_URL || 'ws://localhost:8000');
const audioWS = useAudioWS({
  wsUrl: `${wsBaseUrl}/ws/audio/${userStore.$state.user?.id}`,
  vadPositiveThreshold: 0.3,
  sendEvent: (event: JSON) => {
    // console.log(event);
    emit("responseText", event);
    props.onElseEvent?.()
  }
});
const startRecord = () => audioWS.start();
const stopRecord = () => audioWS.stop();
const props = defineProps<{
  onElseEvent?: () => Promise<void>;
}>();
const emit = defineEmits<{
  (e: "responseText", message: JSON): void;
  (e: "status-change", isRecording: boolean): void;
}>();

watch(audioWS.isRecording, (newVal) => {
  emit("status-change", newVal);
});

defineExpose({
  startRecord,
  stopRecord,
  isRecording: audioWS.isRecording
})
</script>

<template>
  <div class="controls">
    <button v-if="!audioWS.isRecording.value" class="btn btn-start" @click="startRecord">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
        <line x1="12" y1="19" x2="12" y2="23"></line>
        <line x1="8" y1="23" x2="16" y2="23"></line>
      </svg>
    </button>
    <button v-if="audioWS.isRecording.value" class="btn btn-stop" @click="stopRecord">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="6" y="4" width="4" height="16"></rect>
        <rect x="14" y="4" width="4" height="16"></rect>
      </svg>
    </button>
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
  --radius: 30px;
  --fast: 0.2s ease;
  display: inline-flex;
  align-items: center;
  background: var(--bg);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: 0 2px 8px rgba(0,0,0,.05);
  font-size: 14px;
  color: var(--text);
  height: 35px;
  width: 35px;
}

/* ---------- 按钮 ---------- */
.btn {
  height: 100%;
  width: 100%;
  border: none;
  border-radius: 30px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background var(--fast), color var(--fast);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.btn svg {
  width: 18px;
  height: 18px;
}

.btn {
  background: var(--primary);
  color: #fff;
}

.btn:hover {
  background: #8b8b8b;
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
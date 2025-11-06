<!-- <script setup lang="ts">
import { useVAD } from '@/utils/slivroDetect'
import { onMounted, onUnmounted, ref } from 'vue'

const vad = ref<Awaited<ReturnType<typeof useVAD>>>()
const loading = ref(true)

/* 只创建实例，不启动 */
onMounted(async () => {
  vad.value = await useVAD()
  loading.value = false
})

onUnmounted(() => vad.value?.destroy())
</script>

<template>
  <div v-if="!vad">加载中...</div>
  <div v-else>
    <p>实时概率：{{ (vad.prob.value * 100).toFixed(1) }}%</p>
    <p v-if="vad?.lastAudio">最新语音段：{{ vad?.lastAudio?.value?.length }} 样本</p>

    <div class="buttons">
      <button @click="vad?.start">开始</button>
      <button @click="vad?.pause">暂停</button>
      <button @click="vad?.destroy">销毁</button>
    </div>
  </div>
</template>

<style scoped>
.buttons { display: flex; gap: 8px; margin-top: 12px; }
</style> -->
<template></template>
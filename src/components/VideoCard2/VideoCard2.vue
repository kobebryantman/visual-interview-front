<!-- VideoCard.vue -->
<template>
  <div class="video-card" @click="handleClick">
    <img class="cover" :src="cover" />
    <!-- <span class="duration">{{ duration }}</span>
    <h3 class="title">{{ title }}</h3>
    <p class="meta">{{ author }} · {{ formatView(viewCount) }}</p> -->
  </div>
</template>

<script setup lang="ts">
export interface VideoItem {
  id: string | number
  title: string
  cover: string
  duration: string
  viewCount: number
  author: string
}

interface Props extends VideoItem {}
const props = defineProps<Props>()

const emit = defineEmits<{
  click: [item: VideoItem]
}>()

const handleClick = () => emit('click', props)

const formatView = (n: number) =>
  n > 10_000 ? `${(n / 10_000).toFixed(1)}万` : String(n)
</script>

<style scoped>
.video-card { width: 200px; cursor: pointer; }
.cover { width: 100%; height: 300px; object-fit: cover; border-radius: 4px; }
</style>
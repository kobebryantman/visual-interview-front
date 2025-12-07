<!-- VideoCardList.vue -->
<template>
  <div class="video-card-list">
    <VideoCard
      :item="video"
      v-for="video in list"
      :key="video.id"
      v-bind="video"
      @click="emit('click', $event)"
    />
  </div>
</template>

<script setup lang="ts">


import type { VideoItem } from './VideoCard4.vue';
import VideoCard from './VideoCard4.vue'
interface Props {
  list: VideoItem[]
}
defineProps<Props>()

const emit = defineEmits<{
  click: [item: VideoItem]
}>()
</script>

<style scoped>
.video-card-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 16px;
}
</style>
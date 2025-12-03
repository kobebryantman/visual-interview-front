<!-- VideoCardList3.vue -->
<template>
  <div class="video-card-list">
    <VideoCard3
      v-for="video in list"
      :key="video.id"
      v-bind="video"
      @click="emit('click', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import type { VideoItem } from './VideoCard3.vue';
import VideoCard3 from './VideoCard3.vue'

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
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 16px;
  padding: 16px 0;
}
</style>
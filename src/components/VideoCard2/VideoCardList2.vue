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
import VideoCard from "./VideoCard2.vue";
import type { VideoItem } from "./VideoCard2.vue";
interface Props {
  list: VideoItem[];
}
defineProps<Props>();

const emit = defineEmits<{
  click: [item: VideoItem];
}>();
</script>

<style scoped>
.video-card-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}
</style>

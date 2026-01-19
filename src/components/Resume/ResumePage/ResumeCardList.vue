<!-- VideoCardList3.vue -->
<template>
  <div class="video-card-list">
    <ResumeCard
      v-for="video in list"
      :key="video.id"
      v-bind="video"
      @click="emit('click', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import {type  ResumeItem } from './ResumeCard.vue';
import ResumeCard from './ResumeCard.vue'

interface Props {
  list: ResumeItem[]
}

defineProps<Props>()

const emit = defineEmits<{
  click: [item: ResumeItem]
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
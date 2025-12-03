<!-- VideoCard3.vue -->
<template>
  <div class="video-card" @click="handleClick">
    <img class="cover" :src="cover" />
    <div class="content">
      <h3 class="title">{{ title }}</h3>
      <div class="meta">
        <span class="author">{{ author }}</span>
        <span class="duration">{{ duration }}</span>
        <span class="view-count">{{ formatView(viewCount) }}</span>
      </div>
    </div>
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
.video-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  cursor: pointer;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease;
}

.video-card:hover {
  transform: translateY(-2px);
}

.cover {
  width: 100%;
  height: 225px;
  object-fit: cover;
}

.content {
  padding: 12px;
  background-color: #fff;
}

.title {
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 8px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: #666;
}
</style>
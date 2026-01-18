<!-- VideoCard.vue -->
<template>
  <div class="video-card" @click="handleClick">
    <h3 class="title">{{ props.item.title }}</h3>
    <p class="meta">{{ props.item.category }} · {{ props.item.difficulty }}</p>
    <p class="views">{{ props.item?.description }}</p>
    <p class="time">{{ props.item.tags }}</p>
    <QuestionFavorite :item="props.item" />
  </div>
</template>

<script setup lang="ts">
import { QuestionFavorite } from "@/components/index"
export interface VideoItem {
  id: number;
  title: string;
  description?: string;
  difficulty: string;
  category: string;
  tags: string;
}


const props = defineProps<{
  item:VideoItem,
}>();

const emit = defineEmits<{
  click: [item: VideoItem];
}>();

const handleClick = () => emit("click", props.item);

const formatView = (n: number) => (n > 10_000 ? `${(n / 10_000).toFixed(1)}万` : String(n));
</script>

<style scoped>
.video-card {
  width: 260px;
  cursor: pointer;
  padding: 12px;
  border-radius: 8px;
  background-color: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
  overflow: hidden;
}

.video-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.title {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
  margin: 0 0 8px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.meta {
  font-size: 12px;
  color: #666666;
  margin: 0 0 8px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.views {
  font-size: 13px;
  color: #888888;
  margin: 0 0 8px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.time {
  font-size: 12px;
  color: #999999;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>

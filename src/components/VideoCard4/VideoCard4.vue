<!-- VideoCard.vue -->
<template>
  <div class="video-card" @click="handleClick">
    <h3 class="title">{{ props.item.question.title }}</h3>
    <p class="meta">{{ props.item.question.category }} · {{ props.item.question.difficulty }}</p>
    <p class="tags">{{ props.item.question.tags }}</p>
    <p class="description">{{ props.item.question.description }}</p>
    <p class="created-at">{{ props.item.created_at }}</p>
    <QuestionCancelFavorite :item="props.item.question" />
  </div>
</template>

<script setup lang="ts">
import { QuestionCancelFavorite } from "@/components/index"
export interface VideoItem {
  id: number;
  created_at: string;
  question:{
    id: number;
    category: string;
    difficulty: string;
    tags: string;
    description: string;
    title: string;
  }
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
  margin: 0 0 6px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tags {
  font-size: 12px;
  color: #0066cc;
  margin: 0 0 6px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.description {
  font-size: 13px;
  color: #888888;
  margin: 0 0 8px 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.created-at {
  font-size: 11px;
  color: #999999;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>

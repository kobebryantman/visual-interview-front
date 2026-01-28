<!-- VideoCard.vue -->
<template>
  <div class="video-card" @click="handleClick">
    <div class="card-header">
      <div class="difficulty-badge" :class="difficultyClass">{{ props.item.difficulty }}</div>
      <QuestionFavorite :item="props.item" />
    </div>
    <h3 class="title">{{ props.item.title }}</h3>
    <p class="category">{{ props.item.category }}</p>
    <p class="description">{{ props.item?.description }}</p>
    <div class="card-footer">
      <div class="tags" v-if="props.item.tags">
        <span class="tag">{{ props.item.tags }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { QuestionFavorite } from "@/components/index"

export interface VideoItem {
  id: number;
  title: string;
  description?: string;
  difficulty: string;
  category: string;
  tags?: string;
}

const props = defineProps<{
  item: VideoItem,
}>();

const emit = defineEmits<{
  click: [item: VideoItem];
}>();

const handleClick = () => emit("click", props.item);

const difficultyClass = computed(() => {
  const difficulty = props.item.difficulty.toLowerCase();
  if (difficulty.includes('简单')) return 'easy';
  if (difficulty.includes('中等')) return 'medium';
  if (difficulty.includes('困难')) return 'hard';
  return '';
});
</script>

<style scoped>
.video-card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.video-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #333333 0%, #666666 100%);
  border-radius: 20px 20px 0 0;
}

.video-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.difficulty-badge {
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.difficulty-badge.easy {
  background: rgba(100, 100, 100, 0.1);
  color: #666666;
}

.difficulty-badge.medium {
  background: rgba(150, 150, 150, 0.1);
  color: #999999;
}

.difficulty-badge.hard {
  background: rgba(50, 50, 50, 0.1);
  color: #333333;
}

.title {
  font-size: 18px;
  font-weight: 700;
  color: #333333;
  margin: 0 0 12px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.category {
  font-size: 14px;
  color: #666666;
  font-weight: 500;
  margin: 0 0 12px 0;
}

.description {
  font-size: 14px;
  color: #666666;
  margin: 0 0 16px 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  border-top: 1px solid #e0e0e0;
  padding-top: 16px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tag {
  background: rgba(100, 100, 100, 0.1);
  color: #666666;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

@media (max-width: 768px) {
  .video-card {
    padding: 20px;
  }
  
  .title {
    font-size: 16px;
  }
}
</style>

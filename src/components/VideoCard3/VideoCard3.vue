<!-- VideoCard3.vue -->
<template>
  <div class="video-card" @click="handleClick">
    <div class="content">
      <div class="meta">
        <span>{{ description }}</span>
        <span>{{ difficulty }}</span>
        <span>{{ category }}</span>
        <span v-for="tag in tags" :key="tag">{{ tag }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
export interface VideoItem {
  id: number;
  title: number;
  description: string;
  difficulty: string;
  category: string;
  tags: string[];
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

/* ---------- 卡片 ---------- */
.video-card {
  --card-bg: #ffffff;
  --text-main: #1f2937;
  --text-sub: #6b7280;
  --line: #e5e7eb;
  --radius: 8px;
  --shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  --shadow-hover: 0 8px 20px rgba(0, 0, 0, 0.12);
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--card-bg);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  cursor: pointer;
}
.video-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

/* 封面 */
.cover {
  width: 100%;
  height: 160px;
  object-fit: cover;
}

/* 时长 */
.duration {
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 2px 6px;
  font-size: 12px;
  color: #fff;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 4px;
}

/* 难度徽章 */
.diff-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  border-radius: 4px;
  text-transform: uppercase;
}
.diff-badge.easy { background: #10b981; }
.diff-badge.medium { background: #f59e0b; }
.diff-badge.hard { background: #ef4444; }

/* 内容区 */
.content { padding: 16px; }

/* 标题 */
.title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-main);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 8px;
}

/* 统计 */
.stats {
  font-size: 13px;
  color: var(--text-sub);
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

/* 标签 */
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.tag {
  padding: 4px 8px;
  font-size: 12px;
  color: var(--c-primary);
  background: var(--c-primary-light);
  border-radius: 999px;
}

/* ===== 整块容器 ===== */
.meta {
  display: flex;
  flex-wrap: wrap;          /* 允许换行 */
  gap: 6px;                 /* 横 / 纵间距 */
  font-size: 12px;
}

/* ===== 每一个 <span> ===== */
.meta span {
  padding: 4px 8px;
  border-radius: 9999px;
  transition: all 0.2s ease;
}

/* --- 描述 --- */
.meta span:nth-child(1) {
  color: #fff;
  background: linear-gradient(135deg, #676767 0%, #8d8d8d 100%);
}

/* --- 难度 --- */
.meta span:nth-child(2) {
  color: #fff;
  background: #10b981;   /* easy 绿色 */
  text-transform: uppercase;
  font-weight: 600;
}

/* --- 分类 --- */
.meta span:nth-child(3) {
  color: var(--c-primary);
  background: var(--c-primary-light);
  border: 1px solid var(--c-primary);
}

/* --- 标签们 --- */
.meta span:nth-child(n + 4) {
  color: #374151;
  background: #f3f4f6;
  border: 1px solid #d1d5db;
}

/* 深色适配 */
@media (prefers-color-scheme: dark) {
  .meta span:nth-child(n + 4) {
    color: #e5e7eb;
    background: #374151;
    border-color: #4b5563;
  }
}

/* 悬浮微动效 */
.meta span:hover {
  transform: translateY(-1px);
  filter: brightness(1.05);
}
</style>
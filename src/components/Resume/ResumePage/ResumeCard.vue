<!-- VideoCard3.vue -->
<template>
  <div class="video-card" @click="handleClick">
    <div class="content">
      <div class="meta">
        <span>{{ props.resume_name }}</span>
        <span>{{ props.is_default ? "默认" : "非默认" }}</span>
        <span>{{ props.created_at }}</span>
        <span>{{ props.updated_at }}</span>
      </div>
    </div>
    <div class="actions">
      <button class="action-btn" @click.stop="handlePrint" title="导出PDF">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 6 2 18 2 18 9"></polyline>
          <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
          <rect x="6" y="14" width="12" height="8"></rect>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { printResume } from '@/utils/print';

export interface ResumeItem {
  id: number
    user_id: number
    template_id: number | null
    resume_name: string
    resume_data: string
    created_at: string
    updated_at: string
    is_default: boolean
}

interface Props extends ResumeItem {}
const props = defineProps<Props>()

const emit = defineEmits<{
  click: [item: ResumeItem]
  export: [item: ResumeItem]
}>()
const handleClick = () => emit('click', props)

const handlePrint = () => {
  let resumeDataObj;
  try {
    resumeDataObj = JSON.parse(props.resume_data || '{}');
  } catch (e) {
    console.error('Failed to parse resume data', e);
    return;
  }
  const templateId = props.template_id || 1;
  printResume(templateId, resumeDataObj, props.resume_name);
}
</script>

<style scoped>

/* ---------- 卡片 ---------- */
.video-card {
  --card-bg: #ffffff;
  --text-main: #1f2937;
  --text-sub: #6b7280;
  --line: #e5e7eb;
  --radius: 8px;
  --shadow: 0 1px 3px rgba(0, 0, 0, 0.1); /* 减弱阴影更像列表项 */
  --shadow-hover: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  position: relative;
  display: flex;
  flex-direction: row; /* 改为横向布局 */
  align-items: center;
  justify-content: space-between;
  background: var(--card-bg);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: all 0.2s ease;
  cursor: pointer;
  border: 1px solid #f3f4f6;
  padding-right: 16px; /* 为操作按钮留空间 */
}
.video-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
  border-color: #e5e7eb;
}

/* 操作区 */
.actions {
  display: flex;
  gap: 8px;
  opacity: 0; /* 默认隐藏，悬浮显示 */
  transition: opacity 0.2s ease;
}

.video-card:hover .actions {
  opacity: 1;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 4px;
  border: 1px solid #e5e7eb;
  background: white;
  color: #4b5563;
  cursor: pointer;
  transition: all 0.2s;
}

.action-btn:hover {
  background: #f3f4f6;
  color: #111827;
  border-color: #d1d5db;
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
.diff-badge.easy { background: #666666; }
.diff-badge.medium { background: #333333; }
.diff-badge.hard { background: #000000; }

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
<template>
  <h3>题库分页 Demo（暂无数据，仅翻页）</h3>
  <div class="video-scroll-container">
    <VideoScrollVue2 :list="list" @click="handleClick" />
  </div>
  <div class="pagination-container">
    <QuestionPagination :total="total" @page-change="onPageChange" />
  </div>

  <!-- <p>当前区间：{{ range.start }} - {{ range.end }}</p> -->
</template>


<script setup lang="ts">
import { ref, computed,onMounted } from 'vue'
import QuestionPagination, { type PageRange } from '@/components/ShowQuestionsTitle.vue'
import { VideoScrollVue2 } from '@/components/index'
import type { VideoItem } from '@/components/VideoCard2/VideoCard2.vue'

const total = ref<number>(127)
const data = ref<VideoItem[]> ([]);

const list = computed(() => {
  const start = range.value.start-1;
  const end = start + 20;
  return data.value.slice(start, end);
});

// 当前区间
const range = ref<PageRange>({ start: 1, end: 20 })
const handleClick = (item: VideoItem) => {
  console.log(item)
}
// 翻页事件
function onPageChange(newRange: PageRange) {
  range.value = newRange
  console.log('[父组件] 需要拉取区间：', newRange)
  // TODO: 这里调用后端接口 /questions/range?start=xxx&end=xxx
}
</script>


<style scoped>
/* 浮动网格 */
.float-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.float-card {
  width: 180px;
  background: #fff;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,.1);
}
.cover {
  width: 100%;
  height: 101px;
  object-fit: cover;
}
.title {
  padding: 6px 8px;
  font-size: 13px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}
.video-scroll-container {
  height: 85%;
  overflow: auto;
}
.pagination-container{
  height: 5%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
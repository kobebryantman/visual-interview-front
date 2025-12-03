<template>
  <VideoCardList :list="mockVideoList" @click="goDetail" />
  <!-- <VideoCardList :list="list" @click="handleClick" /> -->
</template>

<script setup lang="ts">
import type { VideoItem } from './VideoCard.vue';
import VideoCardList from './VideoCardList.vue' // 

const mockVideoList: VideoItem[] = Array.from({ length: 21 }, (_, i) => ({
  id: i + 1,
  title: `第 ${i + 1} 集：如何用 Vue3 实现高性能列表渲染`,
  cover: `https://picsum.photos/seed/v${i + 1}/320/180`,
  duration: `${(i % 5) + 3}:${(i % 60).toString().padStart(2, '0')}`,
  viewCount: Math.floor(Math.random() * 1_000_000),
  author: `UP主${(i % 10) + 1}`
}))
const goDetail = (item: VideoItem) => {
  // 跳转播放页
}

// // 通过props接收视频列表数据
// const props = defineProps<{
//   list: VideoItem[]
// }>()

// // 定义点击事件，将点击事件传递给父组件
// const emit = defineEmits<{
//   click: [item: VideoItem]
// }>()

// const handleClick = (item: VideoItem) => {
//   emit('click', item)
// }
</script>
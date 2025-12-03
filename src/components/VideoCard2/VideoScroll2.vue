<template>
  <VideoCardList :list="mockVideoList" @click="goDetail" />
</template>

<script setup lang="ts">
import type { VideoItem } from "./VideoCard2.vue";
import VideoCardList from "./VideoCardList2.vue"; //

const mockVideoList: VideoItem[] = Array.from({ length: 21 }, (_, i) => ({
  id: i + 1,
  title: `第 ${i + 1} 集：如何用 Vue3 实现高性能列表渲染`,
  cover: `https://picsum.photos/seed/v${i + 10}/320/180`,
  duration: `${(i % 5) + 3}:${(i % 60).toString().padStart(2, "0")}`,
  viewCount: Math.floor(Math.random() * 1_000_000),
  author: `UP主${(i % 10) + 1}`,
}));
const goDetail = (item: VideoItem) => {
  // 跳转播放页
};
</script>

<template>
  <VideoCardList3 :list="list" @click="handleClick" />
</template>

<script setup lang="ts">
import type { VideoItem } from './VideoCard3.vue';
import VideoCardList3 from './VideoCardList3.vue'

// 通过props接收视频列表数据
const props = defineProps<{
  list: VideoItem[]
}>()

// 定义点击事件，将点击事件传递给父组件
const emit = defineEmits<{
  click: [item: VideoItem]
}>()

const handleClick = (item: VideoItem) => {
  emit('click', item)
}
</script>
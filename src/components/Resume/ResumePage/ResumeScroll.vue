<template>
  <ResumeCardList3 :list="list" @click="handleClick" />
</template>

<script setup lang="ts">
import type { ResumeItem } from './ResumeCard.vue';
import ResumeCardList3 from './ResumeCardList.vue'

// 通过props接收视频列表数据
const props = defineProps<{
  list: ResumeItem[]
}>()

// 定义点击事件，将点击事件传递给父组件
const emit = defineEmits<{
  click: [item: ResumeItem]
}>()

const handleClick = (item: ResumeItem) => {
  emit('click', item)
}
</script>
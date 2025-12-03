<template>
  <h3>题库分页 Demo（暂无数据，仅翻页）</h3>


  <!-- 使用新的竖向排列VideoCard组件 -->
  <VideoScrollVue3 />


  <!-- 分页器 -->
  <QuestionPagination :total="total" @page-change="onPageChange" />

  <!-- 当前区间提示 -->
  <p>当前区间：{{ range.start }} - {{ range.end }}</p>
</template>


<script setup lang="ts">
import { ref } from 'vue'
import QuestionPagination, { type PageRange } from '@/components/ShowQuestionsTitle.vue'
import { VideoScrollVue3 } from '@/components'

// 假总条数（后续换成真实接口返回）
const total = ref<number>(127)

// 当前区间
const range = ref<PageRange>({ start: 1, end: 20 })

// 翻页事件
function onPageChange(newRange: PageRange) {
  range.value = newRange
  console.log('[父组件] 需要拉取区间：', newRange)
  // TODO: 这里调用后端接口 /questions/range?start=xxx&end=xxx
}
</script>
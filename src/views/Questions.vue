<template>
  <h3>题库分页 Demo（暂无数据，仅翻页）</h3>

  <!-- 浮动块核心：v-for 循环 -->

  <VideoScrollVue />

  <!-- 分页器 -->
  <QuestionPagination :total="total" @page-change="onPageChange" />

  <!-- 当前区间提示 -->
  <p>当前区间：{{ range.start }} - {{ range.end }}</p>
</template>

<script setup lang="ts">
import { ref } from "vue";
import QuestionPagination, { type PageRange } from "@/components/ShowQuestionsTitle.vue";
import { VideoScrollVue } from "@/components/index";

// 假总条数（后续换成真实接口返回）
const total = ref<number>(127);

const list = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 7, 9,
] as any;

// 当前区间
const range = ref<PageRange>({ start: 1, end: 20 });

// 翻页事件
function onPageChange(newRange: PageRange) {
  range.value = newRange;
  console.log("[父组件] 需要拉取区间：", newRange);
  // TODO: 这里调用后端接口 /questions/range?start=xxx&end=xxx
}
</script>

<style scoped></style>

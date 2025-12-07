<template>
  <!-- <h3>题库分页 Demo（暂无数据，仅翻页）</h3> -->
  <div class="video-scroll-container">
    <VideoScrollVue :list="data" @click="handleClick" />
  </div>
  <div class="pagination-container">
    <QuestionPagination :total="total" @page-change="onPageChange" />
  </div>

  <!-- <p>当前区间：{{ range.start }} - {{ range.end }}</p> -->
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import QuestionPagination, { type PageRange } from "@/components/ShowQuestionsTitle.vue";
import { VideoScrollVue } from "@/components/index";
import type { VideoItem } from "@/components/VideoCard1/VideoCard.vue";
import { api } from "@/utils/user";
const total = ref<number>(9);
const range = ref<PageRange>({ start: 1, end: 20 });
const data = ref<VideoItem[]>([]);

const handleClick = (item: VideoItem) => {
  console.log(item);
};

const getQuestion = async (newRange: PageRange) => {
  const response = await api.get("/questions/", {
    params: {
      start: 1,
      end: 9,
    },
  });
  if (response.status === 200) {
    console.log(response.data);
    data.value = response.data;
  } else {
    console.log(response.status);
  }
};

async function onPageChange(newRange: PageRange) {
  range.value = newRange;
  console.log("[父组件] 需要拉取区间：", newRange);
  // TODO: 这里调用后端接口 /questions/range?start=xxx&end=xxx
  await getQuestion(newRange);
}
</script>
<style scoped>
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

<template>
  <h3>题库分页 Demo（暂无数据，仅翻页）</h3>


  <div class="video-scroll-container">
    <VideoScrollVue3 :list="list" @click="handleClick" />
  </div>
  <div class="pagination-container">
    <QuestionPagination :total="total" @page-change="onPageChange" />
  </div>

  <!-- 当前区间提示 -->
  <!-- <p>当前区间：{{ range.start }} - {{ range.end }}</p> -->
</template>


<script setup lang="ts">
import { ref, computed } from 'vue'
import QuestionPagination, { type PageRange } from '@/components/ShowQuestionsTitle.vue'
import { VideoScrollVue3 } from '@/components'
import type { VideoItem } from '@/components/VideoCard3/VideoCard3.vue'

const total = ref<number>(127)
const range = ref<PageRange>({ start: 1, end: 20 })

const data = ref<VideoItem[]> ([]);

const datas = ():VideoItem[] =>{
  for (let i = 0;i<150;i++){
    data.value.push({
      id: i,
      title: i,
      description: "这是一个问题",
      difficulty: "easy",
      category: "algorithm",
      tags: ["vue3", "列表渲染"],
    })
  }
   return data.value
}

const list = computed(() => {
  const start = range.value.start-1;
  const end = start + 20;
  return datas().slice(start, end);
});

const handleClick  = (item: VideoItem) => {
  console.log(item)
}

async function onPageChange(newRange: PageRange) {
  range.value = newRange
  console.log('[父组件] 需要拉取区间：', newRange)
  // TODO: 这里调用后端接口 /questions/range?start=xxx&end=xxx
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
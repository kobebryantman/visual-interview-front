<template>
  <div>
    <img src="" alt="" @click="handleClick(props.item)" />
    <button @click="handleClick(props.item)">取消收藏</button>
  </div>
</template>
<script setup lang="ts">
import { api } from "@/utils/user";
import { type VideoItem } from "./VideoCard1/VideoCard.vue";
import { useUserStore } from "@/stores/user";
const props = defineProps<{
  item: VideoItem;
}>();
const userStore = useUserStore();
const handleClick = async (item: VideoItem) => {
  console.log(item);
  if (!item.id) {
    console.error("问题ID不存在");
    return;
  }
  try {
    const response = await api.post(`/favorited/${item.id}`,{},{
    headers: {
      'Authorization': 'Bearer ' + localStorage.getItem('token')
    }
  });

    if(response.status === 200) {
        console.log("取消收藏问题成功")
    } else {
        console.error("取消收藏问题失败:", response.statusText)
    }
  } catch (error) {
    console.error("出错", error);
  }
};
</script>

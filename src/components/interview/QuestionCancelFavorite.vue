<template>
  <button class="favorite-button active" @click.stop="handleClick(props.item)">
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0-7.78-7.78l-1.06 1.06z"/>
    </svg>
    <span>已收藏</span>
  </button>
</template>
<script setup lang="ts">
import { api } from "@/utils/user";
import { type VideoItem } from "../video/VideoCard1/VideoCard.vue";
import { useUserStore } from "@/stores/api";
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

<style scoped>
.favorite-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 13px;
  font-weight: 500;
  color: #666;
  box-shadow: 
    0 1px 2px rgba(0, 0, 0, 0.05),
    inset 0 1px 1px rgba(255, 255, 255, 0.9);
}

.favorite-button.active {
  color: #ff6b6b;
  border-color: rgba(255, 107, 107, 0.2);
  background: rgba(255, 107, 107, 0.05);
}

.favorite-button:hover {
  background: rgba(0, 0, 0, 0.05);
  border-color: rgba(0, 0, 0, 0.15);
  color: #333;
  box-shadow: 
    0 2px 8px rgba(0, 0, 0, 0.1),
    inset 0 1px 1px rgba(255, 255, 255, 0.9);
}

.favorite-button.active:hover {
  background: rgba(255, 107, 107, 0.1);
  border-color: rgba(255, 107, 107, 0.3);
  color: #ff5252;
}

.favorite-button:active {
  transform: scale(0.98);
}

.favorite-button svg {
  width: 18px;
  height: 18px;
  transition: all 0.2s ease;
}

.favorite-button.active svg {
  fill: #ff6b6b;
  stroke: #ff6b6b;
}

.favorite-button:hover svg {
  stroke: #333;
}

.favorite-button.active:hover svg {
  fill: #ff5252;
  stroke: #ff5252;
}

.favorite-button span {
  font-family: 'Helvetica Neue', Arial, sans-serif;
}
</style>

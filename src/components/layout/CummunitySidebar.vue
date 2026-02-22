<template>
  <aside class="sidebar">
    <div
      v-for="item in menuItems"
      :key="item.id"
      class="menu-item"
    >
      <div
        class="menu-title"
        :class="{ active: isActive(item.path) }"
        @click="navigate(item.path)"
      >
        <span>{{ item.label }}</span>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { useRouter, useRoute } from "vue-router"

const router = useRouter()
const route = useRoute()

const menuItems = [
  { id: 1, label: "返回首页", path: "/dashboard" },
  { id: 2, label: "全部帖子", path: "/community/posts" },
  // 预留
  // { id: 3, label: "我的帖子", path: "/community/my-posts" },
  // { id: 4, label: "我的收藏", path: "/community/favorites" },
]

const navigate = (path: string) => router.push(path)
const isActive = (path: string) => route.path.startsWith(path)
</script>

<style scoped>
.sidebar {
  padding: 16px 0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.menu-item {
  margin-bottom: 4px;
}

.menu-title {
  padding: 12px 24px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #52525b;
  font-size: 14px;
  transition: all 0.2s;
  font-weight: 500;
}

.menu-title:hover {
  background-color: #f4f4f5;
  color: #18181b;
}

.menu-title.active {
  background-color: #f4f4f5;
  color: #18181b;
  border-right: 2px solid #18181b;
  font-weight: 600;
}
</style>

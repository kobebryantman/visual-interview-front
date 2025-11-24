<template>
  <aside class="user-sidebar">
    <div
      v-for="item in menuItems"
      :key="item.id"
      class="menu-item"
    >
      <!-- 一级菜单 -->
      <div
        class="menu-title"
        :class="{ active: isActive(item.path) }"
        @click="toggleSubMenu(item.id, item.path)"
      >
        {{ item.label }}
        <span v-if="item.children" class="arrow" :class="{ open: openSubMenu === item.id }">▾</span>
      </div>

      <!-- 子菜单 -->
      <transition name="submenu">
        <div
          v-if="item.children && openSubMenu === item.id"
          class="submenu"
        >
          <div
            v-for="child in item.children"
            :key="child.id"
            class="submenu-item"
            :class="{ active: isActive(child.path) }"
            @click="navigate(child.path)"
          >
            {{ child.label }}
          </div>
        </div>
      </transition>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref } from "vue"
import { useRouter, useRoute } from "vue-router"
import gsap from "gsap"

const router = useRouter()
const route = useRoute()

// 当前展开的子菜单id
const openSubMenu = ref<number | null>(null)

// 一级菜单 + 子菜单
const menuItems = [
  { id: 1, label: "首页", path: "/dashboard" },
  {
    id: 2,
    label: "学习中心",
    path: "/learning",
    children: [
      { id: 21, label: "知识文章", path: "/learning/articles" },
      { id: 22, label: "课程视频", path: "/learning/courses" },
      { id: 23, label: "笔记与收藏", path: "/learning/notes" },
    ],
  },
  {
    id: 3,
    label: "简历工具",
    path: "/resume",
    children: [
      { id: 31, label: "创建简历", path: "/resume/create" },
      { id: 32, label: "简历模板", path: "/resume/templates" },
      { id: 33, label: "历史简历", path: "/resume/history" },
    ],
  },
  {
    id: 4,
    label: "AI 面试",
    path: "/ai-interview",
    children: [
      { id: 41, label: "模拟面试", path: "/ai-interview/mock" },
      { id: 42, label: "面试反馈", path: "/ai-interview/feedback" },
    ],
  },
  { id: 5, label: "面试记录", path: "/records" },
  { id: 6, label: "个人中心", path: "/profile" },
]

// 展开/收起子菜单
const toggleSubMenu = (id: number, path: string) => {
  if (!menuItems.find(item => item.id === id)?.children) {
    navigate(path)
    return
  }
  openSubMenu.value = openSubMenu.value === id ? null : id
}

// 路由跳转
const navigate = (path: string) => {
  router.push(path)
}

// 判断当前路由是否匹配菜单或子菜单
const isActive = (path: string) => {
  return route.path.startsWith(path)
}
</script>

<style scoped>
.user-sidebar {
  width: 220px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 6px 16px rgba(0,0,0,0.08);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  user-select: none; /* 禁止选中 */
}

.menu-item {
  display: flex;
  flex-direction: column;
}

.menu-title {
  padding: 10px 14px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  color: #333;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.2s ease;
}

.menu-title:hover {
  background-color: #f0f4ff;
  color: #409eff;
}

.menu-title.active {
  background-color: #e0f0ff;
  color: #409eff;
  font-weight: 600;
}

.arrow {
  font-size: 12px;
  transition: transform 0.2s ease;
}

.arrow.open {
  transform: rotate(180deg);
}

.submenu {
  display: flex;
  flex-direction: column;
  margin-top: 4px;
  margin-left: 8px;
}

.submenu-item {
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  color: #555;
  font-weight: 400;
  transition: all 0.2s ease;
}

.submenu-item:hover {
  background-color: #f0f4ff;
  color: #409eff;
}

.submenu-item.active {
  background-color: #d8ebff;
  color: #1976d2;
  font-weight: 600;
}

/* 子菜单展开动画 */
.submenu-enter-from,
.submenu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
.submenu-enter-active,
.submenu-leave-active {
  transition: all 0.25s ease;
}
</style>

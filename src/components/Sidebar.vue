<template>
  <aside class="sidebar">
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
        <span>{{ item.label }}</span>
        <span v-if="item.children" class="arrow" :class="{ open: openSubMenus.includes(item.id) }">➤</span>
      </div>

      <!-- 子菜单 -->
      <div
        v-if="item.children"
        ref="submenuRefs"
        class="submenu"
        :data-id="item.id"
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
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, nextTick, defineProps } from "vue"
import { useRouter, useRoute } from "vue-router"
import gsap from "gsap"

const props = defineProps<{
  menuItems?: Array<{
    id: number
    label: string
    path: string
    children?: Array<{
      id: number
      label: string
      path: string
    }>
  }>
}>()

const router = useRouter()
const route = useRoute()

const openSubMenus = ref<number[]>([])

// 默认菜单数据
const defaultMenuItems = [
  { id: 1, label: "首页", path: "/dashboard" },
  {
    id: 2,
    label: "学习中心",
    path: "/learning",
    children: [
      { id: 21, label: "题库总览", path: "/learning/questions" },
      { id: 22, label: "收藏题目", path: "/learning/shoucang" },
      { id: 23, label: "做题记录", path: "/learning/practqueshistory" },
    ],
  },
  {
    id: 3,
    label: "简历工具",
    path: "/resume",
    children: [
      { id: 31, label: "简历优化", path: "/resume/help" },
      { id: 32, label: "简历模板", path: "/resume/templates" },
      { id: 33, label: "历史简历", path: "/resume/history" },
      { id: 34, label: "简历生成", path: "/resume/generater" },
    ],
  },
  {
    id: 4,
    label: "AI 面试",
    path: "/ai-interview",
    children: [
      { id: 41, label: "模拟面试", path: "/ai-interview/mock" },
      { id: 42, label: "沉浸面试", path: "/ai-interview/deepmock" },
    ],
  },
  { id: 5, label: "面试记录", path: "/Record" },
  { id: 6, label: "个人中心", path: "/personal-info" },
]

// 使用传入的菜单数据或默认数据
const menuItems = props.menuItems || defaultMenuItems

const navigate = (path: string) => router.push(path)
const isActive = (path: string) => route.path.startsWith(path)

const toggleSubMenu = async (id: number, path: string) => {
  const item = menuItems.find(i => i.id === id)
  if (!item?.children) {
    navigate(path)
    return
  }

  const submenuEl = document.querySelector(`.submenu[data-id="${id}"]`) as HTMLElement
  if (!submenuEl) return

  if (openSubMenus.value.includes(id)) {
    gsap.to(submenuEl, {
      height: 0,
      duration: 0.4,
      ease: "power2.inOut",
      onComplete: () => {
        openSubMenus.value = openSubMenus.value.filter(i => i !== id)
      }
    })
  } else {
    openSubMenus.value.push(id)
    await nextTick()
    const height = submenuEl.scrollHeight
    gsap.fromTo(
      submenuEl,
      { height: 0 },
      { height, duration: 0.5, ease: "power2.out" }
    )
  }
}
</script>

<style scoped>
.sidebar {
  height: 100%;
  width: 80%;
  background-color: #f9f9f9;
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0,0,0,0.06);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
  overflow-y: hidden;
}

.menu-item {
  display: flex;
  flex-direction: column;
}

.menu-title {
  padding: 12px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  color: #333;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s ease;
  box-shadow: 0 0 0 rgba(0,0,0,0);
}

.menu-title:hover {
  background-color: #eaeaea;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.menu-title.active {
  background-color: #ddd;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.arrow {
  font-size: 12px;
  transition: transform 0.3s ease;
}

.arrow.open {
  transform: rotate(90deg);
}

.submenu {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin-top: 4px;
  margin-left: 8px;
  height: 0;
}

.submenu-item {
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  color: #555;
  font-weight: 400;
  transition: all 0.25s ease;
  background-color: #f9f9f9;
}

.submenu-item:hover {
  background-color: #e2e2e2;
  color: #222;
  transform: translateX(4px);
}

.submenu-item.active {
  background-color: #d0d0d0;
  font-weight: 600;
  color: #111;
  transform: translateX(2px);
}
</style>

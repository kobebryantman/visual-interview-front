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
import { ref, nextTick } from "vue"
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
      { id: 34, label: "简历生成", path: "/resume/generator" },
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
  width: 100%;
  background-color: transparent; /* Handled by Layout */
  padding: 12px;
  /* Removed border-radius and shadow to flatten the design */
  display: flex;
  flex-direction: column;
  gap: 4px; /* Tighter gap */
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  overflow-y: hidden;
}

.menu-item {
  display: flex;
  flex-direction: column;
}

.menu-title {
  padding: 10px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  color: #374151; /* Zinc-700 */
  font-size: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.2s ease;
}

.menu-title:hover {
  background-color: #f4f4f5; /* Zinc-100 */
  color: #18181b; /* Zinc-900 */
}

.menu-title.active {
  background-color: #f4f4f5; /* Zinc-100 */
  font-weight: 600;
  color: #18181b; /* Zinc-900 */
}

.arrow {
  font-size: 12px;
  transition: transform 0.2s ease;
  color: #9ca3af; /* Zinc-400 */
}

.arrow.open {
  transform: rotate(90deg);
}

.submenu {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin-top: 2px;
  padding-left: 12px; /* Better indentation */
  height: 0;
}

.submenu-item {
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  color: #6b7280; /* Zinc-500 */
  font-weight: 400;
  font-size: 13px;
  transition: all 0.2s ease;
  background-color: transparent;
  border-left: 1px solid transparent; /* Alignment line placeholder */
}

.submenu-item:hover {
  background-color: #f4f4f5; /* Zinc-100 */
  color: #18181b; /* Zinc-900 */
}

.submenu-item.active {
  background-color: #f4f4f5; /* Zinc-100 */
  font-weight: 600;
  color: #18181b; /* Zinc-900 */
}
</style>

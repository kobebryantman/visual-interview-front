<template>
  <aside class="admin-sidebar">
    <div class="sidebar-header">
      <div class="logo-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
        </svg>
      </div>
      <div class="logo-text">
        <h3>管理后台</h3>
        <p>Admin Panel</p>
      </div>
    </div>

    <nav class="sidebar-nav">
      <div
        v-for="item in menuItems"
        :key="item.id"
        class="menu-item"
      >
        <div
          class="menu-title"
          :class="{ active: isActive(item.path) }"
          @click="toggleSubMenu(item.id, item.path)"
        >
          <div class="menu-icon">
            <component :is="item.icon" />
          </div>
          <span>{{ item.label }}</span>
          <span v-if="item.children" class="arrow" :class="{ open: openSubMenus.includes(item.id) }">➤</span>
        </div>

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
    </nav>

    <div class="sidebar-footer">
      <div class="admin-info">
        <div class="admin-avatar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        <div class="admin-details">
          <span class="admin-name">{{ adminName }}</span>
          <span class="admin-role">超级管理员</span>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, h, computed, nextTick } from "vue"
import { useRouter, useRoute } from "vue-router"
import { useUserStore } from "@/stores/api"
import gsap from "gsap"

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const openSubMenus = ref<number[]>([])

const adminName = computed(() => userStore.user?.username || userStore.user?.email || "管理员")

const DashboardIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "strokeWidth": "2" }, [
  h("rect", { x: "3", y: "3", width: "7", height: "7" }),
  h("rect", { x: "14", y: "3", width: "7", height: "7" }),
  h("rect", { x: "14", y: "14", width: "7", height: "7" }),
  h("rect", { x: "3", y: "14", width: "7", height: "7" })
])

const UsersIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "strokeWidth": "2" }, [
  h("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }),
  h("circle", { cx: "9", cy: "7", r: "4" }),
  h("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }),
  h("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })
])

const ContentIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "strokeWidth": "2" }, [
  h("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
  h("polyline", { points: "14 2 14 8 20 8" }),
  h("line", { x1: "16", y1: "13", x2: "8", y2: "13" }),
  h("line", { x1: "16", y1: "17", x2: "8", y2: "17" }),
  h("polyline", { points: "10 9 9 9 8 9" })
])

const AnalyticsIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "strokeWidth": "2" }, [
  h("line", { x1: "18", y1: "20", x2: "18", y2: "10" }),
  h("line", { x1: "12", y1: "20", x2: "12", y2: "4" }),
  h("line", { x1: "6", y1: "20", x2: "6", y2: "14" })
])

const SettingsIcon = () => h("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "strokeWidth": "2" }, [
  h("circle", { cx: "12", cy: "12", r: "3" }),
  h("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51-1z" })
])

const menuItems = [
  { id: 1, label: "仪表盘", path: "/admin/dashboard", icon: DashboardIcon },
  { id: 2, label: "用户管理", path: "/admin/users", icon: UsersIcon },
  {
    id: 3,
    label: "内容管理",
    path: "/admin/content",
    children: [
      { id: 31, label: "题库管理", path: "/admin/content/questions" },
      { id: 32, label: "简历模板", path: "/admin/content/resumes" },
      { id: 33, label: "评论管理", path: "/admin/content/comments" },
    ],
  },
  {
    id: 4,
    label: "数据分析",
    path: "/admin/analytics",
    children: [
      { id: 41, label: "用户统计", path: "/admin/analytics/users" },
      { id: 42, label: "使用情况", path: "/admin/analytics/usage" },
      { id: 43, label: "系统日志", path: "/admin/analytics/logs" },
    ],
  },
  { id: 5, label: "系统设置", path: "/admin/settings", icon: SettingsIcon },
]

const navigate = (path: string) => router.push(path)
const isActive = (path: string) => route.path.startsWith(path)

const toggleSubMenu = async (id: number, path: string) => {
  const item = menuItems.find(i => i.id === id)
  if (!item?.children) {
    navigate(path)
    return
  }

  const submenuEl = document.querySelector(`.admin-sidebar .submenu[data-id="${id}"]`) as HTMLElement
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
.admin-sidebar {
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

.sidebar-header {
  padding: 20px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  margin-bottom: 8px;
}

.logo-icon {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #000000 0%, #333333 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

.logo-icon svg {
  width: 24px;
  height: 24px;
}

.logo-text h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: #000000;
  line-height: 1.2;
}

.logo-text p {
  margin: 0;
  font-size: 12px;
  color: #6b7280;
  font-weight: 500;
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
}

.sidebar-nav::-webkit-scrollbar {
  width: 4px;
}

.sidebar-nav::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar-nav::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 2px;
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
  align-items: center;
  gap: 12px;
  transition: all 0.3s ease;
  background: transparent;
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

.menu-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.menu-icon svg {
  width: 20px;
  height: 20px;
}

.arrow {
  font-size: 12px;
  transition: transform 0.3s ease;
  margin-left: auto;
  color: #6b7280;
}

.arrow.open {
  transform: rotate(90deg);
}

.submenu {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  margin-top: 4px;
  margin-left: auto;
  width: calc(100% - 16px);
  height: 0;
}

.submenu-item {
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  color: #555;
  font-weight: 400;
  font-size: 14px;
  transition: all 0.25s ease;
  background-color: #f9f9f9;
  margin-right: 25px;
  text-align: right;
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

.sidebar-footer {
  padding: 16px;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  background: rgba(0, 0, 0, 0.02);
}

.admin-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.admin-avatar {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #000000 0%, #333333 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

.admin-avatar svg {
  width: 20px;
  height: 20px;
}

.admin-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.admin-name {
  font-size: 14px;
  font-weight: 600;
  color: #000000;
}

.admin-role {
  font-size: 11px;
  color: #6b7280;
  font-weight: 500;
}
</style>

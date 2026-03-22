<template>
  <nav class="nav-bar" ref="navBarRef">
    <!-- 左侧 Logo -->
    <div class="logo" @click="goHome">
      <svg viewBox="0 0 40 40" class="logo-svg">
        <circle cx="20" cy="20" r="18" fill="none" stroke="#fff" stroke-width="2"/>
        <path d="M12 20h16M20 12v16" fill="none" stroke="#fff" stroke-width="2"/>
      </svg>
      <span class="logo-text">启智</span>
    </div>
    <!-- 中间导航 -->
    <ul class="nav-list">
      <li v-for="[key, path] in navItems" :key="key" class="nav-item ">
        <span class="text" @click="tiaozhuan(path)">{{ key }}</span>
        
        
      </li>
    </ul>
    <!-- 右侧用户信息 -->
    <div class="user-section">
      <template v-if="!userStore.isLoggedIn">
        <button class="action-btn" @click="onAction">
          <span>登录注册</span>
          <svg class="btn-ring" viewBox="0 0 60 60">
            <circle cx="30" cy="30" r="28" fill="none" stroke="#fff" stroke-width="1"/>
          </svg>
        </button>
      </template>
      <template v-else>
        <div class="user-info" @click="goToProfile">
          <span class="user-name">{{ userStore.user?.username || userStore.user?.email }}</span>
          <img 
            :src="userStore.user?.avatar_url || '/default-avatar.png'" 
            alt="avatar" 
            class="user-avatar"
          />
          <svg class="dropdown-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </template>
    </div>
    <svg class="bg-decor" viewBox="0 0 100 100" preserveAspectRatio="none">
      <path d="M0 0L50 100L100 0" fill="rgba(255,255,255,.03)"/>
    </svg>
  </nav>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import { useUserStore } from "@/stores/api";
import { useRouter } from 'vue-router';

const router = useRouter();
const userStore = useUserStore()
const navBarRef = ref<HTMLElement | null>(null)

const navItems: Map<string, string> = new Map<string, string>([
  ['模拟面试', 'layout'],         
  ['面试会议', 'interview/dashboard'],     
  ['社区交流', 'community'], 
  ['关于', 'about'],        
  ['联系', 'contact'],      
])

const tiaozhuan = (route: string) =>{
  router.push(`/${route}`)
}

function goHome() {
  gsap.to('.logo-svg', { rotate: 360, duration: 0.6, ease: 'power2.out' })
}

function onAction() {
  router.push("/login")
}

function goToProfile() {
  router.push("/profile")
}

onMounted(() => {
  userStore.checkLoginStatus();
  if (navBarRef.value) {
    gsap.from(navBarRef.value.children, { y: -40, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out' })
  }
})
</script>

<style scoped>
.nav-bar {
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  align-items: center;
  padding: 16px 32px;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  overflow: hidden;
  box-sizing: border-box;
  z-index: 1000;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  flex-shrink: 0;
  margin-right: 40px;
}

.logo-svg {
  width: 32px;
  height: 32px;
  transition: transform 0.3s;
}

.logo:hover .logo-svg {
  transform: rotate(135deg);
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
  color: #222;
}

/* 导航列表 */
.nav-list {
  display: flex;
  gap: 8px;
  list-style: none;
  margin: 0;
  padding: 0;
  flex: 1;
  justify-content: center;
  min-width: 0;
}
.nav-item {
  position: relative;
  padding: 8px 16px;
  color: #444;
  font-size: 15px;
  cursor: pointer;
  overflow: hidden;
  border-radius: 6px;
  transition:  0.5s;
}
.nav-item:hover {
  color: #222;
  background-color: #e6e6e6;
  transition:  0.5s;
}

/* 底色框 - 纯 CSS 实现 */
.bg-box {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.25);
  transform: scale(0.95);
  opacity: 0;
  border-radius: 6px;
  pointer-events: none;
  transition: transform 0.3s, opacity 0.3s;
}
.nav-item:hover .bg-box {
  transform: scale(1);
  opacity: 1;
}

/* 下划线 - 纯 CSS 实现 */
.underline {
  position: absolute;
  left: 0;
  bottom: -4px;
  width: 100%;
  height: 4px;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.3s;
}
.nav-item:hover .underline {
  transform: scaleX(1);
}

/* 右侧用户区域 */
.user-section {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  margin-right: 50px;
}

.action-btn {
  position: relative;
  border: 1px solid #ddd;
  background: #fff;
  padding: 8px 20px;
  border-radius: 24px;
  font-size: 14px;
  color: #222;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.3s, background 0.3s;
}
.action-btn:hover {
  border-color: #aaa;
  background: rgba(255, 255, 255, 0.6);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px 6px 6px;
  border-radius: 24px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.user-info:hover {
  background: rgba(0, 0, 0, 0.04);
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(0, 0, 0, 0.08);
  flex-shrink: 0;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #222;
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dropdown-arrow {
  width: 16px;
  height: 16px;
  color: #6b7280;
  transition: transform 0.2s ease;
  flex-shrink: 0;
}

.user-info:hover .dropdown-arrow {
  transform: rotate(180deg);
}

.btn-ring {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 60px;
  height: 60px;
  margin: -30px 0 0 -30px;
  pointer-events: none;
  opacity: 0;
  transform: scale(0.8);
  transition: opacity 0.4s, transform 0.4s;
}
.action-btn:hover .btn-ring {
  opacity: 1;
  transform: scale(1);
}

/* 背景装饰 */
.bg-decor {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>

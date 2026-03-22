<template>
  <el-header class="top-bar">
    <div class="top-bar-bg"></div>

    <div class="top-bar-content">
      <div class="top-bar-left">
        <div class="logo-section" @click="goToCommunity">
          <div class="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <h1 class="app-title">社区交流</h1>
        </div>
      </div>
      <div class="top-bar-right">
        <div class="notification-bell">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
          <BadgeVue :count="3" />
        </div>

        <div class="message-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          <BadgeVue :count="5" />
        </div>

        <div class="user-section" @click="goToProfile">
          <div class="user-avatar">
            <img
              :src="user?.avatar_url || '/default-avatar.png'"
              alt="avatar"
            />
          </div>
          <div class="user-info">
            <span class="user-name">{{ user?.username || user?.email }}</span>
            <span class="user-role">{{ getRoleLabel(user?.role) }}</span>
          </div>
          <svg class="dropdown-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>
    </div>
  </el-header>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/api';
import { BadgeVue } from '@/components';

const router = useRouter();
const userStore = useUserStore();

const user = computed(() => userStore.user);

const getRoleLabel = (role?: string) => {
  const roleMap: Record<string, string> = {
    'candidate': '求职者',
    'interviewer': '面试官',
    'admin': '管理员',
    'user': '普通用户'
  };
  return roleMap[role || 'user'] || '普通用户';
};

const goToProfile = () => {
  router.push('/profile');
};

const goToCommunity = () => {
  router.push('/');
};
</script>

<style scoped>
.top-bar {
  width: 100%;
  position: relative;
  height: 60px;
  padding: 0;
  background: transparent;
  z-index: 100;
  box-sizing: border-box;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.top-bar-bg {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
}

.top-bar-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 24px;
  width: 100%;
  margin: 0;
  box-sizing: border-box;
}

.top-bar-left {
  display: flex;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.logo-icon {
  width: 34px;
  height: 34px;
  background: rgba(0, 0, 0, 0.95);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
}

.app-title {
  font-size: 16px;
  font-weight: 700;
  color: #000000;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.top-bar-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  color: #374151;
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.nav-link svg {
  width: 18px;
  height: 18px;
}

.nav-link:hover {
  background: rgba(0, 0, 0, 0.04);
  color: #000000;
}

.nav-link.router-link-active {
  background: rgba(0, 0, 0, 0.95);
  color: #ffffff;
}

.top-bar-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.notification-bell,
.message-icon {
  position: relative;
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.notification-bell:hover,
.message-icon:hover {
  background: rgba(0, 0, 0, 0.08);
}

.notification-bell svg,
.message-icon svg {
  width: 18px;
  height: 18px;
  color: #374151;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px 6px 6px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.user-section:hover {
  background: rgba(0, 0, 0, 0.08);
}

.user-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  overflow: hidden;
  background: rgba(0, 0, 0, 0.06);
  flex-shrink: 0;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-name {
  font-size: 12px;
  font-weight: 600;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.user-role {
  font-size: 10px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.dropdown-arrow {
  width: 14px;
  height: 14px;
  color: #6b7280;
  flex-shrink: 0;
}

@media (max-width: 1024px) {
  .nav-links {
    gap: 4px;
  }

  .nav-link {
    padding: 8px 12px;
  }

  .nav-link span {
    display: none;
  }
}

@media (max-width: 768px) {
  .top-bar-content {
    padding: 0 16px;
  }

  .top-bar-center {
    display: none;
  }

  .user-info {
    display: none;
  }

  .dropdown-arrow {
    display: none;
  }
}
</style>

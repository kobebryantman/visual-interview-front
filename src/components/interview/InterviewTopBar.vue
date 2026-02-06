<template>
  <div class="interview-top-bar">
    <div class="top-bar-bg"></div>
    
    <div class="top-bar-content">
      <div class="top-bar-left">
        <div class="logo-section" @click="goToHome">
          <div class="logo-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
              <line x1="8" y1="21" x2="16" y2="21"></line>
              <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
          </div>
          <h1 class="app-title">面试系统</h1>
        </div>
      </div>
      
      <div class="top-bar-center">
        <div class="nav-links">
          <router-link to="/interview/dashboard" class="nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
            <span>面试工作台</span>
          </router-link>
          <router-link to="/interview/room-manager" class="nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>房间管理</span>
          </router-link>
          <router-link to="/interview/schedule" class="nav-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>预定面试</span>
          </router-link>
        </div>
      </div>
      
      <div class="top-bar-right">
        
        
        <div class="notification-bell">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
          </svg>
          <div class="badge">3</div>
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
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/api';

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

const goToHome = () => {
  router.push('/');
};

const quickStartMeeting = () => {
  // 生成临时房间号
  const tempRoomId = Math.random().toString(36).substring(2, 11).toUpperCase();
  router.push(`/interview/room/${tempRoomId}?mode=quick`);
};
</script>

<style scoped>
.interview-top-bar {
  position: relative;
  height: 72px;
  background: transparent;
  z-index: 100;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.top-bar-bg {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.95);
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
  padding: 0 32px;
  max-width: 1600px;
  margin: 0 auto;
}

.top-bar-left {
  display: flex;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(79, 70, 229, 0.2);
}

.app-title {
  font-size: 18px;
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
  padding: 10px 18px;
  border-radius: 12px;
  color: #475569;
  text-decoration: none;
  font-size: 14px;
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
  color: #1e293b;
}

.nav-link.router-link-active {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(79, 70, 229, 0.25);
}

.top-bar-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.quick-actions {
  display: flex;
  align-items: center;
}

.btn-quick-start {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: linear-gradient(135deg, #10b981, #34d399);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  box-shadow: 0 2px 8px rgba(16, 185, 129, 0.25);
}

.btn-quick-start:hover {
  background: linear-gradient(135deg, #059669, #10b981);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
}

.btn-quick-start svg {
  width: 18px;
  height: 18px;
}

.notification-bell {
  position: relative;
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.notification-bell:hover {
  background: rgba(0, 0, 0, 0.08);
  transform: translateY(-1px);
}

.notification-bell svg {
  width: 20px;
  height: 20px;
  color: #475569;
}

.notification-bell .badge {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 20px;
  height: 20px;
  background: #ef4444;
  color: white;
  border-radius: 50%;
  font-size: 10px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(239, 68, 68, 0.3);
  border: 2px solid rgba(255, 255, 255, 0.9);
}

.user-section {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px 8px 8px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.user-section:hover {
  background: rgba(0, 0, 0, 0.08);
}

.user-avatar {
  width: 36px;
  height: 36px;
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
  font-size: 13px;
  font-weight: 600;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.user-role {
  font-size: 11px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.dropdown-arrow {
  width: 16px;
  height: 16px;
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
  
  .btn-quick-start span {
    display: none;
  }
  
  .btn-quick-start {
    padding: 10px;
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
  
  .btn-quick-start span {
    display: none;
  }
  
  .btn-quick-start {
    padding: 10px;
  }
}
</style>
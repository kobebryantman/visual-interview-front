<template>
  <div class="user-list-view">
    <div class="page-header">
      <h1 class="page-title">用户管理</h1>
      <p class="page-subtitle">管理系统用户和权限</p>
    </div>

    <div class="user-list-container">
      <div class="search-filter-bar">
        <div class="search-box">
          <input 
            type="text" 
            v-model="searchQuery" 
            placeholder="搜索用户..."
            class="search-input"
          />
          <button class="search-btn">搜索</button>
        </div>
        <div class="filter-options">
          <select v-model="roleFilter" class="filter-select">
            <option value="">所有角色</option>
            <option value="admin">管理员</option>
            <option value="user">普通用户</option>
          </select>
          <select v-model="verifiedFilter" class="filter-select">
            <option value="">所有状态</option>
            <option value="true">已验证</option>
            <option value="false">未验证</option>
          </select>
        </div>
      </div>

      <div class="user-table-wrapper">
        <table class="user-table">
          <thead>
            <tr>
              <th>用户ID</th>
              <th>头像</th>
              <th>用户名</th>
              <th>邮箱</th>
              <th>角色</th>
              <th>状态</th>
              <th>创建时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in filteredUsers" :key="user.id">
              <td>{{ user.id }}</td>
              <td>
                <div class="user-avatar">
                  <img 
                    v-if="user.avatar_url" 
                    :src="user.avatar_url" 
                    :alt="user.username || '用户'"
                  />
                  <div v-else class="avatar-placeholder">
                    {{ user.username?.charAt(0) || 'U' }}
                  </div>
                </div>
              </td>
              <td>
                <div class="user-info">
                  <div class="username">{{ user.username || '-' }}</div>
                  <div class="full-name">{{ user.full_name || '-' }}</div>
                </div>
              </td>
              <td>{{ user.email }}</td>
              <td>
                <span class="role-badge" :class="user.role">
                  {{ user.role }}
                </span>
              </td>
              <td>
                <span class="status-badge" :class="user.is_verified ? 'verified' : 'unverified'">
                  {{ user.is_verified ? '已验证' : '未验证' }}
                </span>
              </td>
              <td>{{ formatDate(user.created_at) }}</td>
              <td>
                <div class="action-buttons">
                  <button class="action-btn view" @click="openUserView(user)">查看</button>
                  <button class="action-btn edit" @click="openUserEdit(user)">编辑</button>
                  <button class="action-btn delete" @click="confirmDelete(user)">删除</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-if="users.length === 0" class="empty-state">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        </div>
        <h3>暂无用户数据</h3>
        <p>系统中还没有用户</p>
      </div>
    </div>

    <!-- 用户查看悬浮窗 -->
    <div v-if="showUserView" class="modal-overlay" @click="closeUserView">
      <div class="modal-content user-view-modal large" @click.stop>
        <div class="modal-header">
          <h3>用户详情</h3>
          <button class="close-btn" @click="closeUserView">×</button>
        </div>
        <div class="modal-body">
          <div class="user-detail-content">
            <div class="user-profile-section">
              <div class="user-avatar-large">
                <img 
                  v-if="selectedUser?.avatar_url" 
                  :src="selectedUser.avatar_url" 
                  :alt="selectedUser.username || '用户'"
                />
                <div v-else class="avatar-placeholder-large">
                  {{ selectedUser?.username?.charAt(0) || 'U' }}
                </div>
              </div>
              <div class="user-basic-info">
                <h4>{{ selectedUser?.username || '未知用户' }}</h4>
                <p class="user-email">{{ selectedUser?.email }}</p>
                <div class="user-meta">
                  <span class="meta-item">{{ selectedUser?.full_name || '-' }}</span>
                  <span class="meta-item">{{ formatDate(selectedUser?.created_at || '') }}</span>
                </div>
              </div>
            </div>

            <div class="user-stats-section">
              <h4>用户统计</h4>
              <div class="stats-grid">
                <div class="stat-card">
                  <div class="stat-value">{{ userStats.questions || 0 }}</div>
                  <div class="stat-label">提问数</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value">{{ userStats.answers || 0 }}</div>
                  <div class="stat-label">回答数</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value">{{ userStats.comments || 0 }}</div>
                  <div class="stat-label">评论数</div>
                </div>
                <div class="stat-card">
                  <div class="stat-value">{{ userStats.interviews || 0 }}</div>
                  <div class="stat-label">面试次数</div>
                </div>
              </div>
            </div>

            <div class="user-activity-section">
              <h4>最近活动</h4>
              <div class="activity-list">
                <div v-for="(activity, index) in userActivities" :key="index" class="activity-item">
                  <div class="activity-icon" :class="activity.type">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path v-if="activity.type === 'login'" d="M12 15v2m-6 4h12a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2zm10-10V7a4 4 0 0 0-8 0v4h8z"></path>
                      <path v-else-if="activity.type === 'question'" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      <path v-else-if="activity.type === 'interview'" d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline v-else-if="activity.type === 'comment'" points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline>
                    </svg>
                  </div>
                  <div class="activity-content">
                    <div class="activity-text">{{ activity.text }}</div>
                    <div class="activity-time">{{ activity.time }}</div>
                  </div>
                </div>
                <div v-if="userActivities.length === 0" class="empty-activity">
                  <p>暂无活动记录</p>
                </div>
              </div>
            </div>

            <div class="user-actions-section">
              <button class="btn-primary" @click="openUserEdit(selectedUser)">编辑用户</button>
              <button class="btn-secondary" @click="closeUserView">关闭</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 用户编辑悬浮窗 -->
    <div v-if="showUserEdit" class="modal-overlay" @click="closeUserEdit">
      <div class="modal-content user-edit-modal small" @click.stop>
        <div class="modal-header">
          <h3>用户操作</h3>
          <button class="close-btn" @click="closeUserEdit">×</button>
        </div>
        <div class="modal-body">
          <div class="user-edit-content">
            <div class="user-profile-mini">
              <div class="user-avatar-small">
                <img 
                  v-if="selectedUser?.avatar_url" 
                  :src="selectedUser.avatar_url" 
                  :alt="selectedUser.username || '用户'"
                />
                <div v-else class="avatar-placeholder-small">
                  {{ selectedUser?.username?.charAt(0) || 'U' }}
                </div>
              </div>
              <div class="user-info-mini">
                <h4>{{ selectedUser?.username || '未知用户' }}</h4>
                <p>{{ selectedUser?.email }}</p>
              </div>
            </div>

            <div class="action-buttons-grid full-width">
              <button 
                class="action-btn-warning" 
                @click="toggleBanUser"
                :class="{ active: editForm.is_banned }"
              >
                {{ editForm.is_banned ? '解除禁言' : '禁言用户' }}
              </button>
              <button 
                class="action-btn-danger" 
                @click="toggleBlockUser"
                :class="{ active: editForm.is_blocked }"
              >
                {{ editForm.is_blocked ? '解除拉黑' : '拉黑用户' }}
              </button>
              <button class="action-btn-success" @click="upgradeUser">
                升级权限
              </button>
              <button class="action-btn-secondary" @click="resetPassword">
                重置密码
              </button>
              <button class="action-btn-danger" @click="confirmDelete(selectedUser!)">
                删除用户
              </button>
            </div>

            <div class="modal-footer">
              <button class="btn-secondary" @click="closeUserEdit">关闭</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 删除确认悬浮窗 -->
    <div v-if="showDeleteConfirm" class="modal-overlay" @click="closeDeleteConfirm">
      <div class="modal-content delete-confirm-modal" @click.stop>
        <div class="modal-header">
          <h3>确认删除</h3>
          <button class="close-btn" @click="closeDeleteConfirm">×</button>
        </div>
        <div class="modal-body">
          <p>您确定要删除用户 <strong>{{ selectedUser?.username }}</strong> 吗？</p>
          <p class="delete-warning">此操作不可撤销，用户数据将被永久删除。</p>
          <div class="modal-footer">
            <button class="btn-secondary" @click="closeDeleteConfirm">取消</button>
            <button class="btn-danger" @click="deleteUser">删除</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { api } from "@/utils/user"

interface User {
  id: number;
  email: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  role: string;
  is_verified: boolean;
  is_banned?: boolean;
  is_blocked?: boolean;
  created_at: string;
  updated_at: string;
}

interface UserActivity {
  type: 'login' | 'question' | 'answer' | 'comment' | 'interview';
  text: string;
  time: string;
}

interface UserStats {
  questions?: number;
  answers?: number;
  comments?: number;
  interviews?: number;
}

const users = ref<User[]>([]);
const searchQuery = ref('');
const roleFilter = ref('');
const verifiedFilter = ref('');
const loading = ref(false);
const selectedUser = ref<User | null>(null);
const showUserView = ref(false);
const showUserEdit = ref(false);
const showDeleteConfirm = ref(false);
const userStats = ref<UserStats>({});
const userActivities = ref<UserActivity[]>([]);
const editForm = ref({
  username: '',
  full_name: '',
  email: '',
  avatar_url: '',
  bio: '',
  role: 'user',
  is_verified: false,
  is_banned: false,
  is_blocked: false
});

const filteredUsers = computed(() => {
  return users.value.filter(user => {
    const matchesSearch = !searchQuery.value || 
      user.username?.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      user.full_name?.toLowerCase().includes(searchQuery.value.toLowerCase());
    
    const matchesRole = !roleFilter.value || user.role === roleFilter.value;
    const matchesVerified = !verifiedFilter.value || 
      (verifiedFilter.value === 'true' && user.is_verified) ||
      (verifiedFilter.value === 'false' && !user.is_verified);
    
    return matchesSearch && matchesRole && matchesVerified;
  });
});

const fetchUsers = async () => {
  loading.value = true;
  try {
    const response = await api.get('/users/');
    
    if (response.status === 200) {
      users.value = response.data;
    } else {
      console.error('Failed to fetch users:', response.status);
    }
  } catch (error) {
    console.error('Error fetching users:', error);
  } finally {
    loading.value = false;
  }
};

const fetchUserDetails = (user: User) => {
  // 模拟用户统计数据
  userStats.value = {
    questions: Math.floor(Math.random() * 50),
    answers: Math.floor(Math.random() * 100),
    comments: Math.floor(Math.random() * 200),
    interviews: Math.floor(Math.random() * 20)
  };

  // 模拟用户活动数据
  userActivities.value = [
    {
      type: 'login',
      text: '用户登录系统',
      time: new Date().toLocaleString()
    },
    {
      type: 'question',
      text: '发布了新问题：如何使用Vue 3组合式API？',
      time: new Date(Date.now() - 3600000).toLocaleString()
    },
    {
      type: 'comment',
      text: '评论了问题：Vue 3的响应式原理是什么？',
      time: new Date(Date.now() - 7200000).toLocaleString()
    },
    {
      type: 'interview',
      text: '完成了一次模拟面试',
      time: new Date(Date.now() - 86400000).toLocaleString()
    }
  ];
};

const openUserView = (user: User) => {
  selectedUser.value = user;
  fetchUserDetails(user);
  showUserView.value = true;
};

const closeUserView = () => {
  showUserView.value = false;
  selectedUser.value = null;
};

const openUserEdit = (user: User | null) => {
  if (user) {
    selectedUser.value = user;
    editForm.value = {
      username: user.username || '',
      full_name: user.full_name || '',
      email: user.email,
      avatar_url: user.avatar_url || '',
      bio: user.bio || '',
      role: user.role,
      is_verified: user.is_verified,
      is_banned: user.is_banned || false,
      is_blocked: user.is_blocked || false
    };
  }
  showUserEdit.value = true;
};

const closeUserEdit = () => {
  showUserEdit.value = false;
  selectedUser.value = null;
};

const confirmDelete = (user: User) => {
  selectedUser.value = user;
  showDeleteConfirm.value = true;
};

const closeDeleteConfirm = () => {
  showDeleteConfirm.value = false;
  selectedUser.value = null;
};

const deleteUser = () => {
  if (selectedUser.value) {
    const index = users.value.findIndex(user => user.id === selectedUser.value?.id);
    if (index !== -1) {
      users.value.splice(index, 1);
    }
    closeDeleteConfirm();
  }
};

const toggleBanUser = () => {
  editForm.value.is_banned = !editForm.value.is_banned;
};

const toggleBlockUser = () => {
  editForm.value.is_blocked = !editForm.value.is_blocked;
};

const upgradeUser = () => {
  editForm.value.role = 'admin';
  alert('用户权限已升级为管理员');
};

const resetPassword = () => {
  alert('密码已重置为默认密码：123456');
};

const saveUserChanges = () => {
  if (selectedUser.value) {
    const index = users.value.findIndex(user => user.id === selectedUser.value?.id);
    if (index !== -1 && users.value[index]) {
      users.value[index] = {
        id: users.value[index].id,
        email: editForm.value.email,
        username: editForm.value.username,
        full_name: editForm.value.full_name,
        avatar_url: editForm.value.avatar_url,
        bio: editForm.value.bio,
        role: editForm.value.role,
        is_verified: editForm.value.is_verified,
        is_banned: editForm.value.is_banned,
        is_blocked: editForm.value.is_blocked,
        created_at: users.value[index].created_at,
        updated_at: users.value[index].updated_at
      };
    }
    closeUserEdit();
    alert('用户信息已保存');
  }
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString();
};

onMounted(() => {
  fetchUsers();
});
</script>

<style scoped>
.user-list-view {
  padding: 24px;
  min-height: 100vh;
  background: linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%);
}

.page-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 8px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.page-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.user-list-container {
  background: #ffffff;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.search-filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.search-box {
  display: flex;
  gap: 8px;
}

.search-input {
  padding: 10px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  width: 300px;
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.search-btn {
  padding: 10px 20px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.search-btn:hover {
  background: #2563eb;
  transform: translateY(-1px);
}

.filter-options {
  display: flex;
  gap: 12px;
}

.filter-select {
  padding: 10px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.user-table-wrapper {
  overflow-x: auto;
}

.user-table {
  width: 100%;
  border-collapse: collapse;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.user-table th {
  background: #f8fafc;
  padding: 16px;
  text-align: left;
  font-weight: 600;
  color: #334155;
  border-bottom: 2px solid #e2e8f0;
  font-size: 14px;
}

.user-table td {
  padding: 16px;
  border-bottom: 1px solid #e2e8f0;
  font-size: 14px;
  color: #334155;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f1f5f9;
}

.user-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  font-size: 16px;
  font-weight: 600;
  color: #64748b;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.username {
  font-weight: 600;
  color: #1e293b;
}

.full-name {
  font-size: 12px;
  color: #64748b;
}

.role-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.role-badge.admin {
  background: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
}

.role-badge.user {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.verified {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.status-badge.unverified {
  background: rgba(245, 158, 11, 0.1);
  color: #f59e0b;
}

.action-buttons {
  display: flex;
  gap: 8px;
}

.action-btn {
  padding: 6px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn.view {
  background: #f1f5f9;
  color: #334155;
}

.action-btn.edit {
  background: #dbeafe;
  color: #2563eb;
}

.action-btn.delete {
  background: #fee2e2;
  color: #dc2626;
}

.action-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 40px;
  text-align: center;
}

.empty-icon {
  width: 80px;
  height: 80px;
  color: #94a3b8;
  margin-bottom: 16px;
}

.empty-icon svg {
  width: 100%;
  height: 100%;
}

.empty-state h3 {
  font-size: 20px;
  font-weight: 600;
  color: #334155;
  margin: 0 0 8px 0;
}

.empty-state p {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

@media (max-width: 1200px) {
  .search-filter-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 16px;
  }
  
  .search-box {
    justify-content: center;
  }
  
  .filter-options {
    justify-content: center;
  }
}

/* 悬浮窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: modalFadeIn 0.3s ease;
}

@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e2e8f0;
}

.modal-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1e293b;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #64748b;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: #f1f5f9;
  color: #1e293b;
}

.modal-body {
  padding: 24px;
}

/* 悬浮窗尺寸样式 */
.modal-content.large {
  max-width: 900px;
  width: 90%;
}

.modal-content.small {
  max-width: 500px;
  width: 90%;
}

/* 用户查看样式 */
.user-view-modal {
  max-width: 700px;
}

.user-detail-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.user-profile-section {
  display: flex;
  align-items: center;
  gap: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
}

.user-avatar-large {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  overflow: hidden;
}

.user-avatar-large img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder-large {
  width: 100%;
  height: 100%;
  background: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #64748b;
  font-size: 32px;
}

.user-basic-info {
  flex: 1;
}

.user-basic-info h4 {
  margin: 0 0 8px 0;
  font-size: 20px;
  font-weight: 600;
  color: #1e293b;
}

.user-email {
  margin: 0 0 12px 0;
  color: #64748b;
}

.user-meta {
  display: flex;
  gap: 16px;
  font-size: 14px;
  color: #64748b;
}

.user-stats-section {
  padding: 20px;
  background: #f8fafc;
  border-radius: 8px;
}

.user-stats-section h4 {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 16px;
}

.stat-card {
  background: white;
  padding: 16px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #3b82f6;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 12px;
  color: #64748b;
}

.user-activity-section {
  padding-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
}

.user-activity-section h4 {
  margin: 0 0 16px 0;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.activity-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  background: #f8fafc;
  border-radius: 8px;
}

.activity-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.activity-icon.login {
  background: #dbeafe;
  color: #1e40af;
}

.activity-icon.question {
  background: #fef3c7;
  color: #92400e;
}

.activity-icon.comment {
  background: #d1fae5;
  color: #065f46;
}

.activity-icon.interview {
  background: #ede9fe;
  color: #5b21b6;
}

.activity-icon svg {
  width: 20px;
  height: 20px;
}

.activity-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.activity-text {
  font-size: 14px;
  color: #334155;
}

.activity-time {
  font-size: 12px;
  color: #64748b;
}

.empty-activity {
  text-align: center;
  padding: 40px 20px;
  color: #64748b;
}

.user-actions-section {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}

/* 用户编辑样式 */
.user-edit-modal {
  max-width: 700px;
}

.user-edit-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* 迷你用户信息样式 */
.user-profile-mini {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e2e8f0;
}

.user-avatar-small {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
}

.user-avatar-small img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder-small {
  width: 100%;
  height: 100%;
  background: #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  color: #64748b;
  font-size: 20px;
}

.user-info-mini {
  flex: 1;
}

.user-info-mini h4 {
  margin: 0 0 4px 0;
  font-size: 16px;
  font-weight: 600;
  color: #1e293b;
}

.user-info-mini p {
  margin: 0;
  font-size: 14px;
  color: #64748b;
}

/* 按钮网格样式 */
.action-buttons-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
}

.action-buttons-grid.full-width {
  grid-template-columns: 1fr;
}

.action-btn-warning {
  padding: 12px 16px;
  border: 1px solid #f59e0b;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
  color: #f59e0b;
  text-align: center;
}

.action-btn-warning:hover,
.action-btn-warning.active {
  background: #f59e0b;
  color: white;
}

.action-btn-danger {
  padding: 12px 16px;
  border: 1px solid #ef4444;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
  color: #ef4444;
  text-align: center;
}

.action-btn-danger:hover,
.action-btn-danger.active {
  background: #ef4444;
  color: white;
}

.action-btn-success {
  padding: 12px 16px;
  border: 1px solid #10b981;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
  color: #10b981;
  text-align: center;
}

.action-btn-success:hover {
  background: #10b981;
  color: white;
}

.action-btn-secondary {
  padding: 12px 16px;
  border: 1px solid #64748b;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  background: white;
  color: #64748b;
  text-align: center;
}

.action-btn-secondary:hover {
  background: #64748b;
  color: white;
}

.modal-footer {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 20px;
}

/* 删除确认样式 */
.delete-confirm-modal {
  max-width: 400px;
}

.delete-warning {
  color: #ef4444;
  font-size: 14px;
  margin: 12px 0 24px 0;
}

/* 按钮样式 */
.btn-primary {
  padding: 10px 20px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background: #2563eb;
  transform: translateY(-1px);
}

.btn-secondary {
  padding: 10px 20px;
  background: #64748b;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: #475569;
  transform: translateY(-1px);
}

.btn-danger {
  padding: 10px 20px;
  background: #ef4444;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-danger:hover {
  background: #dc2626;
  transform: translateY(-1px);
}

@media (max-width: 768px) {
  .user-profile-section {
    flex-direction: column;
    text-align: center;
  }

  .modal-content {
    margin: 10px;
    max-height: 95vh;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .action-buttons-grid {
    grid-template-columns: 1fr;
  }

  .user-actions-section,
  .modal-footer {
    flex-direction: column;
  }
}
</style>
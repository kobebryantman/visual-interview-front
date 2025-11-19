<template>
  <div class="profile-page">
    <div class="profile-container">
      <!-- 页面标题 -->
      <h1 class="page-title">个人信息</h1>

      <!-- 用户信息卡片 -->
      <div class="profile-card">
        <!-- 用户头像 -->
        <div class="avatar-section">
          <img
            :src="userInfo?.avatar || '/default-avatar.png'"
            alt="用户头像"
            class="avatar"
          />
        </div>

        <!-- 用户基本信息 -->
        <div class="info-section">
          <div class="info-row">
            <label>用户名：</label>
            <span>{{ userInfo?.username }}</span>
          </div>
          <div class="info-row">
            <label>邮箱：</label>
            <span>{{ userInfo?.email }}</span>
          </div>
          <div class="info-row">
            <label>手机号：</label>
            <span>{{ userInfo?.phone || '未填写' }}</span>
          </div>
          <div class="info-row">
            <label>注册时间：</label>
            <span>{{ formatDate(userInfo?.createdAt) }}</span>
          </div>
          <div class="info-row">
            <label>用户状态：</label>
            <span :class="['status', userInfo?.isActive ? 'active' : 'inactive']">
              {{ userInfo?.isActive ? '正常' : '已禁用' }}
            </span>
          </div>
        </div>
      </div>

      <!-- 可选：编辑按钮（可链接到编辑页面） -->
      <div class="actions">
        <button class="edit-btn" @click="goToEdit">编辑资料</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

// 📦 用户信息接口定义
interface UserInfo {
  id: number
  username: string
  email: string
  phone?: string
  avatar?: string
  isActive: boolean
  createdAt: string // ISO 日期字符串，如 "2024-01-01T00:00:00Z"
}

// 📦 响应式用户信息
const userInfo = ref<UserInfo | null>(null)

// 📦 模拟从接口获取用户信息
const fetchUserInfo = async () => {
  try {
    // 模拟 JSON 接口返回的用户信息
    // 实际项目中这里应该是调用真实的 API，比如：
    // const res = await fetch('/api/user/profile')
    // const data = await res.json()
    // userInfo.value = data

    // 🔁 模拟接口返回的数据（JSON 格式，见下方）
    setTimeout(() => {
      userInfo.value = {
        id: 1,
        username: '张三',
        email: 'zhangsan@example.com',
        phone: '138****8888',
        avatar: '', // 可以放图片 URL，比如 '/avatars/zhangsan.jpg'
        isActive: true,
        createdAt: '2024-01-15T10:30:00Z',
      }
    }, 500) // 模拟网络请求延迟
  } catch (error) {
    console.error('获取用户信息失败:', error)
  }
}

// 📦 格式化日期显示
const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

// 📦 跳转到编辑页面（可扩展）
const goToEdit = () => {
  // 例如：跳转到 /profile/edit
  console.log('跳转到编辑页面')
  // router.push('/profile/edit') // 如果你使用了 Vue Router
}

// 页面加载时获取用户信息
onMounted(() => {
  fetchUserInfo()
})
</script>

<style scoped>
.profile-page {
  padding: 20px;
  background: #f5f5f5;
  min-height: 100vh;
}

.profile-container {
  max-width: 600px;
  margin: 0 auto;
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.page-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 24px;
  text-align: center;
}

.profile-card {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

.avatar-section {
  flex-shrink: 0;
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #eee;
}

.info-section {
  flex: 1;
}

.info-row {
  display: flex;
  margin-bottom: 16px;
  font-size: 16px;
}

.info-row label {
  font-weight: 600;
  min-width: 100px;
  color: #374151;
}

.info-row span {
  color: #6b7280;
}

.status {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
}

.status.active {
  background: #dcfce7;
  color: #166534;
}

.status.inactive {
  background: #fee2e2;
  color: #991b1b;
}

.actions {
  text-align: center;
  margin-top: 24px;
}

.edit-btn {
  background: #3b82f6;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

.edit-btn:hover {
  background: #2563eb;
}
</style>
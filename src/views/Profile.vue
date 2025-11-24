<template>
  <div class="user-center">

    <!-- 背景光影 -->
    <svg class="bg-glow" viewBox="0 0 600 400">
      <defs>
        <radialGradient id="pageGlow" cx="50%" cy="30%" r="60%">
          <stop offset="0%" stop-color="rgba(99,102,241,0.18)" />
          <stop offset="100%" stop-color="transparent" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="160" r="200" fill="url(#pageGlow)" />
    </svg>

    <!-- 主体布局 -->
    <div class="layout">

      <!-- 左侧个人信息栏 -->
      <aside class="sidebar" ref="sidebarRef">

        <div class="avatar-box" ref="avatarRef">

          <!-- 光圈背景 -->
          <svg width="150" height="150">
            <defs>
              <radialGradient id="avatarHalo" cx="50%" cy="50%" r="70%">
                <stop offset="0%" stop-color="rgba(139,92,246,0.4)" />
                <stop offset="100%" stop-color="rgba(59,130,246,0.05)" />
              </radialGradient>
            </defs>
            <circle cx="75" cy="75" r="70" fill="url(#avatarHalo)" />
          </svg>

          <img
            :src="user?.avatar || '/default-avatar.png'"
            alt="avatar"
            class="avatar-img"
          />
        </div>

        <h2 class="username">{{ user?.username }}</h2>
        <p class="email">{{ user?.email }}</p>

        <button class="edit-profile-btn" @click="editProfile">
          编辑资料
        </button>

        <div class="menu">
          <button class="menu-btn">账号信息</button>
          <button class="menu-btn">安全设置</button>
          <button class="menu-btn">登录历史</button>
          <button class="menu-btn">通知偏好</button>
        </div>

      </aside>

      <!-- 右侧内容区（多卡片风格） -->
      <main class="content" ref="contentRef">

        <!-- 卡片：账号信息 -->
        <section class="card">
          <h3 class="card-title">账号信息</h3>

          <div class="info-row">
            <label>ID</label><span>{{ user?.id }}</span>
          </div>

          <div class="info-row">
            <label>用户名</label><span>{{ user?.username }}</span>
          </div>

          <div class="info-row">
            <label>邮箱</label><span>{{ user?.email }}</span>
          </div>

          <div class="info-row">
            <label>手机号</label><span>{{ user?.phone || "未绑定" }}</span>
          </div>

          <div class="info-row">
            <label>注册时间</label>
            <span>{{ formatDate(user?.createdAt) }}</span>
          </div>
        </section>

        <!-- 卡片：安全信息 -->
        <section class="card">
          <h3 class="card-title">安全设置</h3>

          <div class="info-row">
            <label>账户状态</label>
            <span :class="['status', user?.isActive ? 'active' : 'inactive']">
              {{ user?.isActive ? "正常" : "已禁用" }}
            </span>
          </div>

          <button class="action-btn">修改密码</button>
          <button class="action-btn">绑定二步验证</button>
        </section>

        <!-- 卡片：操作 -->
        <section class="card">
          <h3 class="card-title">操作</h3>
          <button class="danger-btn">退出登录</button>
          <button class="danger-btn">删除账号</button>
        </section>

      </main>

    </div>
  </div>
</template>


<script setup lang="ts">
import { ref, onMounted } from "vue";
import gsap from "gsap";

interface UserInfo {
  id: number;
  username: string;
  email: string;
  phone?: string;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
}

const user = ref<UserInfo | null>(null);

const sidebarRef = ref();
const avatarRef = ref();
const contentRef = ref();

const fetchUser = () => {
  user.value = {
    id: 1,
    username: "张三",
    email: "zhangsan@example.com",
    phone: "13800001111",
    avatar: "",
    isActive: true,
    createdAt: "2024-01-01T10:00:00Z",
  };
};

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const editProfile = () => console.log("编辑用户资料");

onMounted(() => {
  fetchUser();

  // 左侧淡入
  gsap.from(sidebarRef.value, {
    opacity: 0,
    x: -20,
    duration: 1.2,
    ease: "power3.out",
  });

  // 头像漂浮
  gsap.to(avatarRef.value, {
    y: -6,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });

  // 右侧内容淡入
  gsap.from(contentRef.value, {
    opacity: 0,
    y: 20,
    duration: 1.2,
    ease: "power3.out",
    delay: 0.1,
  });
});
</script>

<style scoped>
.user-center {
  min-height: 100vh;
  background: white;
  position: relative;
  padding-top: 40px;
}

.bg-glow {
  position: absolute;
  top: 0;
  width: 100%;
  height: 350px;
  z-index: 0;
  pointer-events: none;
}

.layout {
  display: flex;
  gap: 40px;
  width: 1200px;
  margin: auto;
  position: relative;
}

/* 左侧栏 */
.sidebar {
  width: 280px;
  background: #ffffffdd;
  padding: 28px;
  border-radius: 16px;
  box-shadow: 0 5px 25px rgba(0,0,0,0.06);
  text-align: center;
}

.avatar-box {
  width: 150px;
  height: 150px;
  margin: 0 auto 20px;
  position: relative;
}

.avatar-img {
  width: 95px;
  height: 95px;
  border-radius: 50%;
  position: absolute;
  top: 28px;
  left: 28px;
  object-fit: cover;
}

.username {
  font-size: 20px;
  font-weight: 600;
  margin-top: 6px;
}

.email {
  font-size: 14px;
  color: #6b7280;
}

.edit-profile-btn {
  width: 100%;
  padding: 10px;
  background: #000000;
  color: white;
  border-radius: 8px;
  margin-top: 16px;
  cursor: pointer;
}

.menu {
  margin-top: 28px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.menu-btn {
  width: 100%;
  padding: 10px;
  background: #f3f4f6;
  border-radius: 8px;
  text-align: left;
  cursor: pointer;
}

/* 内容区 */
.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.card {
  padding: 24px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.06);
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f3f4f6;
}

.info-row label {
  color: #6b7280;
}

.status {
  padding: 4px 8px;
  border-radius: 6px;
}
.status.active {
  background: #def7ec;
  color: #047857;
}
.status.inactive {
  background: #fee2e2;
  color: #b91c1c;
}

.action-btn {
  margin-top: 12px;
  padding: 10px;
  width: 160px;
  background: #bebebe;
  color: white;
  border-radius: 8px;
}

.danger-btn {
  padding: 10px;
  background: #747474;
  color: white;
  border-radius: 8px;
  margin-right: 10px;
}
</style>

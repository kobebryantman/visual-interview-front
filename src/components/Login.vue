<template>
  <div class="login-wrap">
    <div class="login-bg"></div>
    
    <div class="login-container">
      <div class="login-card">
        <div class="card-header">
          <h1 class="title">欢迎回来</h1>
          <p class="subtitle">登录你的账户</p>
        </div>

        <form class="login-form" @submit.prevent="handleSubmit">
          <div class="input-group">
            <input id="user" v-model="user" type="text" required placeholder=" " />
            <label for="user">用户名 / 邮箱</label>
          </div>

          <div class="input-group">
            <input
              id="pwd"
              v-model="pwd"
              :type="showPwd ? 'text' : 'password'"
              required
              placeholder=" "
              autocomplete="current-password"
            />
            <label for="pwd">密码</label>
            <button type="button" class="eye-btn" @click="toggleEye">
              <svg v-if="!showPwd" viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4-8-11-8-11 8-11 8 4 8 11 8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              <svg v-else viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            </button>
          </div>

          <button class="submit-btn" type="submit">
            <span>登录</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </form>

        <div class="card-footer">
          <a @click="switchLoginRegister">还没有账号？去注册</a>
          <a @click="$emit('toReset')">忘记密码</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import gsap from "gsap";
import { useRouter } from "vue-router";
import { api } from "@/utils/user"
import { useUserStore } from "@/stores/api"

const user = ref("");
const pwd = ref("");
const showPwd = ref(false);

const router = useRouter();
const userStore = useUserStore();

const toggleEye = () => {
  showPwd.value = !showPwd.value;
};

async function handleSubmit() {
  try {
    const payload = { "email": user.value, "password": pwd.value};
    const res = await api.post("/login/", payload);
    console.log("登录响应:", res.data);
    
    const token = res.data.access_token;
    console.log("获取到的token:", token);
    
    localStorage.setItem("token", token);
    console.log("Token已存储到localStorage:", localStorage.getItem("token"));
    
    const userData = await api.get("/users/me");
    console.log("用户数据:", userData.data);
    
    userStore.login(userData.data, token);
    console.log("UserStore状态:", {
      isLoggedIn: userStore.isLoggedIn,
      token: userStore.token,
      user: userStore.user
    });
    
    if (userData.data.role === 'admin') {
      router.push("/admin/dashboard");
    } else {
      router.push("/layout");
    }
  } catch (error) {
    console.error("登录失败:", error);
    alert("登录失败，请检查邮箱和密码");
  }
}

const switchLoginRegister = () => {
  router.push("/register")
};

onMounted(() => {
  gsap.from(".login-card", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  });
});
</script>

<style scoped>
.login-wrap {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #fafbfc 0%, #f0f2f5 100%);
  position: relative;
  overflow: hidden;
  padding: 20px;
  box-sizing: border-box;
}

.login-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 40%, rgba(0, 0, 0, 0.03) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(0, 0, 0, 0.02) 0%, transparent 50%);
  pointer-events: none;
}

.login-container {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 440px;
  box-sizing: border-box;
}

.login-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  border: 1px solid rgba(0, 0, 0, 0.06);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  padding: 40px 32px;
  box-sizing: border-box;
}

.card-header {
  text-align: center;
  margin-bottom: 32px;
}

.title {
  font-size: 28px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 8px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.input-group {
  position: relative;
  width: 100%;
  box-sizing: border-box;
}

.input-group input {
  width: 100%;
  padding: 14px 44px 14px 14px;
  background: rgba(0, 0, 0, 0.03);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 10px;
  font-size: 14px;
  color: #000000;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  box-sizing: border-box;
}

.input-group input::placeholder {
  color: #9ca3af;
}

.input-group input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.95);
  border-color: #000000;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.08);
}

.input-group label {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  padding: 0 4px;
  font-size: 14px;
  color: #9ca3af;
  pointer-events: none;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.input-group input:not(:placeholder-shown) + label,
.input-group input:focus + label,
.input-group input:-webkit-autofill + label {
  top: 0;
  transform: translateY(-50%) scale(0.85);
  background: rgba(255, 255, 255, 0.95);
  font-size: 12px;
  color: #000000;
}

.eye-btn {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  transition: all 0.2s ease;
}

.eye-btn:hover {
  color: #000000;
  transform: translateY(-50%) scale(1.1);
}

.eye-btn svg {
  width: 18px;
  height: 18px;
}

.submit-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, #000000 0%, #1a1a1a 100%);
  color: #ffffff;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.submit-btn:active {
  transform: translateY(0);
}

.submit-btn svg {
  width: 18px;
  height: 18px;
  transition: transform 0.3s ease;
}

.submit-btn:hover svg {
  transform: translateX(4px);
}

.card-footer {
  margin-top: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.card-footer a {
  color: #000000;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: color 0.2s ease;
}

.card-footer a:hover {
  color: #374151;
  text-decoration: underline;
}

@media (max-width: 480px) {
  .login-wrap {
    padding: 12px;
  }

  .login-card {
    padding: 28px 20px;
  }

  .title {
    font-size: 24px;
  }

  .card-footer {
    flex-direction: column;
    gap: 12px;
    align-items: center;
  }
}
</style>
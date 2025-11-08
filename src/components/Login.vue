<!-- LoginPage.vue  只负责颜值与动效，接口逻辑留空等你来 -->
<template>
  <div class="login-wrap">
    <!-- 左侧装饰 -->
    <div class="deco-left">
      <svg viewBox="0 0 200 200" class="blob">
        <path
          d="M40,-60C50,-45 55,-25 55,0C55,25 50,50 35,65C20,80 -5,85 -30,75C-55,65 -80,45 -85,20C-90,-5 -75,-35 -55,-50C-35,-65 -10,-65 10,-55C30,-45 45,-25 40,-60Z"
        />
      </svg>
    </div>
    <transition name="fade">
      <div v-if="loginregister" class="login-card">
        <h1 class="title">Welcome !</h1>

        <!-- 头像占位 -->
        <div class="avatar">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" fill="none" stroke="var(--c-brand)" stroke-width="2" />
            <circle cx="50" cy="38" r="12" fill="var(--c-brand)" />
            <path d="M50 58c-18 0-28 12-28 24h56c0-12-10-24-28-24z" fill="var(--c-brand)" />
          </svg>
        </div>

        <!-- 表单区域（接口留空） -->
        <form class="form" @submit.prevent="handleSubmit">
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
            />
            <label for="pwd">密码</label>
            <!-- 显隐密码 -->
            <button type="button" class="eye" @click="toggleEye">
              <svg viewBox="0 0 24 24" width="20">
                <path
                  v-if="!showPwd"
                  d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5C21.27 7.61 17 4.5 12 4.5zm0 12c-2.48 0-4.5-2.02-4.5-4.5S9.52 7.5 12 7.5s4.5 2.02 4.5 4.5-2.02 4.5-4.5 4.5z"
                />
                <path
                  v-else
                  d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L21.73 22 20.46 20.73 4.27 4.5 2 4.27z"
                />
              </svg>
            </button>
          </div>

          <button class="submit" type="submit">
            <span class="txt">登录</span>
            <svg class="arrow" viewBox="0 0 24 24"><path d="M16 12l-6-6v5H4v2h6v5z" /></svg>
          </button>
        </form>

        <!-- 底部辅助 -->
        <div class="extras">
          <a @click="switchLoginRegister">还没有账号？去注册</a>
          <a @click="$emit('toReset')">忘记密码</a>
        </div>
      </div>

      <div v-else="loginregister" class="login-card">
        <h1 class="title">注册</h1>
        <!-- 修改标题 -->

        <!-- 头像占位（和登录一样） -->
        <div class="avatar">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" fill="none" stroke="var(--c-brand)" stroke-width="2" />
            <circle cx="50" cy="38" r="12" fill="var(--c-brand)" />
            <path d="M50 58c-18 0-28 12-28 24h56c0-12-10-24-28-24z" fill="var(--c-brand)" />
          </svg>
        </div>

        <!-- 表单区域（改为注册字段） -->
        <form class="form" @submit.prevent="handleSubmit">
          <div class="input-group">
            <input id="user" v-model="user" type="text" required placeholder=" " />
            <label for="user">用户名</label>
          </div>

          <div class="input-group">
            <input id="email" v-model="email" type="email" required placeholder=" " />
            <label for="email">邮箱</label>
          </div>

          <div class="input-group">
            <input
              id="pwd"
              v-model="pwd"
              :type="showPwd ? 'text' : 'password'"
              required
              placeholder=" "
            />
            <label for="pwd">密码</label>
            <button type="button" class="eye" @click="toggleEye">
              <svg viewBox="0 0 24 24" width="20">
                <path
                  v-if="!showPwd"
                  d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5C21.27 7.61 17 4.5 12 4.5zm0 12c-2.48 0-4.5-2.02-4.5-4.5S9.52 7.5 12 7.5s4.5 2.02 4.5 4.5-2.02 4.5-4.5 4.5z"
                />
                <path
                  v-else
                  d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L21.73 22 20.46 20.73 4.27 4.5 2 4.27z"
                />
              </svg>
            </button>
          </div>

          <!-- 可选：确认密码 -->
          <div class="input-group">
            <input
              id="confirmPwd"
              v-model="confirmPwd"
              :type="showConfirmPwd ? 'text' : 'password'"
              required
              placeholder=" "
            />
            <label for="confirmPwd">确认密码</label>
            <button type="button" class="eye" @click="toggleConfirmEye">
              <svg viewBox="0 0 24 24" width="20">
                <!-- 和上面一样的眼睛图标，略 -->
                <path
                  v-if="!showConfirmPwd"
                  d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5C21.27 7.61 17 4.5 12 4.5zm0 12c-2.48 0-4.5-2.02-4.5-4.5S9.52 7.5 12 7.5s4.5 2.02 4.5 4.5-2.02 4.5-4.5 4.5z"
                />
                <path
                  v-else
                  d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L21.73 22 20.46 20.73 4.27 4.5 2 4.27z"
                />
              </svg>
            </button>
          </div>

          <button class="submit" type="submit">
            <span class="txt">注册</span>
            <!-- 修改按钮文字 -->
            <svg class="arrow" viewBox="0 0 24 24">
              <path d="M16 12l-6-6v5H4v2h6v5z" />
            </svg>
          </button>
        </form>

        <!-- 底部辅助链接（改为注册相关） -->
        <div class="extras">
          <a @click="switchLoginRegister">已有账号？去登录</a>
          <!-- 修改链接文字 -->
          <a @click="$emit('toReset')">忘记密码</a>
        </div>
      </div>
    </transition>

    <!-- 右侧动态粒子 -->
    <div class="particles" ref="particles"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import gsap from "gsap";

/* ===== 仅动效相关，接口逻辑留空 ===== */
const user = ref("");
const pwd = ref("");
const showPwd = ref(false);
const particles = ref<HTMLElement>();
const loginregister = ref(true);
function toggleEye() {
  showPwd.value = !showPwd.value;
  gsap.from(".eye path", { scale: 0.6, duration: 0.2, transformOrigin: "center" });
}

function handleSubmit() {
  // TODO: 你的登录接口调用
  console.log("submit →", { user: user.value, pwd: pwd.value });
}

// 表单字段

const email = ref("");

const confirmPwd = ref("");

const showConfirmPwd = ref(false);

// 切换密码可见性
const toggleConfirmEye = () => (showConfirmPwd.value = !showConfirmPwd.value);

// 提交表单（示例，可接入 API）
const handleRegister = () => {
  if (pwd.value !== confirmPwd.value) {
    alert("两次密码输入不一致！");
    return;
  }
  console.log("注册数据：", { user: user.value, email: email.value, pwd: pwd.value });
  // TODO: 调用注册接口
};
const switchLoginRegister = () => {
  loginregister.value = !loginregister.value;
};
/* 粒子背景 */
onMounted(() => {
  const p = particles.value!;
  for (let i = 0; i < 60; i++) {
    const dot = document.createElement("div");
    dot.className = "dot";
    p.appendChild(dot);
    gsap.set(dot, {
      x: gsap.utils.random(0, p.offsetWidth),
      y: gsap.utils.random(0, p.offsetHeight),
      scale: gsap.utils.random(0.4, 1.2),
      opacity: gsap.utils.random(0.2, 0.8),
    });
    gsap.to(dot, {
      y: "+=20",
      opacity: 0,
      duration: gsap.utils.random(2, 4),
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }

  /* 卡片入场 */
  gsap.from(".login-card", { y: 60, opacity: 0, scale: 0.95, duration: 1, ease: "power3.out" });
});
</script>

<style scoped lang="css">
.login-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: var(--c-bg);
  overflow: hidden;
  position: relative;
  /* 主题色 */
  --c-brand: #3b82f6;
  --c-bg: #f3f4f6;
  --c-text: #1f2937;
}

/* 左侧装饰 blob */
.deco-left {
  position: absolute;
  left: -50px;
  top: 10%;
  width: 300px;
  height: 300px;
  animation: float 6s ease-in-out infinite;
}
.blob {
  width: 100%;
  height: 100%;
  fill: var(--c-brand);
  opacity: 0.08;
}
@keyframes float {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(8deg);
  }
}

.login-register {
  position: relative;
  z-index: 2;
  width: 380px;
  padding: 48px 40px;
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
}
/* 登录卡片 */
.login-card {
  position: absolute;
  z-index: 2;
  width: 380px;
  padding: 48px 40px;
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
}

.title {
  text-align: center;
  font-size: 28px;
  font-weight: 700;
  color: var(--c-text);
  margin-bottom: 32px;
}

.avatar {
  margin: 0 auto 24px;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(59, 130, 246, 0.05);
}
.avatar svg {
  width: 60px;
  height: 60px;
  --c-brand: #3b82f6;
}

/* 输入组 */
.input-group {
  position: relative;
  margin-bottom: 24px;
}
.input-group input {
  width: 100%;
  padding: 14px 12px 6px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 15px;
  background: #fff;
  transition: border-color 0.3s, box-shadow 0.3s;
}
.input-group input:focus {
  outline: none;
  border-color: var(--c-brand);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15);
}
.input-group label {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: #fff;
  padding: 0 4px;
  font-size: 14px;
  color: #9ca3af;
  pointer-events: none;
  transition: all 0.2s;
}
.input-group input:not(:placeholder-shown) + label,
.input-group input:focus + label {
  top: 0;
  font-size: 12px;
  color: var(--c-brand);
}
.eye {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  transition: transform 0.2s;
}
.eye:hover {
  transform: translateY(-50%) scale(1.15);
}

/* 登录按钮 */
.submit {
  position: relative;
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  background: var(--c-brand);
  cursor: pointer;
  overflow: hidden;
  transition: background 0.3s;
}
.submit:hover {
  background: #2563eb;
}
.arrow {
  width: 20px;
  height: 20px;
  fill: #fff;
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  transition: transform 0.3s;
}
.submit:hover .arrow {
  transform: translate(4px, -50%);
}

/* 底部链接 */
.extras {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
  font-size: 13px;
}
.extras a {
  color: #6b7280;
  cursor: pointer;
  transition: color 0.2s;
}
.extras a:hover {
  color: var(--c-brand);
}

/* 右侧粒子 */
.particles {
  position: absolute;
  right: 0;
  top: 0;
  width: 40%;
  height: 100%;
  pointer-events: none;
}
::v-deep .dot {
  position: absolute;
  width: 4px;
  height: 4px;
  background: var(--c-brand);
  border-radius: 50%;
  opacity: 0;
}

/* 淡入淡出动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

<template>
  <div class="register-wrap">
    <div class="register-bg"></div>
    
    <div class="register-container">
      <div class="register-card">
        <div class="card-header">
          <h1 class="title">创建账户</h1>
          <p class="subtitle">开始你的面试之旅</p>
        </div>

        <form class="register-form" @submit.prevent="handleSubmit">
          <div class="role-selector">
            <label class="role-option" :class="{ 'is-active': role === 'candidate' }">
              <input type="radio" v-model="role" value="candidate" name="role" />
              <div class="role-content">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span>求职者</span>
              </div>
            </label>
            <label class="role-option" :class="{ 'is-active': role === 'interviewer' }">
              <input type="radio" v-model="role" value="interviewer" name="role" />
              <div class="role-content">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <span>面试官</span>
              </div>
            </label>
          </div>

          <!-- 求职者注册 -->
          <template v-if="role === 'candidate'">
            <div class="input-group">
              <input id="user" v-model="user" type="text" required placeholder=" " />
              <label for="user">用户名</label>
            </div>

            <div class="input-group">
              <input id="email" v-model="email" type="email" required placeholder=" " />
              <label for="email">邮箱</label>
            </div>
          </template>

          <!-- 面试官/企业注册 -->
          <template v-else>
            <div class="input-group">
              <input id="user" v-model="user" type="text" required placeholder=" " />
              <label for="user">用户名</label>
            </div>

            <div class="input-group">
              <input id="email" v-model="email" type="email" required placeholder=" " />
              <label for="email">邮箱</label>
            </div>

            <div class="input-group">
              <input id="companyName" v-model="companyName" type="text" required placeholder=" " />
              <label for="companyName">公司名称</label>
            </div>

            <div class="input-group">
              <input id="companySize" v-model="companySize" type="text" placeholder=" " />
              <label for="companySize">公司规模</label>
            </div>

            <div class="input-group">
              <input id="industry" v-model="industry" type="text" placeholder=" " />
              <label for="industry">所属行业</label>
            </div>

            <div class="input-group">
              <input id="contactEmail" v-model="contactEmail" type="email" placeholder=" " />
              <label for="contactEmail">联系邮箱</label>
            </div>

            <div class="input-group">
              <input id="contactPhone" v-model="contactPhone" type="tel" placeholder=" " />
              <label for="contactPhone">联系电话</label>
            </div>

            <div class="input-group">
              <input id="website" v-model="website" type="url" placeholder=" " />
              <label for="website">公司网站</label>
            </div>
          </template>

          <div class="input-group">
            <input
              id="pwd"
              v-model="pwd"
              :type="showPwd ? 'text' : 'password'"
              required
              placeholder=" "
              autocomplete="new-password"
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

          <div class="input-group">
            <input
              id="confirmPwd"
              v-model="confirmPwd"
              :type="showConfirmPwd ? 'text' : 'password'"
              required
              placeholder=" "
              autocomplete="new-password"
            />
            <label for="confirmPwd">确认密码</label>
            <button type="button" class="eye-btn" @click="toggleConfirmEye">
              <svg v-if="!showConfirmPwd" viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2">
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
            <span>注册</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </form>

        <div class="card-footer">
          <span>已有账号？</span>
          <a @click="switchLoginRegister">立即登录</a>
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

const user = ref("");
const email = ref("");
const pwd = ref("");
const confirmPwd = ref("");
const role = ref<"candidate" | "interviewer">("candidate");
const showPwd = ref(false);
const showConfirmPwd = ref(false);

// 企业额外字段
const companyName = ref("");
const companySize = ref("");
const industry = ref("");
const contactEmail = ref("");
const contactPhone = ref("");
const website = ref("");

const router = useRouter();

const toggleEye = () => {
  showPwd.value = !showPwd.value;
};

const toggleConfirmEye = () => {
  showConfirmPwd.value = !showConfirmPwd.value;
};

const handleSubmit = async () => {
  if (pwd.value !== confirmPwd.value) {
    alert("两次输入的密码不一致！");
    return;
  }

  if (pwd.value.length < 6) {
    alert("密码长度至少为6位！");
    return;
  }

  try {
    if (role.value === "interviewer") {
      // 企业注册
      const enterpriseData: Record<string, string | undefined> = {
        username: user.value,
        email: email.value,
        role: role.value,
        password: pwd.value,
        re_password: confirmPwd.value,
        company_name: companyName.value,
      };
      if (companySize.value) enterpriseData.company_size = companySize.value;
      if (industry.value) enterpriseData.industry = industry.value;
      if (contactEmail.value) enterpriseData.contact_email = contactEmail.value;
      if (contactPhone.value) enterpriseData.contact_phone = contactPhone.value;
      if (website.value) enterpriseData.website = website.value;

      await api.post("/register/enterprise", enterpriseData);
    } else {
      // 求职者注册
      await api.post("/register", {
        username: user.value,
        email: email.value,
        role: role.value,
        password: pwd.value,
        re_password: confirmPwd.value,
      });
    }
    alert("注册成功！");
    router.push("/login");
  } catch (error) {
    console.error("注册失败:", error);
    alert("注册失败，请检查输入信息！");
  }
};

const switchLoginRegister = () => {
  router.push("/login");
};

onMounted(() => {
  gsap.from(".register-card", {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  });
});
</script>

<style scoped>
.register-wrap {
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

.register-bg {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 30% 40%, rgba(0, 0, 0, 0.03) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(0, 0, 0, 0.02) 0%, transparent 50%);
  pointer-events: none;
}

.register-container {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 440px;
  box-sizing: border-box;
}

.register-card {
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

.register-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.role-selector {
  display: flex;
  gap: 12px;
  margin-bottom: 8px;
}

.role-option {
  flex: 1;
  position: relative;
  cursor: pointer;
}

.role-option input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.role-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 16px 12px;
  background: rgba(0, 0, 0, 0.03);
  border: 2px solid rgba(0, 0, 0, 0.06);
  border-radius: 12px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.role-content svg {
  width: 24px;
  height: 24px;
  color: #6b7280;
  transition: color 0.3s ease;
}

.role-content span {
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  transition: color 0.3s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.role-option:hover .role-content {
  background: rgba(0, 0, 0, 0.05);
  border-color: rgba(0, 0, 0, 0.1);
}

.role-option.is-active .role-content {
  background: rgba(0, 0, 0, 0.95);
  border-color: #000000;
}

.role-option.is-active .role-content svg {
  color: #ffffff;
}

.role-option.is-active .role-content span {
  color: #ffffff;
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
  text-align: center;
  font-size: 14px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.card-footer span {
  margin-right: 4px;
}

.card-footer a {
  color: #000000;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  transition: color 0.2s ease;
}

.card-footer a:hover {
  color: #374151;
  text-decoration: underline;
}

@media (max-width: 480px) {
  .register-wrap {
    padding: 12px;
  }

  .register-card {
    padding: 28px 20px;
  }

  .title {
    font-size: 24px;
  }

  .role-content {
    padding: 12px 8px;
  }

  .role-content svg {
    width: 20px;
    height: 20px;
  }

  .role-content span {
    font-size: 12px;
  }
}
</style>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import NavigationBarVue from '@/components/layout/NavigationBar.vue'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const submitted = ref(false)

const subjects = [
  '功能建议',
  '问题反馈',
  '商务合作',
  '其他'
]

const contacts = [
  {
    icon: '📧',
    label: '邮箱',
    value: 'contact@qizhi.com'
  },
  {
    icon: '📱',
    label: '电话',
    value: '400-123-4567'
  },
  {
    icon: '💬',
    label: '微信',
    value: 'qizhi_interview'
  }
]

const handleSubmit = () => {
  if (form.value.name && form.value.email && form.value.message) {
    submitted.value = true
  }
}

onMounted(() => {
  window.scrollTo(0, 0)
})
</script>

<template>
  <div class="contact-page">
    <NavigationBarVue />

    <!-- Hero Section -->
    <section class="contact-hero">
      <div class="hero-decoration">
        <div class="deco-dots"></div>
      </div>
      <div class="hero-content">
        <h1 class="hero-title">联系我们</h1>
        <p class="hero-subtitle">
          有任何问题或建议，我们随时乐意帮助你
        </p>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="contact-section">
      <div class="contact-grid">
        <!-- Contact Info -->
        <div class="contact-info">
          <h2>联系方式</h2>
          <p class="info-desc">
            你可以通过以下方式联系我们
          </p>
          <div class="contact-list">
            <div class="contact-item" v-for="c in contacts" :key="c.label">
              <span class="contact-icon">{{ c.icon }}</span>
              <div class="contact-detail">
                <span class="contact-label">{{ c.label }}</span>
                <span class="contact-value">{{ c.value }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="contact-form-wrapper">
          <div v-if="submitted" class="success-message">
            <div class="success-icon">✓</div>
            <h3>提交成功</h3>
            <p>感谢你的反馈，我们会尽快处理</p>
            <button @click="submitted = false; form = { name: '', email: '', subject: '', message: '' }">
              继续留言
            </button>
          </div>
          <form v-else class="contact-form" @submit.prevent="handleSubmit">
            <h2>发送消息</h2>
            <div class="form-group">
              <label for="name">姓名</label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                placeholder="请输入你的姓名"
                required
              />
            </div>
            <div class="form-group">
              <label for="email">邮箱</label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                placeholder="请输入你的邮箱"
                required
              />
            </div>
            <div class="form-group">
              <label for="subject">主题</label>
              <select id="subject" v-model="form.subject" required>
                <option value="" disabled>选择问题类型</option>
                <option v-for="s in subjects" :key="s" :value="s">{{ s }}</option>
              </select>
            </div>
            <div class="form-group">
              <label for="message">留言</label>
              <textarea
                id="message"
                v-model="form.message"
                rows="5"
                placeholder="请输入你想说的话..."
                required
              ></textarea>
            </div>
            <button type="submit" class="submit-btn">
              提交反馈
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="faq-section">
      <div class="section-header">
        <h2>常见问题</h2>
      </div>
      <div class="faq-list">
        <div class="faq-item">
          <h4>如何开始使用？</h4>
          <p>只需注册一个账号，登录后即可开始使用面试练习功能。</p>
        </div>
        <div class="faq-item">
          <h4>服务是免费的吗？</h4>
          <p>我们提供免费试用次数，超出后可选择付费解锁更多功能。</p>
        </div>
        <div class="faq-item">
          <h4>我的数据会被保存吗？</h4>
          <p>所有练习记录都会保存在你的账号中，你可以随时查看。</p>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-logo">
          <svg viewBox="0 0 40 40" width="32" height="32">
            <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" stroke-width="2"/>
            <path d="M12 20h16M20 12v16" fill="none" stroke="currentColor" stroke-width="2"/>
          </svg>
          <span>启智面试</span>
        </div>
        <div class="footer-links">
          <router-link to="/about">关于我们</router-link>
          <router-link to="/contact">联系我们</router-link>
        </div>
        <div class="footer-copy">
          © 2024 启智面试
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.contact-page {
  min-height: 100vh;
  background: #f8fafc;
}

.contact-hero {
  position: relative;
  padding: 140px 80px 80px;
  text-align: center;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
  overflow: hidden;
}

.hero-decoration {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.deco-dots {
  position: absolute;
  top: 20%;
  right: 10%;
  width: 120px;
  height: 120px;
  background-image: radial-gradient(circle, rgba(59, 130, 246, 0.12) 1px, transparent 1px);
  background-size: 12px 12px;
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 540px;
  margin: 0 auto;
}

.hero-title {
  font-size: clamp(26px, 4vw, 38px);
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 12px;
}

.hero-subtitle {
  font-size: 16px;
  color: #475569;
  line-height: 1.6;
}

.contact-section {
  padding: 56px 80px 72px;
  background: white;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 56px;
  max-width: 960px;
  margin: 0 auto;
}

.contact-info h2 {
  font-size: 22px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 6px;
}

.info-desc {
  font-size: 14px;
  color: #64748b;
  margin-bottom: 28px;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.contact-icon {
  font-size: 18px;
}

.contact-detail {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.contact-label {
  font-size: 12px;
  color: #94a3b8;
}

.contact-value {
  font-size: 14px;
  color: #0f172a;
  font-weight: 500;
}

.contact-form-wrapper {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 28px;
}

.contact-form h2 {
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 22px;
}

.form-group {
  margin-bottom: 18px;
}

.form-group label {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 5px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 11px 13px;
  border: 1px solid #d1d5db;
  border-radius: 7px;
  font-size: 14px;
  background: white;
  transition: border-color 0.2s;
  box-sizing: border-box;
  color: #1f2937;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3b82f6;
}

.form-group textarea {
  resize: vertical;
  min-height: 96px;
}

.submit-btn {
  width: 100%;
  padding: 13px 24px;
  background: #0f172a;
  color: white;
  border: none;
  border-radius: 7px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.submit-btn:hover {
  background: #1e293b;
}

.success-message {
  text-align: center;
  padding: 44px 28px;
}

.success-icon {
  width: 52px;
  height: 52px;
  background: #10b981;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  margin: 0 auto 18px;
}

.success-message h3 {
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 6px;
}

.success-message p {
  font-size: 14px;
  color: #64748b;
  margin-bottom: 22px;
}

.success-message button {
  padding: 10px 18px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
}

.faq-section {
  padding: 72px 80px;
  background: #f8fafc;
}

.section-header {
  text-align: center;
  margin-bottom: 36px;
}

.section-header h2 {
  font-size: 24px;
  font-weight: 600;
  color: #0f172a;
}

.faq-list {
  max-width: 680px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.faq-item {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 18px 22px;
}

.faq-item h4 {
  font-size: 14px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 5px;
}

.faq-item p {
  font-size: 13px;
  color: #64748b;
  line-height: 1.6;
}

.footer {
  padding: 36px 80px;
  background: #0f172a;
}

.footer-content {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: white;
  font-weight: 600;
  font-size: 15px;
}

.footer-links {
  display: flex;
  gap: 28px;
}

.footer-links a {
  color: #94a3b8;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: white;
}

.footer-copy {
  color: #64748b;
  font-size: 13px;
}
</style>

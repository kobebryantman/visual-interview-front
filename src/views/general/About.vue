<script setup lang="ts">
import { onMounted } from 'vue'
import NavigationBarVue from '@/components/layout/NavigationBar.vue'

const features = [
  {
    icon: '🎯',
    title: '精准定位',
    desc: '针对不同岗位定制面试内容'
  },
  {
    icon: '📈',
    title: '成长追踪',
    desc: '记录每一次练习，持续提升'
  },
  {
    icon: '💡',
    title: '即时反馈',
    desc: '面试后立即获得改进建议'
  },
  {
    icon: '🏆',
    title: '真题练习',
    desc: '覆盖主流互联网公司面试题'
  }
]

const team = [
  {
    name: '技术团队',
    role: '核心开发',
    desc: '来自顶尖互联网公司的技术专家'
  },
  {
    name: '产品团队',
    role: '产品设计',
    desc: '专注于用户体验和产品创新'
  },
  {
    name: '教研团队',
    role: '内容研发',
    desc: '深耕面试培训领域的从业者'
  }
]

const stats = [
  { value: '10,000+', label: '活跃用户' },
  { value: '98%', label: '用户满意度' },
  { value: '500+', label: '合作企业' },
  { value: '50,000+', label: '练习次数' }
]

onMounted(() => {
  window.scrollTo(0, 0)
})
</script>

<template>
  <div class="about-page">
    <NavigationBarVue />

    <!-- Hero Section -->
    <section class="about-hero">
      <div class="hero-decoration">
        <div class="deco-circle circle-1"></div>
        <div class="deco-circle circle-2"></div>
        <div class="deco-line"></div>
      </div>
      <div class="hero-content">
        <h1 class="hero-title">关于启智</h1>
        <p class="hero-subtitle">
          帮助求职者高效准备面试，让每个人都能发挥真实水平
        </p>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section">
      <div class="stats-grid">
        <div class="stat-card" v-for="stat in stats" :key="stat.label">
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="mission-section">
      <div class="section-header">
        <h2>我们的故事</h2>
      </div>
      <div class="mission-content">
        <div class="mission-text">
          <p>
            启智面试的诞生源于一个简单的观察：很多有能力的人，因为面试技巧不足而错失机会。
          </p>
          <p>
            我们相信，面试是一门可以通过练习提升的技能。就像运动员需要反复训练才能在比赛中发挥出色一样，
            求职者也需要大量的练习来熟悉面试流程、建立信心。
          </p>
          <p>
            因此，我们创建了这个平台，让每个人都能便捷地获得高质量的面试练习机会。
          </p>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features-section">
      <div class="section-header">
        <h2>我们能做什么</h2>
      </div>
      <div class="features-grid">
        <div class="feature-card" v-for="f in features" :key="f.title">
          <div class="feature-icon">{{ f.icon }}</div>
          <h3>{{ f.title }}</h3>
          <p>{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="team-section">
      <div class="section-header">
        <h2>团队成员</h2>
      </div>
      <div class="team-grid">
        <div class="team-card" v-for="t in team" :key="t.name">
          <div class="team-avatar">
            <svg viewBox="0 0 60 60" width="60" height="60">
              <circle cx="30" cy="30" r="28" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <circle cx="30" cy="24" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
              <path d="M12 50c0-10 8-16 18-16s18 6 18 16" fill="none" stroke="currentColor" stroke-width="1.5"/>
            </svg>
          </div>
          <h3>{{ t.name }}</h3>
          <span class="team-role">{{ t.role }}</span>
          <p>{{ t.desc }}</p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="cta-content">
        <h2>开始你的练习</h2>
        <p>立即注册，体验高效的面试准备方式</p>
        <div class="cta-buttons">
          <router-link to="/login" class="btn-primary">
            立即开始
          </router-link>
          <router-link to="/contact" class="btn-secondary">
            了解更多
          </router-link>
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
.about-page {
  min-height: 100vh;
  background: #f8fafc;
}

.about-hero {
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

.deco-circle {
  position: absolute;
  border-radius: 50%;
  border: 1px solid rgba(59, 130, 246, 0.15);
}

.circle-1 {
  width: 300px;
  height: 300px;
  top: -100px;
  right: 10%;
}

.circle-2 {
  width: 200px;
  height: 200px;
  bottom: -50px;
  left: 5%;
  border-color: rgba(16, 185, 129, 0.12);
}

.deco-line {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 560px;
  margin: 0 auto;
}

.hero-title {
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 14px;
}

.hero-subtitle {
  font-size: 17px;
  color: #475569;
  line-height: 1.7;
}

.stats-section {
  padding: 48px 80px;
  background: white;
  border-bottom: 1px solid #e2e8f0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
  max-width: 900px;
  margin: 0 auto;
}

.stat-card {
  text-align: center;
  padding: 20px;
}

.stat-value {
  font-size: 30px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 6px;
}

.stat-label {
  font-size: 14px;
  color: #64748b;
}

.section-header {
  text-align: center;
  margin-bottom: 40px;
}

.section-header h2 {
  font-size: 26px;
  font-weight: 600;
  color: #0f172a;
}

.mission-section {
  padding: 72px 80px;
  background: white;
}

.mission-content {
  max-width: 680px;
  margin: 0 auto;
}

.mission-text p {
  font-size: 15px;
  color: #475569;
  line-height: 1.85;
  margin-bottom: 18px;
  text-align: center;
}

.mission-text p:last-child {
  margin-bottom: 0;
}

.features-section {
  padding: 72px 80px;
  background: #f8fafc;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  max-width: 960px;
  margin: 0 auto;
}

.feature-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px 18px;
  text-align: center;
  transition: all 0.25s;
}

.feature-card:hover {
  transform: translateY(-3px);
  border-color: #bfdbfe;
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.08);
}

.feature-icon {
  font-size: 28px;
  margin-bottom: 12px;
}

.feature-card h3 {
  font-size: 15px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 6px;
}

.feature-card p {
  font-size: 13px;
  color: #64748b;
  line-height: 1.5;
}

.team-section {
  padding: 72px 80px;
  background: white;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  max-width: 780px;
  margin: 0 auto;
}

.team-card {
  text-align: center;
  padding: 24px 16px;
}

.team-avatar {
  color: #3b82f6;
  margin-bottom: 14px;
}

.team-card h3 {
  font-size: 15px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 4px;
}

.team-role {
  display: inline-block;
  font-size: 12px;
  color: #3b82f6;
  background: #eff6ff;
  padding: 3px 10px;
  border-radius: 100px;
  margin-bottom: 10px;
}

.team-card p {
  font-size: 13px;
  color: #64748b;
}

.cta-section {
  padding: 72px;
  background: #f1f5f9;
  text-align: center;
}

.cta-content {
  max-width: 480px;
  margin: 0 auto;
}

.cta-content h2 {
  font-size: 26px;
  font-weight: 600;
  color: #0f172a;
  margin-bottom: 8px;
}

.cta-content p {
  font-size: 15px;
  color: #64748b;
  margin-bottom: 28px;
}

.cta-buttons {
  display: flex;
  gap: 14px;
  justify-content: center;
}

.btn-primary {
  padding: 13px 26px;
  background: #0f172a;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary:hover {
  background: #1e293b;
}

.btn-secondary {
  padding: 13px 26px;
  background: white;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  transition: border-color 0.2s;
}

.btn-secondary:hover {
  border-color: #94a3b8;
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

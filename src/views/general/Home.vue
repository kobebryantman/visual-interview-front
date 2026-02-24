<template>
  <div class="home-view">
    <!-- Background Particles -->
    <canvas ref="particlesCanvas" class="particles-canvas"></canvas>

    <!-- Navigation -->
    <header class="nav-bar">
      <NavigationBarVue/>
    </header>

    <!-- HERO -->
    <section class="hero" id="hero">
      <div class="hero-content">
        <h1 class="hero-title">让每一次面试<br />更高效 · 更智能</h1>
        <p class="hero-sub">AI 面试模拟、表现分析、提升建议全流程支持</p>
        <button class="hero-cta" @click="scrollToCTA">立即体验</button>
      </div>

      <!-- <div class="hero-phone">
        <svg viewBox="0 0 200 400" class="phone-svg">
          <rect x="10" y="10" width="180" height="380" rx="30" fill="url(#grad1)" />
          <defs>
            <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ffffff" />
              <stop offset="100%" stop-color="#e5e7eb" />
            </linearGradient>
          </defs>
        </svg>
      </div> -->
    </section>

    <!-- Logos -->
    <section class="logos" id="logos">
      <div class="logo-item" v-for="i in 3" :key="i">
        <svg width="70" height="40"><rect width="70" height="40" rx="6" fill="#f0f0f0" /></svg>
      </div>
    </section>

    <!-- Features -->
    <section class="features" id="features">
      <h2>核心功能</h2>
      <div class="features-grid">
        <div class="feature-card" v-for="f in features" :key="f.title">
          <div class="icon" v-html="f.icon" />
          <h3>{{ f.title }}</h3>
          <p>{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <!-- Data -->
    <section class="data" id="data">
      <h2>数据指标</h2>
      <div class="data-grid">
        <div class="data-item" v-for="d in data" :key="d.label">
          <div class="data-value">{{ d.value }}</div>
          <div class="data-label">{{ d.label }}</div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta" id="cta">
      <h2>准备好开始了吗？</h2>
      <p>只需点击一次，即可开启你的智能面试之旅。</p>
      <button class="cta-btn">立即开始</button>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import NavigationBarVue from "@/components/layout/NavigationBar.vue";
const features = [
  {
    title: 'AI 模拟面试',
    desc: '模拟真实场景，提供即时反馈',
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#000000"><circle cx="12" cy="12" r="10" /></svg>`
  },
  {
    title: '表现分析',
    desc: '通过数据分析你的面试表现',
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#000000"><path d="M3 3v18h18" /></svg>`
  },
  {
    title: '智能建议',
    desc: '帮助你针对性提升回答能力',
    icon: `<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#000000"><path d="M12 2v20" /></svg>`
  }
]

const data = [
  { label: '用户提升效率', value: '87%' },
  { label: '分析准确率', value: '93%' },
  { label: 'AI 场景覆盖', value: '120+' }
]

defineOptions({ name: 'HomeView' })

const particlesCanvas = ref<HTMLCanvasElement | null>(null)

function scrollToCTA() {
  document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(() => {
  initParticles()
})

function initParticles() {
  const canvas = particlesCanvas.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const renderCanvas = canvas
  const renderCtx = ctx
  const particles: { x: number, y: number, r: number, vx: number, vy: number }[] = []
  const count = 80

  renderCanvas.width = window.innerWidth
  renderCanvas.height = window.innerHeight

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * renderCanvas.width,
      y: Math.random() * renderCanvas.height,
      r: Math.random() * 2 + 1,
      vx: Math.random() * 0.6 - 0.3,
      vy: Math.random() * 0.6 - 0.3
    })
  }

  function render() {
    renderCtx.clearRect(0, 0, renderCanvas.width, renderCanvas.height)
    renderCtx.fillStyle = 'rgba(100,100,100,0.3)'

    particles.forEach(p => {
      p.x += p.vx
      p.y += p.vy

      if (p.x < 0 || p.x > renderCanvas.width) p.vx *= -1
      if (p.y < 0 || p.y > renderCanvas.height) p.vy *= -1

      renderCtx.beginPath()
      renderCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      renderCtx.fill()
    })

    requestAnimationFrame(render)
  }

  render()
}
</script>

<style scoped>
.home-view {
  position: relative;
  overflow: hidden;
  background: #f9fafb;
  color: #111;
  min-height: 100vh;
  font-family: 'Helvetica Neue', sans-serif;
}

.particles-canvas {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
}

.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 20px 40px;
  background: rgba(255,255,255,0.8);
  backdrop-filter: blur(10px);
  z-index: 10;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);
}

.nav-links a {
  margin-left: 20px;
  color: #111;
  opacity: 0.9;
  transition: 0.3s;
}

.nav-links a:hover {
  opacity: 1;
}

.hero {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 160px 60px 120px;
  position: relative;
  z-index: 2;
}
.hero-title {
  font-size: 64px;
  font-weight: 700;
  line-height: 1.2;
}
.hero-sub {
  margin: 20px 0 40px;
  opacity: 0.8;
}
.hero-cta {
  padding: 14px 34px;
  background: #ffffff;
  border: 2px solid #000000;
  color: #000000;
  border-radius: 10px;
  font-size: 18px;
  cursor: pointer;
  transition: 0.3s;
}
.hero-cta:hover {
  background: #f3f4f6;
  transform: translateY(-3px);
}
.hero-phone {
  width: 300px;
  height: auto;
}
.phone-svg {
  width: 100%;
  filter: drop-shadow(0 10px 25px rgba(0,0,0,0.1));
}

.logos {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin: 80px 0;
  z-index: 2;
  position: relative;
}

.features {
  padding: 100px 60px;
  text-align: center;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 30px;
  margin-top: 40px;
}
.feature-card {
  background: #ffffff;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.05);
  transition: 0.3s;
}
.feature-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.08);
}

.data {
  padding: 100px 60px;
  text-align: center;
}
.data-grid {
  display: flex;
  justify-content: center;
  gap: 80px;
  margin-top: 40px;
}
.data-item .data-value {
  font-size: 36px;
  font-weight: 700;
  color: #000000;
}
.data-item .data-label {
  margin-top: 8px;
  color: #555;
}

.cta {
  position: relative;
  padding: 120px 20px;
  text-align: center;
  background: #f3f4f6;
  border-radius: 20px;
  margin: 60px 40px;
}
.cta h2 {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 24px;
}
.cta p {
  font-size: 18px;
  margin-bottom: 40px;
  color: #555;
}
.cta-btn {
  padding: 16px 40px;
  background: #000000;
  color: #fff;
  border: none;
  border-radius: 14px;
  font-weight: bold;
  font-size: 18px;
  cursor: pointer;
  transition: 0.3s;
}
.cta-btn:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0,0,0,0.2);
}

@media(max-width:900px){
  .hero-title{ font-size:42px; } 
  .features-grid{ grid-template-columns:1fr; } 
  .data-grid{ flex-direction: column; gap: 40px; }
} 
</style>

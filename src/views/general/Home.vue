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

    <!-- Interactive Showcase -->
    <section class="interactive-showcase" id="showcase">
      <h2>功能展示</h2>
      <div class="showcase-container">
        <!-- 左侧列表 -->
        <div class="showcase-list">
          <div
            v-for="(item, index) in showcaseItems"
            :key="index"
            class="showcase-item"
            :class="{ active: activeIndex === index }"
            @mouseenter="handleMouseEnter(index)"
          >
            <div class="item-number">{{ String(index + 1).padStart(2, '0') }}</div>
            <div class="item-content">
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
          </div>
        </div>

        <!-- 右侧图片展示 -->
        <div
          class="showcase-image"
          @mousemove="handleImageMouseMove"
          @mouseleave="handleImageMouseLeave"
        >
          <transition name="fade" mode="out-in">
            <component
              :is="showcaseItems[activeIndex].useComponent ? components[showcaseItems[activeIndex].componentName] : 'img'"
              :key="activeIndex"
              v-bind="showcaseItems[activeIndex].useComponent ? {} : {
                src: showcaseItems[activeIndex].image,
                alt: showcaseItems[activeIndex].title,
                class: 'image-display'
              }"
            />
          </transition>
          <!-- 滑动提示 -->
          <div class="slide-hint" v-if="showSlideHint">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M15 19l-7-7 7-7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M9 5l7 7-7 7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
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
import SmartResumeIllustration from "@/components/SmartResumeIllustration.vue";
import AIInterviewerIllustration from "@/components/AIInterviewerIllustration.vue";

// 组件映射
const components = {
  SmartResumeIllustration,
  AIInterviewerIllustration
}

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

// 展示区数据
const activeIndex = ref(0)
const showcaseItems = [
  {
    title: 'AI面试官',
    description: '基于大语言模型，模拟真实面试场景，提供专业提问和即时反馈',
    image: '',
    useComponent: true,
    componentName: 'AIInterviewerIllustration'
  },
  {
    title: '智能简历定制',
    description: 'AI 辅助优化简历内容，突出个人优势，提升面试通过率',
    image: '',
    useComponent: true,
    componentName: 'SmartResumeIllustration'
  },
  {
    title: '实时反馈分析',
    description: '即时分析你的回答质量，提供改进建议和评分',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    useComponent: false
  },
  {
    title: '多维度评估',
    description: '从内容、表达、逻辑等多个维度全面评估面试表现',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    useComponent: false
  }
]

// 鼠标悬停处理
function handleMouseEnter(index: number) {
  activeIndex.value = index
}

// 图片滑动切换逻辑
let lastMouseX = 0
let isSliding = false
let slideTimeout: number | null = null
const showSlideHint = ref(true)

function handleImageMouseMove(event: MouseEvent) {
  const currentX = event.clientX
  const deltaX = currentX - lastMouseX

  // 如果鼠标移动超过阈值，触发切换
  if (Math.abs(deltaX) > 50 && !isSliding) {
    isSliding = true

    if (deltaX > 0) {
      // 向右滑动，切换到上一张
      activeIndex.value = (activeIndex.value - 1 + showcaseItems.length) % showcaseItems.length
    } else {
      // 向左滑动，切换到下一张
      activeIndex.value = (activeIndex.value + 1) % showcaseItems.length
    }

    // 防抖处理，避免连续触发
    if (slideTimeout) {
      clearTimeout(slideTimeout)
    }
    slideTimeout = window.setTimeout(() => {
      isSliding = false
      lastMouseX = currentX
    }, 300)
  }

  lastMouseX = currentX
}

function handleImageMouseLeave() {
  isSliding = false
  lastMouseX = 0
}

// 3秒后隐藏滑动提示
onMounted(() => {
  initParticles()
  setTimeout(() => {
    showSlideHint.value = false
  }, 3000)
})

defineOptions({ name: 'HomeView' })

const particlesCanvas = ref<HTMLCanvasElement | null>(null)

function scrollToCTA() {
  document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })
}

// 3秒后隐藏滑动提示
onMounted(() => {
  initParticles()
  setTimeout(() => {
    showSlideHint.value = false
  }, 3000)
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

/* 展示区样式 */
.interactive-showcase {
  padding: 100px 60px;
  background: #f9fafb;
  position: relative;
  z-index: 2;
}
.interactive-showcase h2 {
  text-align: center;
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 60px;
}
.showcase-container {
  display: flex;
  gap: 60px;
  max-width: 1400px;
  margin: 0 auto;
}
.showcase-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.showcase-item {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 24px;
  background: #f9fafb;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  position: relative;
  overflow: hidden;
}
.showcase-item::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: #000000;
  transform: scaleY(0);
  transition: transform 0.3s ease;
}
.showcase-item:hover {
  background: #ffffff;
  border-color: #000000;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
}
.showcase-item:hover::before {
  transform: scaleY(1);
}
.showcase-item.active {
  background: #f0f9ff;
  border-color: #0ea5e9;
  box-shadow: 0 6px 24px rgba(14, 165, 233, 0.15);
}
.showcase-item.active::before {
  transform: scaleY(1);
  background: #0ea5e9;
}
.showcase-item.active .item-number {
  color: #0ea5e9;
  opacity: 1;
}
.showcase-item.active .item-content h3 {
  color: #0ea5e9;
}
.item-number {
  font-size: 32px;
  font-weight: 700;
  color: #000000;
  opacity: 0.3;
  transition: all 0.3s;
  min-width: 50px;
}
.showcase-item:hover .item-number {
  opacity: 1;
  color: #0ea5e9;
}
.showcase-item.active .item-number {
  color: #0ea5e9;
  opacity: 1;
}
.item-content h3 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #000000;
  transition: color 0.3s ease;
}
.item-content p {
  font-size: 15px;
  color: #666;
  line-height: 1.6;
  transition: color 0.3s ease;
}
.showcase-item:hover .item-content h3 {
  color: #0ea5e9;
}
.showcase-item:hover .item-content p {
  color: #333;
}
.showcase-item.active .item-content h3 {
  color: #0ea5e9;
}
.showcase-item.active .item-content p {
  color: #0c4a6e;
}
.showcase-image {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f9fafb;
  border-radius: 16px;
  overflow: hidden;
  min-height: 400px;
  position: relative;
  cursor: grab;
  padding: 20px;
}
.showcase-image:active {
  cursor: grabbing;
}
.image-display {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}
.showcase-image:hover .image-display {
  transform: scale(1.02);
}
.showcase-image > :deep(.smart-resume-illustration) {
  width: 100%;
  height: 100%;
}
.showcase-image > :deep(.ai-interviewer-illustration) {
  width: 100%;
  height: 100%;
}
.slide-hint {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 30px;
  pointer-events: none;
  background: rgba(0, 0, 0, 0.3);
  transition: opacity 0.5s ease;
}
.slide-hint svg {
  color: rgba(255, 255, 255, 0.8);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
  animation: pulse 2s ease-in-out infinite;
}
.slide-hint svg:first-child {
  animation-delay: 0s;
}
.slide-hint svg:last-child {
  animation-delay: 1s;
}
@keyframes pulse {
  0%, 100% {
    transform: translateX(0);
    opacity: 0.8;
  }
  50% {
    transform: translateX(-5px);
    opacity: 1;
  }
}
.slide-hint svg:last-child {
  animation-name: pulse-right;
}
@keyframes pulse-right {
  0%, 100% {
    transform: translateX(0);
    opacity: 0.8;
  }
  50% {
    transform: translateX(5px);
    opacity: 1;
  }
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}
.fade-enter-from {
  opacity: 0;
  transform: translateX(20px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateX(-20px);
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
  .showcase-container{ flex-direction: column; }
  .showcase-image{ min-height: 300px; }
  .item-number{ font-size: 24px; min-width: 40px; }
  .interactive-showcase h2{ font-size: 32px; }
} 
</style>

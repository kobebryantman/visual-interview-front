<template>
  <!-- 全屏视频背景 -->
  <video
    ref="videoRef"
    class="background-video"
    autoplay
    muted
    playsinline
    preload="auto"
    @ended="handleVideoEnded"
  >
    <source src="@/assets/videos/background.mp4" type="video/mp4">
  </video>

  <!-- 视频遮罩层（可选，用于调整亮度） -->
  <div class="video-overlay"></div>

  <!-- Navigation -->
    <header class="nav-bar">
      <NavigationBarVue/>
    </header>

    <!-- HERO -->
    <section class="hero" id="hero">
      <div class="hero-content">
        <h1 class="hero-title animate-fade-in-up">让每一次面试<br />更高效 · 更智能</h1>
        <p class="hero-sub animate-fade-in-up">AI 面试模拟、表现分析、提升建议全流程支持</p>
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

    <!-- Interactive Showcase -->
    <section class="interactive-showcase" id="showcase">
      <h2>核心功能展示</h2>
      <div class="showcase-container">
        <!-- 左侧列表 -->
        <div class="showcase-list">
          <div
            v-for="(item, index) in showcaseItems"
            :key="index"
            class="showcase-item"
            :class="{ active: activeIndex === index }"
            @mouseenter="handleMouseEnter(index)"
            @click="handleMouseEnter(index)"
          >
            <div class="item-number">{{ String(index + 1).padStart(2, '0') }}</div>
            <div class="item-content">
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
          </div>
        </div>

        <!-- 右侧图片展示 -->
        <div class="showcase-image">
          <transition name="fade" mode="out-in">
            <img
              :key="activeIndex"
              :src="showcaseItems[activeIndex].image"
              :alt="showcaseItems[activeIndex].title"
              class="image-display"
            />
          </transition>
        </div>
      </div>
    </section>

    <!-- Data -->
    <section class="data" id="data" ref="dataSectionRef">
      <h2>数据指标</h2>
      <div class="data-grid">
        <div class="data-item" v-for="(d, index) in data" :key="d.label">
          <div class="data-icon">
            <svg v-if="d.icon === 'arrow-up'" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 15l-6-6-6 6"/>
              <path d="M6 9l12 12"/>
            </svg>
            <svg v-else-if="d.icon === 'check'" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 17"/>
              <path d="M22 12h-4"/>
            </svg>
            <svg v-else-if="d.icon === 'globe'" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <path d="M2 12h20"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10"/>
            </svg>
          </div>
          <div class="data-content">
            <div class="data-value">
              <span class="animated-number">{{ animatedValues[index] }}</span>
              <span class="data-suffix">{{ d.value.replace(/[0-9]/g, '') }}</span>
            </div>
            <div class="data-label">{{ d.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta" id="cta">
      <h2>准备好开始了吗？</h2>
      <p>只需点击一次，即可开启你的智能面试之旅。</p>
      <button class="cta-btn">立即开始</button>
    </section>
  </template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'
import NavigationBarVue from "@/components/layout/NavigationBar.vue";
import SmartResumeIllustration from "@/components/SmartResumeIllustration.vue";
import AIInterviewerIllustration from "@/components/AIInterviewerIllustration.vue";
import AIInterviewerChat from "@/components/AIInterviewerChat.vue";
import feature1 from '@/assets/images/feature1.png.jpg'
import feature2 from '@/assets/images/feature2.png.jpg'
import feature3 from '@/assets/images/feature3.png.jpg'

// 视频相关
const videoRef = ref<HTMLVideoElement | null>(null)

// 视频结束处理：停在最后一帧
const handleVideoEnded = () => {
  if (videoRef.value) {
    videoRef.value.currentTime = videoRef.value.duration
    videoRef.value.pause()
  }
}

// 组件映射
const components = {
  SmartResumeIllustration,
  AIInterviewerIllustration
}

const data = [
  { label: '用户提升效率', value: '87%', icon: 'arrow-up' },
  { label: '分析准确率', value: '93%', icon: 'check' },
  { label: 'AI 场景覆盖', value: '120+', icon: 'globe' }
]

// 数字滚动动画
const animatedValues = ref({ 0: 0, 1: 0, 2: 0 })
const dataSectionRef = ref<HTMLElement | null>(null)

// 使用 IntersectionObserver 监听元素进入视口
const { stop } = useIntersectionObserver(
  dataSectionRef,
  ([{ isIntersecting }]) => {
    if (isIntersecting) {
      startNumberAnimation()
    }
  },
  { threshold: 0.3 }
)

// 数字滚动动画函数
function startNumberAnimation() {
  const duration = 1500
  const startTime = performance.now()
  const targets = data.map((d, index) => ({
    index,
    target: parseInt(d.value.replace(/[^0-9]/g, '')) || 0,
    suffix: d.value.replace(/[0-9]/g, '')
  }))

  function animate(currentTime: number) {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    const easedProgress = 1 - Math.pow(1 - progress, 3)

    targets.forEach(({ index, target, suffix }) => {
      animatedValues.value[index] = Math.floor(target * easedProgress)
    })

    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }

  requestAnimationFrame(animate)
}

// 展示区数据
const activeIndex = ref(0)
const showcaseItems = [
  {
    title: '全真AI面试演练',
    description: '模拟真实面试场景，提供实时反馈与专业指导',
    image: feature1
  },
  {
    title: '简历竞争力提升',
    description: 'AI辅助优化简历内容，突出个人优势，提升面试通过率',
    image: feature2
  },
  {
    title: '面试表现综合评估',
    description: '多维度分析面试表现，提供改进建议与评分报告',
    image: feature3
  }
]

// 鼠标悬停处理
function handleMouseEnter(index: number) {
  activeIndex.value = index
}

defineOptions({ name: 'HomeView' })

function scrollToCTA() {
  document.querySelector('#cta')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
/* 向上浮入动画 */
@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(60px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in-up {
  animation: fadeInUp 0.9s ease-out forwards;
}

.hero-title.animate-fade-in-up {
  animation-delay: 0s;
}

.hero-sub.animate-fade-in-up {
  animation-delay: 0.2s;
}

/* 全屏视频背景 */
.background-video {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: -1;
  pointer-events: none;
}

/* 视频遮罩层（可选，用于调整亮度） */
.video-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.05);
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
  align-items: center;
  padding: 12px 40px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  z-index: 1000;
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
  z-index: 101;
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
  z-index: 101;
  position: relative;
}

/* 展示区样式 */
.interactive-showcase {
  padding: 100px 60px;
  background: #ffffff;
  position: relative;
  z-index: 101;
}
.interactive-showcase h2 {
  text-align: center;
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 60px;
  color: #1e3a8a;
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
  background: #1e3a8a;
  transform: scaleY(0);
  transition: transform 0.3s ease;
}
.showcase-item:hover {
  background: #f0f9ff;
  border-color: #1e3a8a;
  box-shadow: 0 4px 20px rgba(30, 58, 138, 0.1);
}
.showcase-item:hover::before {
  transform: scaleY(1);
}
.showcase-item.active {
  background: #e0f2fe;
  border-color: #1e3a8a;
  box-shadow: 0 6px 24px rgba(30, 58, 138, 0.15);
}
.showcase-item.active::before {
  transform: scaleY(1);
  background: #1e3a8a;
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
  color: #1e3a8a;
  opacity: 1;
}
.item-content h3 {
  font-size: 20px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #1e3a8a;
  transition: color 0.3s ease;
}
.item-content p {
  font-size: 15px;
  color: #64748b;
  line-height: 1.6;
  transition: color 0.3s ease;
}
.showcase-item:hover .item-content h3 {
  color: #1e3a8a;
}
.showcase-item:hover .item-content p {
  color: #334155;
}
.showcase-item.active .item-content h3 {
  color: #1e3a8a;
}
.showcase-item.active .item-content p {
  color: #0f172a;
}
.showcase-image {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f1f5f9;
  border-radius: 16px;
  overflow: hidden;
  min-height: 400px;
  position: relative;
  padding: 20px;
  perspective: 1000px;
}
.image-display {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  transform: rotateY(-5deg) rotateX(2deg);
  box-shadow: 
    -10px 10px 30px rgba(0, 0, 0, 0.15),
    10px 10px 30px rgba(0, 0, 0, 0.1),
    0px 20px 40px rgba(0, 0, 0, 0.05);
}
.showcase-image:hover .image-display {
  transform: rotateY(-5deg) rotateX(2deg) scale(1.05);
  box-shadow: 
    -15px 15px 40px rgba(0, 0, 0, 0.2),
    15px 15px 40px rgba(0, 0, 0, 0.15),
    0px 25px 50px rgba(0, 0, 0, 0.1);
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
  position: relative;
  z-index: 101;
}
.data-grid {
  display: flex;
  justify-content: center;
  gap: 80px;
  margin-top: 40px;
}
.data-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}
.data-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f9ff;
  border-radius: 16px;
  margin-bottom: 8px;
}
.data-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}
.data-value {
  display: flex;
  align-items: baseline;
  gap: 4px;
  font-size: 48px;
  font-weight: 700;
  color: #1e3a8a;
  line-height: 1;
}
.animated-number {
  font-variant-numeric: tabular-nums;
  transition: all 0.1s ease;
}
.data-suffix {
  font-size: 32px;
  font-weight: 600;
  color: #1e3a8a;
}
.data-label {
  margin-top: 8px;
  color: #64748b;
  font-size: 16px;
  font-weight: 500;
}

@media(max-width: 768px) {
  .data-grid {
    flex-direction: column;
    gap: 40px;
  }
  .data-item {
    width: 100%;
  }
  .data-value {
    font-size: 36px;
  }
  .data-suffix {
    font-size: 24px;
  }
}

.cta {
  position: relative;
  padding: 120px 20px;
  text-align: center;
  background: #b7e4fa70;
  border-radius: 20px;
  margin: 60px 40px;
  z-index: 101;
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
  .showcase-container{ flex-direction: column; }
  .showcase-image{ min-height: 300px; }
  .item-number{ font-size: 24px; min-width: 40px; }
  .interactive-showcase h2{ font-size: 32px; }
  
  /* Features响应式 */
  .features-container{ flex-direction: column; }
  .features-arrow{ display: none; }
  .features-text{ width: 100%; }
  .features-demo{ width: 100%; }
  .demo-card{ max-width: 100%; height: 350px; }
} 
</style>

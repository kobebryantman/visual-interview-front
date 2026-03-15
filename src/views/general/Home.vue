<template>
  <div class="home-page" @mousemove="handleMouseMove">
    <header class="sticky-header">
      <NavigationBarVue />
    </header>

    <!-- Hero Section -->
    <section class="hero-section">
      <!-- Interactive Background -->
      <div class="interactive-bg">
        <canvas ref="canvasRef"></canvas>
      </div>

      <div class="container hero-container">
        <div class="hero-content animate-fade-up">
          <div class="hero-badge" @click="router.push('/ai-interview/deepmock')">
            <span class="badge-dot"></span>
            <span class="badge-text">v2.0 现已发布：更强大的 DeepMock 模型</span>
            <span class="badge-arrow">→</span>
          </div>
          <h1 class="hero-title">
            掌握面试主动权<br>
            <span class="text-gradient">AI 智能模拟实战</span>
          </h1>
          <p class="hero-desc">
            Visual Interview 不仅仅是模拟。它是你的私人面试教练、简历优化专家和职业规划顾问。
            基于前沿大语言模型，为你还原最真实的各种技术面试场景。
          </p>
          <div class="hero-actions">
            <button class="btn-primary" @click="router.push('/ai-interview/deepmock')">
              开始模拟面试
              <svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12h14M12 5l7 7-7 7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button class="btn-secondary" @click="router.push('/resume/generator')">
              <svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              优化简历
            </button>
          </div>
          
          <div class="trust-badges">
            <div class="trust-text">被 10,000+ 开发者信赖</div>
            <div class="avatar-group">
               <div v-for="i in 4" :key="i" class="mini-avatar" :style="{ backgroundImage: `url(https://i.pravatar.cc/100?img=${i + 10})` }"></div>
               <div class="mini-avatar more">+</div>
            </div>
          </div>
        </div>

        <!-- Hero Visual: Mockup -->
        <div class="hero-visual animate-fade-in">
          <div class="dashboard-mockup">
            <div class="mockup-header">
              <div class="traffic-lights">
                <span></span><span></span><span></span>
              </div>
              <div class="address-bar">visual-interview.ai/session/live</div>
            </div>
            <div class="mockup-body">
              <div class="chat-area">
                <!-- AI Message -->
                <div class="message ai-message">
                  <div class="message-avatar">🤖</div>
                  <div class="message-content">
                    <div class="typing-indicator">
                      <span></span><span></span><span></span>
                    </div>
                    <div class="text-lines">
                      <div class="line w-80"></div>
                      <div class="line w-60"></div>
                    </div>
                  </div>
                </div>
                <!-- User Message -->
                <div class="message user-message">
                  <div class="message-content">
                    <div class="text-lines">
                      <div class="line w-70"></div>
                    </div>
                  </div>
                  <div class="message-avatar user-bg">You</div>
                </div>
                <!-- AI Response -->
                <div class="message ai-message delay-show">
                  <div class="message-avatar">🤖</div>
                  <div class="message-content">
                    <div class="text-lines">
                      <div class="line w-90"></div>
                      <div class="line w-40"></div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Floating Stats Card -->
              <div class="float-card stats-card">
                <div class="card-icon">⚡</div>
                <div class="card-info">
                  <div class="label">表现评分</div>
                  <div class="value">92.4 <span class="up">↑ 5%</span></div>
                </div>
                <div class="progress-bar"><div class="fill" style="width: 92%"></div></div>
              </div>
            </div>
            <!-- Glow under mockup -->
            <div class="mockup-glow"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Sections (Vertical with Scroll Animations) -->
    <div class="features-container">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">全栈式求职解决方案</h2>
          <p class="section-subtitle">深度整合三大核心模块，从准备到实战全流程覆盖</p>
        </div>

        <section 
          v-for="(section, index) in sectionsData"
          :key="section.key"
          class="feature-block"
          :class="[section.sectionClass, { 'in-view': isSectionVisible(index) }]"
          ref="sectionRefs"
          :data-index="index"
        >
          <div class="block-header">
            <div class="icon-badge" :class="section.color">
              <component :is="section.iconComp" />
            </div>
            <h3>{{ section.title }}</h3>
          </div>
          <div class="cards-grid" :class="section.gridClass">
            <div 
              v-for="(item, itemIndex) in section.items" 
              :key="item.title"
              class="feature-card"
              :class="section.cardClass"
              :style="{ transitionDelay: `${itemIndex * 0.15}s` }"
              @click="handleCardClick(item.link)"
            >
              <div class="card-icon" :class="section.lightColor">
                <component :is="item.iconComp" />
              </div>
              <h4>{{ item.title }}</h4>
              <p>{{ item.desc }}</p>
              <div class="hover-arrow">→</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ref, onMounted, onUnmounted, h, nextTick, computed } from 'vue'
import NavigationBarVue from "@/components/layout/NavigationBar.vue"

// --- Icon Components (Functional) ---
const BrainIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z' }),
  h('path', { d: 'M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z' })
])

const FileTextIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z' }),
  h('polyline', { points: '14 2 14 8 20 8' }),
  h('line', { x1: '16', y1: '13', x2: '8', y2: '13' }),
  h('line', { x1: '16', y1: '17', x2: '8', y2: '17' }),
  h('line', { x1: '10', y1: '9', x2: '8', y2: '9' })
])

const BookOpenIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z' }),
  h('path', { d: 'M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z' })
])

const MicIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z' }),
  h('path', { d: 'M19 10v2a7 7 0 0 1-14 0v-2' }),
  h('line', { x1: '12', y1: '19', x2: '12', y2: '23' }),
  h('line', { x1: '8', y1: '23', x2: '16', y2: '23' })
])

const SparklesIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'm12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z' })
])

const HistoryIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('circle', { cx: '12', cy: '12', r: '10' }),
  h('polyline', { points: '12 6 12 12 16 14' })
])

const WandIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'M15 4V2' }),
  h('path', { d: 'M15 16v-2' }),
  h('path', { d: 'M8 9h2' }),
  h('path', { d: 'M20 9h2' }),
  h('path', { d: 'M17.8 11.8 19 13' }),
  h('path', { d: 'M15 9h0' }),
  h('path', { d: 'M17.8 6.2 19 5' }),
  h('path', { d: 'm3 21 9-9' }),
  h('path', { d: 'M12.2 6.2 11 5' })
])

const EditIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z' })
])

const LayoutIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('rect', { x: '3', y: '3', width: '18', height: '18', rx: '2', ry: '2' }),
  h('line', { x1: '3', y1: '9', x2: '21', y2: '9' }),
  h('line', { x1: '9', y1: '21', x2: '9', y2: '9' })
])

const ClockIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('circle', { cx: '12', cy: '12', r: '10' }),
  h('polyline', { points: '12 6 12 12 16 14' })
])

const DatabaseIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('ellipse', { cx: '12', cy: '5', rx: '9', ry: '3' }),
  h('path', { d: 'M21 12c0 1.66-4 3-9 3s-9-1.34-9-3' }),
  h('path', { d: 'M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5' })
])

const ChartBarIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('line', { x1: '12', y1: '20', x2: '12', y2: '10' }),
  h('line', { x1: '18', y1: '20', x2: '18', y2: '4' }),
  h('line', { x1: '6', y1: '20', x2: '6', y2: '16' })
])

const BookmarkIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'm19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z' })
])


const router = useRouter()
const canvasRef = ref<HTMLCanvasElement | null>(null)
const sectionRefs = ref<HTMLElement[]>([])
const visibleSections = ref<Set<number>>(new Set())

// --- Feature Data ---
const featureCategories = {
  ai: {
    title: 'AI 模拟面试',
    iconComp: BrainIcon,
    items: [
      {
        title: '模拟面试',
        desc: '全真模拟技术面试场景，支持多种编程语言与框架，还原高压实战环境。',
        link: '/ai-interview/mock',
        iconComp: MicIcon
      },
      {
        title: '沉浸面试',
        desc: 'DeepMock 2.0 驱动，具备深度上下文记忆与追问能力，提供专家级反馈。',
        link: '/ai-interview/deepmock',
        iconComp: SparklesIcon
      },
      {
        title: '面试记录',
        desc: '自动保存每一次面试录音、文字记录与 AI 评分建议，复盘更高效。',
        link: '/Record',
        iconComp: HistoryIcon
      }
    ]
  },
  resume: {
    title: '简历智能工具',
    iconComp: FileTextIcon,
    items: [
      {
        title: '简历生成',
        desc: '引导式构建专业简历，内置多款 ATS 友好型模板，一键导出 PDF。',
        link: '/resume/generator',
        iconComp: WandIcon
      },
      {
        title: '简历优化',
        desc: 'AI 深度润色工作经历，将平淡描述转化为量化成果，提升通过率。',
        link: '/resume/help',
        iconComp: EditIcon
      },
      {
        title: '简历模板',
        desc: '覆盖互联网、金融等各行业的高质量简历模板库，随心切换风格。',
        link: '/resume/templates',
        iconComp: LayoutIcon
      },
      {
        title: '历史简历',
        desc: '云端存储所有历史版本，随时回溯修改，版本管理轻松无忧。',
        link: '/resume/history',
        iconComp: ClockIcon
      }
    ]
  },
  learning: {
    title: '学习与题库',
    iconComp: BookOpenIcon,
    items: [
      {
        title: '题库总览',
        desc: '精选大厂高频面试真题，涵盖前端、后端、算法等分类专项突破。',
        link: '/learning/questions',
        iconComp: DatabaseIcon
      },
      {
        title: '做题记录',
        desc: '可视化展示学习进度与正确率，科学规划复习路径，告别盲目刷题。',
        link: '/learning/practqueshistory',
        iconComp: ChartBarIcon
      },
      {
        title: '收藏题目',
        desc: '重点难点一键收藏，打造个人专属错题本，反复练习直至掌握。',
        link: '/learning/shoucang',
        iconComp: BookmarkIcon
      }
    ]
  }
};

const sectionsData = computed(() => [
  {
    key: 'ai',
    ...featureCategories.ai,
    sectionClass: 'domino-section',
    gridClass: 'domino-grid',
    cardClass: 'domino-card',
    color: 'blue',
    lightColor: 'blue-light'
  },
  {
    key: 'resume',
    ...featureCategories.resume,
    sectionClass: 'book-section',
    gridClass: 'book-grid',
    cardClass: 'book-card',
    color: 'purple',
    lightColor: 'purple-light'
  },
  {
    key: 'learning',
    ...featureCategories.learning,
    sectionClass: 'deal-section',
    gridClass: 'deal-grid',
    cardClass: 'deal-card',
    color: 'green',
    lightColor: 'green-light'
  }
]);

const handleCardClick = (link: string) => {
  router.push(link);
};

const isSectionVisible = (index: number) => {
  return visibleSections.value.has(index);
};

// --- Intersection Observer Logic ---
let observer: IntersectionObserver | null = null;

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = parseInt(entry.target.getAttribute('data-index') || '-1');
        if (index !== -1) {
          visibleSections.value.add(index);
          // Optional: Stop observing once visible if you want one-time animation
          // observer?.unobserve(entry.target);
        }
      }
    });
  }, { threshold: 0.15 });

  nextTick(() => {
    if (sectionRefs.value) {
      sectionRefs.value.forEach(el => observer?.observe(el));
    }
  });
});

// --- Particles Logic (Preserved) ---
let ctx: CanvasRenderingContext2D | null = null
let animationFrameId: number
let mouseX = 0
let mouseY = 0
let particles: Particle[] = []

class Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  originalX: number
  originalY: number
  color: string

  constructor(width: number, height: number) {
    this.x = Math.random() * width
    this.y = Math.random() * height
    this.originalX = this.x
    this.originalY = this.y
    this.size = Math.random() * 2 + 0.5
    this.speedX = Math.random() * 0.5 - 0.25
    this.speedY = Math.random() * 0.5 - 0.25
    const colors = ['rgba(37, 99, 235, 0.3)', 'rgba(139, 92, 246, 0.3)', 'rgba(16, 185, 129, 0.3)']
    this.color = colors[Math.floor(Math.random() * colors.length)]
  }

  update(width: number, height: number, mouseX: number, mouseY: number) {
    this.x += this.speedX
    this.y += this.speedY

    if (this.x > width) this.x = 0
    else if (this.x < 0) this.x = width
    if (this.y > height) this.y = 0
    else if (this.y < 0) this.y = height

    // Mouse interaction
    const dx = mouseX - this.x
    const dy = mouseY - this.y
    const distance = Math.sqrt(dx * dx + dy * dy)
    const maxDistance = 150

    if (distance < maxDistance) {
      const forceDirectionX = dx / distance
      const forceDirectionY = dy / distance
      const force = (maxDistance - distance) / maxDistance
      const directionX = forceDirectionX * force * 3
      const directionY = forceDirectionY * force * 3
      this.x -= directionX
      this.y -= directionY
    }
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fill()
  }
}

const handleMouseMove = (e: MouseEvent) => {
  const rect = canvasRef.value?.getBoundingClientRect()
  if (rect) {
    mouseX = e.clientX - rect.left
    mouseY = e.clientY - rect.top
  }
}

const initParticles = (width: number, height: number) => {
  particles = []
  const numberOfParticles = Math.floor((width * height) / 15000)
  for (let i = 0; i < numberOfParticles; i++) {
    particles.push(new Particle(width, height))
  }
}

const animate = () => {
  if (!ctx || !canvasRef.value) return
  ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)
  
  // Draw grid background
  drawGrid(ctx, canvasRef.value.width, canvasRef.value.height)

  // Draw connecting lines
  connectParticles(ctx)

  // Update and draw particles
  particles.forEach(particle => {
    particle.update(canvasRef.value!.width, canvasRef.value!.height, mouseX, mouseY)
    particle.draw(ctx!)
  })
  
  animationFrameId = requestAnimationFrame(animate)
}

const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.03)'
  ctx.lineWidth = 1
  const gridSize = 40
  
  for (let x = 0; x <= width; x += gridSize) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height)
    ctx.stroke()
  }
  
  for (let y = 0; y <= height; y += gridSize) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
    ctx.stroke()
  }
}

const connectParticles = (ctx: CanvasRenderingContext2D) => {
  const maxDistance = 120
  for (let i = 0; i < particles.length; i++) {
    for (let j = i; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x
      const dy = particles[i].y - particles[j].y
      const distance = Math.sqrt(dx * dx + dy * dy)
      
      if (distance < maxDistance) {
        ctx.beginPath()
        const opacity = 1 - distance / maxDistance
        ctx.strokeStyle = `rgba(200, 200, 200, ${opacity * 0.2})`
        ctx.lineWidth = 1
        ctx.moveTo(particles[i].x, particles[i].y)
        ctx.lineTo(particles[j].x, particles[j].y)
        ctx.stroke()
      }
    }
  }
}

const handleResize = () => {
  if (canvasRef.value) {
    const parent = canvasRef.value.parentElement
    if (parent) {
      canvasRef.value.width = parent.clientWidth
      canvasRef.value.height = parent.clientHeight
      initParticles(canvasRef.value.width, canvasRef.value.height)
    }
  }
}

onMounted(() => {
  if (canvasRef.value) {
    ctx = canvasRef.value.getContext('2d')
    handleResize()
    window.addEventListener('resize', handleResize)
    animate()
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  if (observer) observer.disconnect()
  cancelAnimationFrame(animationFrameId)
})
</script>

<style scoped>
/* --- Base Variables & Reset --- */
:root {
  --font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
  --color-bg: #ffffff;
  --color-text-main: #111827;
  --color-text-sub: #4b5563;
  --color-primary: #2563eb;
  --color-primary-dark: #1d4ed8;
  --color-accent: #8b5cf6;
}

.home-page {
  font-family: var(--font-sans);
  background-color: #ffffff;
  color: var(--color-text-main);
  overflow-x: hidden;
  min-height: 100vh;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

/* --- Sticky Header --- */
.sticky-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(0,0,0,0.05);
}

/* --- Hero Section --- */
.hero-section {
  position: relative;
  padding-top: 80px;
  padding-bottom: 120px;
  overflow: hidden;
}

/* Background Effects */
.interactive-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
  background: radial-gradient(circle at 50% 50%, rgba(255,255,255,0.8) 0%, rgba(248,250,252,1) 100%);
}

.interactive-bg canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.hero-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 60px;
  position: relative;
  z-index: 1;
}

.hero-content {
  flex: 1;
  max-width: 600px;
}

/* Badge */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: rgba(37, 99, 235, 0.08);
  border: 1px solid rgba(37, 99, 235, 0.2);
  border-radius: 100px;
  font-size: 13px;
  color: #2563eb;
  font-weight: 500;
  margin-bottom: 24px;
  cursor: pointer;
  transition: all 0.2s;
}

.hero-badge:hover {
  background: rgba(37, 99, 235, 0.12);
}

.badge-dot {
  width: 6px;
  height: 6px;
  background: #2563eb;
  border-radius: 50%;
  box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.3);
}

/* Typography */
.hero-title {
  font-size: 56px;
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.025em;
  margin-bottom: 24px;
  color: #111827;
}

.text-gradient {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-desc {
  font-size: 18px;
  line-height: 1.6;
  color: #4b5563;
  margin-bottom: 40px;
  max-width: 540px;
}

/* Actions */
.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 48px;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: #111827;
  color: white;
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 16px;
  border: 1px solid #111827;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.btn-primary:hover {
  background: #1f2937;
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: white;
  color: #111827;
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 16px;
  border: 1px solid #e5e7eb;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-secondary:hover {
  background: #f9fafb;
  border-color: #d1d5db;
}

/* Trust Badges */
.trust-badges {
  display: flex;
  align-items: center;
  gap: 16px;
}

.trust-text {
  font-size: 14px;
  color: #6b7280;
  font-weight: 500;
}

.avatar-group {
  display: flex;
  align-items: center;
}

.mini-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid white;
  background-size: cover;
  background-position: center;
  margin-left: -10px;
  position: relative;
  z-index: 1;
}

.mini-avatar:first-child { margin-left: 0; }
.mini-avatar.more {
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #6b7280;
  font-weight: 600;
}

/* Hero Visual Mockup */
.hero-visual {
  flex: 1;
  perspective: 1000px;
  display: flex;
  justify-content: center;
}

.dashboard-mockup {
  width: 100%;
  max-width: 500px;
  background: white;
  border-radius: 16px;
  box-shadow: 
    0 25px 50px -12px rgba(0, 0, 0, 0.15),
    0 10px 10px -5px rgba(0, 0, 0, 0.04),
    0 0 0 1px rgba(0,0,0,0.05);
  transform: rotateY(-5deg) rotateX(2deg);
  transition: transform 0.5s ease;
  position: relative;
}

.dashboard-mockup:hover {
  transform: rotateY(0) rotateX(0) translateY(-5px);
}

.mockup-header {
  padding: 12px 16px;
  border-bottom: 1px solid rgba(0,0,0,0.05);
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(250, 250, 250, 0.5);
  border-radius: 16px 16px 0 0;
}

.traffic-lights {
  display: flex;
  gap: 6px;
}

.traffic-lights span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #e5e7eb;
}
.traffic-lights span:nth-child(1) { background: #ef4444; }
.traffic-lights span:nth-child(2) { background: #f59e0b; }
.traffic-lights span:nth-child(3) { background: #22c55e; }

.address-bar {
  flex: 1;
  height: 24px;
  background: rgba(0,0,0,0.05);
  border-radius: 6px;
  font-size: 12px;
  display: flex;
  align-items: center;
  padding-left: 10px;
  color: #9ca3af;
}

.mockup-body {
  padding: 24px;
  height: 320px;
  position: relative;
  overflow: hidden;
  background: white;
  border-radius: 0 0 16px 16px;
}

.chat-area {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.message {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  max-width: 85%;
}

.ai-message { align-self: flex-start; }
.user-message { align-self: flex-end; flex-direction: row-reverse; }

.message-avatar {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: #eff6ff;
  color: #2563eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
}

.user-bg { background: #f3f4f6; color: #4b5563; font-size: 12px; font-weight: 600; }

.message-content {
  padding: 12px;
  border-radius: 12px;
  background: #f9fafb;
  width: 100%;
}

.ai-message .message-content { background: #eff6ff; }

.text-lines { display: flex; flex-direction: column; gap: 8px; width: 100%; }
.line { height: 8px; background: rgba(0,0,0,0.06); border-radius: 4px; }
.w-80 { width: 80%; } .w-60 { width: 60%; } .w-70 { width: 70%; } .w-90 { width: 90%; } .w-40 { width: 40%; }

.typing-indicator { display: flex; gap: 4px; margin-bottom: 8px; }
.typing-indicator span { width: 4px; height: 4px; background: #2563eb; border-radius: 50%; animation: bounce 1s infinite; }
.typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
.typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }

.delay-show { opacity: 0; animation: fadeIn 0.5s 1s forwards; }

.float-card {
  position: absolute;
  bottom: 24px;
  right: 24px;
  background: white;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 160px;
  animation: float 6s ease-in-out infinite;
}

.stats-card { display: flex; flex-direction: column; gap: 8px; }
.card-icon { width: 32px; height: 32px; border-radius: 8px; background: #fffbeb; color: #f59e0b; display: flex; align-items: center; justify-content: center; font-size: 18px; }
.card-info { display: flex; flex-direction: column; }
.card-info .label { font-size: 12px; color: #6b7280; }
.card-info .value { font-size: 18px; font-weight: 700; color: #111827; display: flex; align-items: center; gap: 4px; }
.up { font-size: 12px; color: #22c55e; background: #dcfce7; padding: 2px 4px; border-radius: 4px; }
.progress-bar { height: 6px; background: #f3f4f6; border-radius: 3px; overflow: hidden; }
.progress-bar .fill { height: 100%; background: #2563eb; border-radius: 3px; }

.mockup-glow {
  position: absolute;
  bottom: -40px;
  left: 10%;
  width: 80%;
  height: 40px;
  background: rgba(37, 99, 235, 0.2);
  filter: blur(40px);
  z-index: -1;
}

/* --- Features Container (Vertical Layout) --- */
.features-container {
  padding: 100px 0;
  background: #f8fafc;
  position: relative;
  overflow: hidden;
}

.section-header {
  text-align: center;
  margin-bottom: 80px;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
}

.section-title {
  font-size: 42px;
  font-weight: 800;
  margin-bottom: 20px;
  color: #0f172a;
  letter-spacing: -0.03em;
}

.section-subtitle {
  font-size: 20px;
  color: #64748b;
  line-height: 1.6;
}

.feature-block {
  margin-bottom: 120px;
  padding: 40px;
  border-radius: 32px;
  background: white;
  border: 1px solid rgba(226, 232, 240, 0.8);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.block-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 40px;
  padding-bottom: 24px;
  border-bottom: 1px solid #f1f5f9;
}

.icon-badge {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-badge.blue { background: #eff6ff; color: #2563eb; }
.icon-badge.purple { background: #f5f3ff; color: #7c3aed; }
.icon-badge.green { background: #ecfdf5; color: #059669; }

.block-header h3 {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 32px;
}

.feature-card {
  padding: 24px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
}

.feature-card:hover {
  background: white;
  border-color: rgba(37, 99, 235, 0.2);
  box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.1);
  transform: translateY(-4px);
}

.card-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  background: white;
}

.card-icon.blue-light { color: #2563eb; }
.card-icon.purple-light { color: #7c3aed; }
.card-icon.green-light { color: #059669; }

.feature-card h4 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  color: #1e293b;
}

.feature-card p {
  font-size: 14px;
  line-height: 1.6;
  color: #64748b;
  margin-bottom: 16px;
}

.hover-arrow {
  position: absolute;
  bottom: 24px;
  right: 24px;
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.3s ease;
  color: #94a3b8;
  font-weight: bold;
}

.feature-card:hover .hover-arrow {
  opacity: 1;
  transform: translateX(0);
}

/* --- 1. Domino Effect Animation (Topple/Stand Up) --- */
.domino-card {
  opacity: 0;
  transform-origin: bottom left;
  transform: rotate(-15deg) translateY(20px);
  transition: all 0.8s cubic-bezier(0.25, 1, 0.5, 1);
}

.domino-section.in-view .domino-card {
  opacity: 1;
  transform: rotate(0) translateY(0);
}

/* --- 2. Book Flip Animation --- */
.book-section {
  perspective: 2000px;
}

.book-card {
  opacity: 0;
  transform-origin: left center;
  transform: rotateY(-90deg);
  transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
  backface-visibility: hidden;
}

.book-section.in-view .book-card {
  opacity: 1;
  transform: rotateY(0);
}

/* --- 3. Deal / Elastic Pop Animation --- */
.deal-section {
  perspective: 1000px;
}

.deal-card {
  opacity: 0;
  transform: translateZ(-200px) scale(0.5);
  transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275); /* Elastic bounce */
}

.deal-section.in-view .deal-card {
  opacity: 1;
  transform: translateZ(0) scale(1);
}

/* Animations */
@keyframes fadeUp {
  to { opacity: 1; transform: translateY(0); }
}
@keyframes fadeIn {
  to { opacity: 1; }
}

.animate-fade-up {
  animation: fadeUp 0.8s ease-out forwards;
  opacity: 0;
  transform: translateY(20px);
}

.animate-fade-in {
  animation: fadeIn 1s ease-out forwards;
  opacity: 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .hero-container {
    flex-direction: column;
    text-align: center;
    gap: 80px;
  }
  
  .hero-content { max-width: 100%; margin: 0 auto; }
  .hero-desc { margin-left: auto; margin-right: auto; }
  .hero-actions { justify-content: center; }
  .trust-badges { justify-content: center; }
}

@media (max-width: 768px) {
  .hero-title { font-size: 40px; }
  .cards-grid { grid-template-columns: 1fr; }
  .feature-block { padding: 24px; }
}
</style>

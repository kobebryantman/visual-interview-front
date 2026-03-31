<template>
  <div class="page-header" :class="'color-' + colorScheme">
    <div class="header-content">
      <!-- 装饰性背景元素 -->
      <div class="header-bg-elements">
        <div class="bg-circle bg-circle-1"></div>
        <div class="bg-circle bg-circle-2"></div>
        <div class="bg-line bg-line-1"></div>
        <div class="bg-line bg-line-2"></div>
      </div>

      <!-- 主标题区域 -->
      <div class="title-container">
        <h1 class="page-title">
          <span class="title-main">{{ title }}</span>
          <span class="title-shadow">{{ title }}</span>
          <span class="title-outline">{{ title }}</span>
        </h1>

        <!-- 分割线 -->
        <div class="title-divider">
          <div class="divider-line divider-left"></div>
          <div class="divider-center">
            <div class="center-dot"></div>
          </div>
          <div class="divider-line divider-right"></div>
        </div>

        <!-- 副标题 -->
        <p class="page-subtitle" v-if="subtitle">{{ subtitle }}</p>
      </div>

      <!-- 装饰性图标 -->
      <div class="header-icons">
        <div class="icon-decoration icon-1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
        <div class="icon-decoration icon-2">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 6v6l4 2"/>
          </svg>
        </div>
        <div class="icon-decoration icon-3">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M9 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2z"/>
            <path d="M19 11h-4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2z"/>
            <path d="M7 15h10"/>
          </svg>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  subtitle?: string
  colorScheme?: 'blue' | 'green' | 'amber' | 'purple' | 'neutral'
}

withDefaults(defineProps<Props>(), {
  colorScheme: 'neutral'
})
</script>

<style scoped>
.page-header {
  position: relative;
  padding: 28px 24px;
  overflow: hidden;
  border-radius: 12px;
  margin-bottom: 20px;
  border: 1px solid #e5e7eb;
}

.header-content {
  position: relative;
  z-index: 2;
  text-align: left;
}

/* 背景装饰元素 */
.header-bg-elements {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1;
  pointer-events: none;
}

.bg-circle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.4;
  animation: float 6s ease-in-out infinite;
}

.bg-line {
  position: absolute;
  opacity: 0.3;
  animation: slide 8s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-15px) rotate(3deg); }
}

@keyframes slide {
  0%, 100% { opacity: 0.2; transform: translateX(-30px); }
  50% { opacity: 0.4; transform: translateX(0px); }
}

/* 柔和的背景色 */
.color-blue { background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%); }
.color-green { background: linear-gradient(135deg, #f8fafc 0%, #f0fdf4 100%); }
.color-amber { background: linear-gradient(135deg, #f8fafc 0%, #fffbeb 100%); }
.color-purple { background: linear-gradient(135deg, #f8fafc 0%, #faf5ff 100%); }
.color-neutral { background: linear-gradient(135deg, #f8fafc 0%, #f9fafb 100%); }

/* 背景圆圈 - 更内敛 */
.bg-circle-1 {
  width: 80px;
  height: 80px;
  top: -40px;
  right: 80px;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, transparent 70%);
  animation-delay: 0s;
}

.bg-circle-2 {
  width: 50px;
  height: 50px;
  bottom: -25px;
  left: 15%;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.05) 0%, transparent 70%);
  animation-delay: 3s;
}

/* 背景线条 */
.bg-line-1 {
  width: 120px;
  height: 1px;
  top: 35%;
  right: 20px;
  background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.08), transparent);
  transform: rotate(45deg);
  animation-delay: 1s;
}

.bg-line-2 {
  width: 80px;
  height: 1px;
  bottom: 35%;
  left: 10px;
  background: linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.06), transparent);
  transform: rotate(-30deg);
  animation-delay: 4s;
}

/* 标题容器 */
.title-container {
  position: relative;
  z-index: 3;
}

/* 主标题 */
.page-title {
  position: relative;
  margin: 0 0 12px 0;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

.title-main {
  position: relative;
  z-index: 3;
  display: inline-block;
}

.title-shadow {
  position: absolute;
  top: 3px;
  left: 2px;
  z-index: 2;
  filter: blur(2px);
  opacity: 0.15;
}

.title-outline {
  position: absolute;
  top: -1px;
  left: -1px;
  z-index: 1;
  -webkit-text-stroke: 0.5px rgba(0, 0, 0, 0.06);
}

/* 柔和的标题色 */
.color-blue .title-main { color: #1e3a5f; }
.color-blue .title-shadow { color: #3b82f6; }
.color-blue .title-outline { -webkit-text-stroke: 0.5px rgba(59, 130, 246, 0.15); }

.color-green .title-main { color: #1a3d2e; }
.color-green .title-shadow { color: #22c55e; }
.color-green .title-outline { -webkit-text-stroke: 0.5px rgba(34, 197, 94, 0.15); }

.color-amber .title-main { color: #3d2e1a; }
.color-amber .title-shadow { color: #f59e0b; }
.color-amber .title-outline { -webkit-text-stroke: 0.5px rgba(245, 158, 11, 0.15); }

.color-purple .title-main { color: #3d2a4d; }
.color-purple .title-shadow { color: #a855f7; }
.color-purple .title-outline { -webkit-text-stroke: 0.5px rgba(168, 85, 247, 0.15); }

.color-neutral .title-main { color: #1f2937; }
.color-neutral .title-shadow { color: #6b7280; }
.color-neutral .title-outline { -webkit-text-stroke: 0.5px rgba(107, 114, 128, 0.15); }

/* 分割线 */
.title-divider {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 8px;
}

.divider-line {
  height: 1px;
  flex: 1;
  max-width: 60px;
  position: relative;
  overflow: hidden;
}

.divider-line::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  animation: shimmer 3s infinite;
}

.divider-left { animation-delay: 0s; }
.divider-right { animation-delay: 1.5s; }

@keyframes shimmer {
  0% { left: -100%; }
  100% { left: 100%; }
}

/* 柔和的分割线色 */
.color-blue .divider-line { background: linear-gradient(90deg, transparent, #93c5fd, transparent); }
.color-blue .divider-line::before { background: linear-gradient(90deg, transparent, #bfdbfe, #93c5fd, transparent); }
.color-blue .center-dot { background: #60a5fa; }
.color-blue .center-ring { border-color: #60a5fa; }

.color-green .divider-line { background: linear-gradient(90deg, transparent, #86efac, transparent); }
.color-green .divider-line::before { background: linear-gradient(90deg, transparent, #bbf7d0, #86efac, transparent); }
.color-green .center-dot { background: #4ade80; }
.color-green .center-ring { border-color: #4ade80; }

.color-amber .divider-line { background: linear-gradient(90deg, transparent, #fcd34d, transparent); }
.color-amber .divider-line::before { background: linear-gradient(90deg, transparent, #fde68a, #fcd34d, transparent); }
.color-amber .center-dot { background: #fbbf24; }
.color-amber .center-ring { border-color: #fbbf24; }

.color-purple .divider-line { background: linear-gradient(90deg, transparent, #d8b4fe, transparent); }
.color-purple .divider-line::before { background: linear-gradient(90deg, transparent, #e9d5ff, #d8b4fe, transparent); }
.color-purple .center-dot { background: #c084fc; }
.color-purple .center-ring { border-color: #c084fc; }

.color-neutral .divider-line { background: linear-gradient(90deg, transparent, #d1d5db, transparent); }
.color-neutral .divider-line::before { background: linear-gradient(90deg, transparent, #e5e7eb, #d1d5db, transparent); }
.color-neutral .center-dot { background: #9ca3af; }
.color-neutral .center-ring { border-color: #9ca3af; }

.divider-center {
  position: relative;
  width: 10px;
  height: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.center-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  position: relative;
  z-index: 2;
  animation: pulse 2s infinite;
}

.center-ring {
  position: absolute;
  width: 10px;
  height: 10px;
  border: 1.5px solid;
  border-radius: 50%;
  animation: rotate 4s linear infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.7; }
}

@keyframes rotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 副标题 */
.page-subtitle {
  font-size: 13px;
  color: #6b7280;
  font-weight: 400;
  line-height: 1.5;
  margin: 0;
}

/* 装饰性图标 */
.header-icons {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: row;
  gap: 12px;
  z-index: 2;
}

.icon-decoration {
  width: 20px;
  height: 20px;
  opacity: 0.2;
  transition: all 0.3s ease;
  animation: float 4s ease-in-out infinite;
}

.icon-decoration:hover {
  opacity: 0.35;
  transform: scale(1.1);
}

.icon-1 { animation-delay: 0s; }
.icon-2 { animation-delay: 1.3s; }
.icon-3 { animation-delay: 2.6s; }

/* 柔和的图标色 */
.color-blue .icon-decoration { color: #60a5fa; }
.color-green .icon-decoration { color: #4ade80; }
.color-amber .icon-decoration { color: #fbbf24; }
.color-purple .icon-decoration { color: #c084fc; }
.color-neutral .icon-decoration { color: #9ca3af; }

.icon-decoration svg {
  width: 100%;
  height: 100%;
  stroke-width: 1.5;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .page-header {
    padding: 20px 16px;
    margin-bottom: 16px;
  }

  .page-title {
    font-size: 22px;
  }

  .header-icons {
    right: 14px;
    gap: 10px;
  }

  .icon-decoration {
    width: 18px;
    height: 18px;
  }
}

@media (max-width: 480px) {
  .page-header {
    padding: 16px 14px;
  }

  .page-title {
    font-size: 20px;
    margin-bottom: 10px;
  }

  .page-subtitle {
    font-size: 12px;
  }

  .title-divider {
    gap: 8px;
    margin-bottom: 6px;
  }

  .header-icons {
    display: none;
  }

  .bg-circle-1 {
    width: 60px;
    height: 60px;
    top: -30px;
    right: 40px;
  }

  .bg-circle-2 {
    width: 40px;
    height: 40px;
    bottom: -20px;
  }
}
</style>

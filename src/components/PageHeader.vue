<template>
  <div class="page-header">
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
        
        <!-- 黄金分割线 -->
        <div class="golden-divider">
          <div class="divider-line divider-left"></div>
          <div class="divider-center">
            <div class="center-dot"></div>
            <div class="center-ring"></div>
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
}

defineProps<Props>()
</script>

<style scoped>
.page-header {
  position: relative;
  padding: 60px 40px;
  overflow: hidden;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 24px;
  margin-bottom: 32px;
}

.header-content {
  position: relative;
  z-index: 2;
  text-align: left;
  max-width: 800px;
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
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.03) 0%, rgba(0, 0, 0, 0.01) 100%);
  animation: float 6s ease-in-out infinite;
}

.bg-circle-1 {
  width: 120px;
  height: 120px;
  top: -60px;
  right: -60px;
  animation-delay: 0s;
}

.bg-circle-2 {
  width: 80px;
  height: 80px;
  bottom: -40px;
  left: 20%;
  animation-delay: 3s;
}

.bg-line {
  position: absolute;
  background: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.02) 50%, transparent 100%);
  animation: slide 8s ease-in-out infinite;
}

.bg-line-1 {
  width: 200px;
  height: 2px;
  top: 30%;
  right: 0;
  transform: rotate(45deg);
  animation-delay: 1s;
}

.bg-line-2 {
  width: 150px;
  height: 1px;
  bottom: 40%;
  left: 0;
  transform: rotate(-30deg);
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

@keyframes slide {
  0%, 100% { opacity: 0; transform: translateX(-50px); }
  50% { opacity: 1; transform: translateX(0px); }
}

/* 标题容器 */
.title-container {
  position: relative;
  z-index: 3;
}

/* 主标题 - 三重阴影效果 */
.page-title {
  position: relative;
  margin: 0 0 20px 0;
  font-size: 48px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.title-main {
  position: relative;
  z-index: 3;
  background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: inline-block;
}

.title-shadow {
  position: absolute;
  top: 5px;
  left: 5px;
  z-index: 2;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.1) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: blur(1px);
}

.title-outline {
  position: absolute;
  top: -2px;
  left: -2px;
  z-index: 1;
  color: transparent;
  -webkit-text-stroke: 1px rgba(0, 0, 0, 0.1);
  text-stroke: 1px rgba(0, 0, 0, 0.1);
}

/* 黄金分割线 */
.golden-divider {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 24px 0;
  width: 100%;
  max-width: 400px;
}

.divider-line {
  height: 2px;
  background: linear-gradient(90deg, transparent 0%, #666 50%, transparent 100%);
  flex: 1;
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
  background: linear-gradient(90deg, transparent, #333, transparent);
  animation: shimmer 3s infinite;
}

.divider-left {
  animation-delay: 0s;
}

.divider-right {
  animation-delay: 1.5s;
}

@keyframes shimmer {
  0% { left: -100%; }
  100% { left: 100%; }
}

.divider-center {
  position: relative;
  width: 12px;
  height: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.center-dot {
  width: 6px;
  height: 6px;
  background: #333;
  border-radius: 50%;
  position: relative;
  z-index: 2;
  animation: pulse 2s infinite;
}

.center-ring {
  position: absolute;
  width: 12px;
  height: 12px;
  border: 2px solid #666;
  border-radius: 50%;
  animation: rotate 4s linear infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.2); opacity: 0.8; }
}

@keyframes rotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 副标题 */
.page-subtitle {
  font-size: 18px;
  color: #666;
  font-weight: 400;
  line-height: 1.6;
  margin: 0;
  max-width: 600px;
  opacity: 0.9;
}

/* 装饰性图标 */
.header-icons {
  position: absolute;
  right: 40px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: row;
  gap: 20px;
  z-index: 2;
}

.icon-decoration {
  width: 32px;
  height: 32px;
  opacity: 0.2;
  transition: all 0.3s ease;
  cursor: pointer;
}

.icon-decoration:hover {
  opacity: 0.4;
  transform: scale(1.1);
}

.icon-1 {
  color: #666;
  animation: float 4s ease-in-out infinite;
  animation-delay: 0s;
}

.icon-2 {
  color: #888;
  animation: float 4s ease-in-out infinite;
  animation-delay: 1.3s;
}

.icon-3 {
  color: #aaa;
  animation: float 4s ease-in-out infinite;
  animation-delay: 2.6s;
}

.icon-decoration svg {
  width: 100%;
  height: 100%;
  stroke-width: 1.5;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .page-header {
    padding: 40px 24px;
    margin-bottom: 24px;
  }
  
  .page-title {
    font-size: 36px;
  }
  
  .golden-divider {
    max-width: 300px;
  }
  
  .header-icons {
    right: 20px;
    gap: 16px;
  }
  
  .icon-decoration {
    width: 24px;
    height: 24px;
  }
}

@media (max-width: 480px) {
  .page-header {
    padding: 32px 20px;
  }
  
  .page-title {
    font-size: 28px;
  }
  
  .page-subtitle {
    font-size: 16px;
  }
  
  .golden-divider {
    gap: 12px;
    max-width: 250px;
  }
  
  .header-icons {
    display: none;
  }
}
</style>
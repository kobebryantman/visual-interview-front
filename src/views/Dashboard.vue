<template>
  <div class="w-full min-h-screen bg-gray-50 text-gray-800">

    <!-- ===== Hero ===== -->
    <section class="px-10 py-12 flex justify-between items-center">
      <div>
        <h1 class="text-4xl font-semibold mb-2">欢迎回来 👋</h1>
        <p class="text-gray-500 mb-4">这里是你的求职大模型专属 Dashboard</p>
        <div class="flex gap-4">
          <button class="btn-primary">开始模拟面试</button>
          <button class="btn-outline">优化简历</button>
        </div>
      </div>
      <div class="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm shadow-inner">
        头像
      </div>
    </section>

    <!-- ===== 核心功能卡片 ===== -->
    <section class="px-10 grid grid-cols-3 gap-6 mt-8">
      <div class="feature-card">
        <div class="text-3xl mb-2">🎤</div>
        <h3 class="font-semibold mb-1">AI 模拟面试</h3>
        <p class="text-gray-500 text-sm">真实语音对话 + 能力评估</p>
      </div>
      <div class="feature-card">
        <div class="text-3xl mb-2">📄</div>
        <h3 class="font-semibold mb-1">简历优化助手</h3>
        <p class="text-gray-500 text-sm">根据岗位优化简历结构</p>
      </div>
      <div class="feature-card">
        <div class="text-3xl mb-2">📊</div>
        <h3 class="font-semibold mb-1">能力趋势分析</h3>
        <p class="text-gray-500 text-sm">分析面试历史持续提升</p>
      </div>
    </section>

    <!-- ===== 数据概览 ===== -->
    <section class="px-10 mt-10">
      <h2 class="text-xl font-semibold mb-4">数据概览</h2>
      <div class="grid grid-cols-3 gap-6">
        <div class="data-card text-center">
          <div class="text-gray-500 mb-1 text-sm">最近面试分数</div>
          <div class="text-3xl font-semibold mb-1">86</div>
          <div class="text-gray-400 text-xs">较上一场 ↑ 4</div>
        </div>
        <div class="data-card text-center">
          <div class="text-gray-500 mb-1 text-sm">简历评分</div>
          <div class="text-3xl font-semibold mb-1">92</div>
          <div class="text-gray-400 text-xs">可进一步补充项目亮点</div>
        </div>
        <div class="data-card text-center">
          <div class="text-gray-500 mb-1 text-sm">学习进度</div>
          <div class="text-3xl font-semibold mb-1">67%</div>
          <div class="text-gray-400 text-xs">面试知识强化中</div>
        </div>
      </div>
    </section>

    <!-- ===== 折线图 ===== -->
    <section class="px-10 mt-10">
      <h2 class="text-xl font-semibold mb-4">最近 5 次模拟面试评分趋势</h2>
      <div class="chart-card">
        <svg viewBox="0 0 400 150" class="w-full h-40">
          <!-- 网格 -->
          <line x1="0" y1="20" x2="400" y2="20" stroke="#eee" />
          <line x1="0" y1="40" x2="400" y2="40" stroke="#eee" />
          <line x1="0" y1="60" x2="400" y2="60" stroke="#eee" />
          <line x1="0" y1="80" x2="400" y2="80" stroke="#eee" />
          <line x1="0" y1="100" x2="400" y2="100" stroke="#eee" />
          <line x1="0" y1="120" x2="400" y2="120" stroke="#eee" />
          <!-- 折线 -->
          <polyline 
            fill="none" 
            stroke="#555" 
            stroke-width="2"
            :points="'0,100 80,80 160,70 240,50 320,30 400,20'"
          />
        </svg>
      </div>
    </section>

    <!-- ===== 智能推荐 ===== -->
    <section class="px-10 mt-10">
      <h2 class="text-xl font-semibold mb-4">智能推荐</h2>
      <div class="grid grid-cols-3 gap-6">
        <div class="recommend-card text-center">今日重点练习：项目难点讲解</div>
        <div class="recommend-card text-center">简历建议：补充项目闭环能力描述</div>
        <div class="recommend-card text-center">文章推荐：Java 并发核心 10 问</div>
      </div>
    </section>

  </div>
</template>

<script setup lang="ts">
// 这里使用静态占位数据，后续可替换 LLM 动态数据

import { useUserStore } from "@/stores/user";
const userStore = useUserStore();
console.log(userStore.token,userStore.isLoggedIn)
</script>

<style scoped>
/* 按钮 */
.btn-primary {
  padding: 0.6rem 1.5rem;
  border-radius: 0.75rem;
  background-color: #111827;
  color: white;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-primary:hover {
  background-color: #1f2937;
}

.btn-outline {
  padding: 0.6rem 1.5rem;
  border-radius: 0.75rem;
  border: 1px solid #d1d5db;
  color: #374151;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-outline:hover {
  background-color: #f3f4f6;
}

/* 核心功能卡片 */
.feature-card {
  padding: 1.5rem;
  background: white;
  border-radius: 1rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}
.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 12px rgba(0,0,0,0.1);
}

/* 数据卡片 */
.data-card {
  padding: 1.5rem;
  background: white;
  border-radius: 1rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

/* 折线图卡片 */
.chart-card {
  padding: 1rem;
  background: white;
  border-radius: 1rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
  transition: box-shadow 0.2s;
}
.chart-card:hover {
  box-shadow: 0 6px 12px rgba(0,0,0,0.1);
}

/* 推荐卡片 */
.recommend-card {
  padding: 1.5rem;
  background: white;
  border-radius: 1rem;
  border: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}
.recommend-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}
</style>

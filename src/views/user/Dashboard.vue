<template>
  <div class="page-wrapper">
    <div class="dashboard">
      <!-- 1. 顶部导航 -->
      <nav class="nav-bar">
      <div class="text-xl font-bold">求职大模型</div>
      <div class="flex items-center gap-3">
        <span class="text-sm text-gray-500">Hi, {{ user.name }}</span>
        <!-- <img :src="user.avatar" class="w-10 h-10 rounded-full" alt="avatar" /> -->
      </div>
    </nav>

    <!-- 2. Hero -->
    <section class="hero">
      <div>
        <h1>欢迎回来 👋</h1>
        <p>这里是你的专属面试训练 Dashboard</p>
        <div class="hero-actions">
          <button class="btn-primary">开始模拟面试</button>
          <button class="btn-outline">优化简历</button>
        </div>
      </div>
    </section>

    <!-- 3. 核心功能 -->
    <section>
      <div class="feature-list">
        <div class="feature-card">
          <div class="feature-icon">🎤</div>
          <h3>AI 模拟面试</h3>
          <p>真实语音对话 + 能力评估</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📄</div>
          <h3>简历优化助手</h3>
          <p>根据岗位 JD 自动改写</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">📊</div>
          <h3>能力趋势分析</h3>
          <p>面试历史可视化 & 提升建议</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🎯</div>
          <h3>岗位匹配雷达</h3>
          <p>多维度打分，一眼看懂差距</p>
        </div>
      </div>
    </section>

    <!-- 4. 数据概览 -->
    <section>
      <h2 class="text-xl font-semibold mb-4">数据概览</h2>
      <div class="data-grid">
        <div class="data-card">
          <div class="text-sm text-gray-500">最近面试分数</div>
          <div class="value">{{ user.lastScore }}</div>
          <div class="delta">{{ user.lastRank }}</div>
        </div>
        <div class="data-card">
          <div class="text-sm text-gray-500">简历评分</div>
          <div class="value">{{ user.resumeScore }}</div>
          <div class="delta">可继续补充亮点</div>
        </div>
        <div class="data-card">
          <div class="text-sm text-gray-500">学习进度</div>
          <div class="value">{{ user.learnProgress }}<span class="text-lg">%</span></div>
          <div class="delta">面试知识强化中</div>
        </div>
        <div class="data-card">
          <div class="text-sm text-gray-500">累计模拟时长</div>
          <div class="value">4.2<span class="text-lg">h</span></div>
          <div class="delta">本周 +52 min</div>
        </div>
      </div>
    </section>

    <!-- 5. 趋势图 -->
    <section>
      <div class="chart-card">
        <div class="chart-header">
          <h2 class="text-xl font-semibold">最近 7 次模拟面试评分趋势</h2>
          <button class="btn-outline text-xs">查看详情</button>
        </div>

        <div class="chart">
          <svg viewBox="0 0 600 220" class="w-full h-full">
            <!-- 横网格 & 纵坐标 -->
            <g stroke="var(--c-line)" stroke-width="1">
              <!-- 横向网格 + 分数 -->
              <line x1="60" y1="40" x2="540" y2="40" />
              <line x1="60" y1="70" x2="540" y2="70" />
              <line x1="60" y1="100" x2="540" y2="100" />
              <line x1="60" y1="130" x2="540" y2="130" />
              <line x1="60" y1="160" x2="540" y2="160" />

              <!-- 纵向刻度线 -->
              <line x1="60" y1="40" x2="60" y2="170" stroke="var(--c-text-sub)" />
              <line x1="140" y1="170" x2="140" y2="175" stroke="var(--c-text-sub)" />
              <line x1="220" y1="170" x2="220" y2="175" stroke="var(--c-text-sub)" />
              <line x1="300" y1="170" x2="300" y2="175" stroke="var(--c-text-sub)" />
              <line x1="380" y1="170" x2="380" y2="175" stroke="var(--c-text-sub)" />
              <line x1="460" y1="170" x2="460" y2="175" stroke="var(--c-text-sub)" />
              <line x1="540" y1="170" x2="540" y2="175" stroke="var(--c-text-sub)" />
            </g>

            <!-- 纵坐标文字（分数） -->
            <g fill="var(--c-text-sub)" font-size="12">
              <text x="40" y="45">100</text>
              <text x="40" y="75">80</text>
              <text x="40" y="105">60</text>
              <text x="40" y="135">40</text>
              <text x="40" y="165">20</text>
            </g>

            <!-- 横坐标文字（次数） -->
            <g fill="var(--c-text-sub)" font-size="12" text-anchor="middle">
              <text x="60" y="190">1</text>
              <text x="140" y="190">2</text>
              <text x="220" y="190">3</text>
              <text x="300" y="190">4</text>
              <text x="380" y="190">5</text>
              <text x="460" y="190">6</text>
              <text x="540" y="190">7</text>
            </g>

            <!-- 渐变填充 -->
            <defs>
              <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--c-primary)" stop-opacity=".3" />
                <stop offset="100%" stop-color="var(--c-primary)" stop-opacity="0" />
              </linearGradient>
            </defs>

            <!-- 面积 -->
            <path
              d="M 60,170
             L 60,90
             L 140,70
             L 220,60
             L 300,100
             L 380,90
             L 460,70
             L 540,60
             L 540,170
             Z"
              fill="url(#grad)"
            />

            <!-- 曲线 -->
            <polyline
              fill="none"
              stroke="var(--c-primary)"
              stroke-width="3"
              stroke-linejoin="round"
              stroke-linecap="round"
              points="60,90 140,70 220,60 300,100 380,90 460,70 540,60"
            />

            <!-- 数据点 -->
            <g fill="var(--c-primary)">
              <circle cx="60" cy="90" r="4" />
              <circle cx="140" cy="70" r="4" />
              <circle cx="220" cy="60" r="4" />
              <circle cx="300" cy="100" r="4" />
              <circle cx="380" cy="90" r="4" />
              <circle cx="460" cy="70" r="4" />
              <circle cx="540" cy="60" r="4" />
            </g>
          </svg>
        </div>
      </div>
    </section>

    <!-- 6. 智能推荐 -->
    <section>
      <h2 class="text-xl font-semibold mb-4">智能推荐</h2>
      <div class="recommend-list">
        <div class="recommend-card">🔥 今日重点练习：项目难点讲解</div>
        <div class="recommend-card">📝 简历建议：补充项目闭环能力描述</div>
        <div class="recommend-card">📖 文章推荐：Java 并发核心 10 问</div>
        <div class="recommend-card">💡 面试技巧：STAR 法则实战案例</div>
        <div class="recommend-card">💡 每日一题：pinia的跨文件传值...</div>
      </div>
    </section>

    <!-- 7. 快速入口 -->
    <section>
      <h2 class="text-xl font-semibold mb-4">快速入口</h2>
      <div class="quick-actions">
        <button class="btn-primary">开始模拟面试</button>
        <button class="btn-outline">上传岗位 JD</button>
        <button class="btn-outline">历史回放</button>
        <button class="btn-outline">题库刷题</button>
      </div>
    </section>
  </div>
  </div>
</template>

<script setup lang="ts">
// 静态数据
const user = {
  name: "阿维",
  avatar: "https://picsum.photos/seed/avi/200/200.jpg",
  lastScore: 86,
  lastRank: "较上一场 ↑ 6",
  resumeScore: 92,
  learnProgress: 67,
};
</script>

<style>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

/* 全局变量 */
:root {
  --c-bg: #ffffff;
  --c-bg-soft: #f6f8fa;
  --c-line: #e5e7eb;
  --c-text: #111827;
  --c-text-sub: #6b7280;
  --c-primary: #000000;
  --c-primary-light: #e0e0e0;
  --radius: 16px;
  --fast: 0.2s ease;
}
@media (prefers-color-scheme: dark) {
  :root {
    --c-bg: #0f172a;
    --c-bg-soft: #1e293b;
    --c-line: #334155;
    --c-text: #f1f5f9;
    --c-text-sub: #94a3b8;
    --c-primary-light: rgba(79, 70, 229, 0.25);
  }
}
body {
  background: var(--c-bg);
  color: var(--c-text);
}
</style>

<style scoped>
.dashboard {
  width: 100%;
  margin: 0;
  padding: 20px;
  box-sizing: border-box;
}

/* --- NavBar --- */
.nav-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  background: var(--c-bg-soft);
  border-radius: var(--radius);
}

/* --- Hero --- */
.hero {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28px 20px;
  background: var(--c-bg-soft);
  border-radius: var(--radius);
  margin: 20px 0 20px 0;
}
.hero h1 {
  font-size: 40px;
  font-weight: 700;
  margin-bottom: 8px;
}
.hero p {
  color: var(--c-text-sub);
  margin-bottom: 20px;
}
.hero-actions {
  display: flex;
  gap: 12px;
}

/* --- 按钮 --- */
.btn-primary {
  padding: 10px 24px;
  border-radius: var(--radius);
  background: var(--c-primary);
  color: #fff;
  font-weight: 600;
  transition: background var(--fast);
}
.btn-primary:hover {
  background: #333333;
}
.btn-outline {
  padding: 10px 24px;
  border-radius: var(--radius);
  border: 1px solid var(--c-line);
  color: var(--c-text);
  font-weight: 600;
  transition: all var(--fast);
}
.btn-outline:hover {
  background: var(--c-bg);
}

/* --- Feature --- */
.feature-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}
.feature-card {
  padding: 28px;
  background: var(--c-bg-soft);
  border: 1px solid var(--c-line);
  border-radius: var(--radius);
  transition: transform var(--fast), box-shadow var(--fast);
}
.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.06);
}
.feature-icon {
  font-size: 40px;
  margin-bottom: 12px;
}

/* --- Data --- */
.data-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}
.data-card {
  padding: 24px;
  background: var(--c-bg-soft);
  border: 1px solid var(--c-line);
  border-radius: var(--radius);
  text-align: center;
}
.data-card .value {
  font-size: 36px;
  font-weight: 700;
  margin: 8px 0;
}
.data-card .delta {
  font-size: 12px;
  color: #10b981;
}

/* --- Chart --- */
.chart-card {
  padding: 24px;
  background: var(--c-bg-soft);
  border: 1px solid var(--c-line);
  border-radius: var(--radius);
  margin: 20px 0 20px 0;
}
.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
.chart {
  height: 400px;
  background: var(--c-bg);
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* --- Recommend --- */
.recommend-list {
  display: grid;
  grid-auto-flow: column;   /* 关键：列方向排列 */
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  grid-auto-columns: minmax(280px, 1fr); /* 每列最小/最大宽度 */
  gap: 20px;
  overflow-x: auto;         /* 横向滚动 */
  scroll-snap-type: x mandatory;   /* 可选：滚动吸附 */
}
.recommend-card {
  padding: 20px;
  background: var(--c-bg-soft);
  border: 1px solid var(--c-line);
  border-radius: var(--radius);
  font-size: 15px;
  transition: transform var(--fast), box-shadow var(--fast);
}
.recommend-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.05);
}

/* --- QuickActions --- */
.quick-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}
</style>

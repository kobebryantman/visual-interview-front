<template>
  <div class="page-wrapper">
    <div class="dashboard">
      <header class="topbar">
        <div class="brand">
          <div class="brand-mark">VI</div>
          <div>
            <div class="brand-title">Virtual Interview</div>
            <div class="brand-sub">面试成长工作台</div>
          </div>
        </div>
        <div class="topbar-center">
          <div class="search">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M11 4a7 7 0 1 1-4.95 11.95l-3.5 3.5-1.4-1.4 3.5-3.5A7 7 0 0 1 11 4Zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z"
              />
            </svg>
            <input type="text" placeholder="搜索训练、问题、简历" />
          </div>
        </div>
        <div class="topbar-actions">
          <button class="btn-secondary">生成报告</button>
          <button class="btn-primary">开始模拟面试</button>
          <div class="user-pill">
            <span class="user-dot"></span>
            <span>{{ userstore.user?.username}}</span>
          </div>
        </div>
      </header>

      <section class="hero">
        <div class="hero-main">
          <div class="hero-tag">本周概览</div>
          <h1>更聪明的训练，更快的成长</h1>
          <p>面试练习、能力诊断与复盘建议集中在一个视图里。</p>
          <div class="hero-actions">
            <button class="btn-primary">继续上次训练</button>
            <button class="btn-ghost">查看成长档案</button>
          </div>
          <div class="hero-stats">
            <div v-for="stat in heroStats" :key="stat.label" class="stat-card">
              <div class="stat-label">{{ stat.label }}</div>
              <div class="stat-value">
                {{ stat.value }}
                <span v-if="stat.unit" class="stat-unit">{{ stat.unit }}</span>
              </div>
              <div class="stat-trend">{{ stat.trend }}</div>
            </div>
          </div>
        </div>
        <div class="hero-side">
          <div class="focus-card">
            <div class="card-title">专注目标</div>
            <div class="progress-ring">
              <div class="ring-value">{{ progress }}%</div>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle class="ring-bg" cx="60" cy="60" r="52" />
                <circle
                  class="ring-fg"
                  cx="60"
                  cy="60"
                  r="52"
                  :style="{ strokeDasharray: ringCircumference, strokeDashoffset: ringOffset }"
                />
              </svg>
            </div>
            <div class="focus-sub">距离目标完成还有 3 次训练</div>
          </div>
          <div class="schedule-card">
            <div class="card-title">今日训练清单</div>
            <div class="schedule-list">
              <div v-for="item in todayPlan" :key="item.title" class="schedule-item">
                <div class="schedule-info">
                  <div class="schedule-title">{{ item.title }}</div>
                  <div class="schedule-meta">{{ item.meta }}</div>
                </div>
                <span class="schedule-time">{{ item.time }}</span>
              </div>
            </div>
            <button class="btn-light">加入计划</button>
          </div>
        </div>
      </section>

      <section class="grid two">
        <div class="card">
          <div class="card-head">
            <h2>关键指标</h2>
            <button class="btn-link">查看趋势</button>
          </div>
          <div class="kpi-grid">
            <div v-for="kpi in kpis" :key="kpi.label" class="kpi-card">
              <div class="kpi-label">{{ kpi.label }}</div>
              <div class="kpi-value">
                {{ kpi.value }}
                <span v-if="kpi.unit" class="kpi-unit">{{ kpi.unit }}</span>
              </div>
              <div class="kpi-trend" :class="kpi.trendType">{{ kpi.trend }}</div>
            </div>
          </div>
        </div>
        <div class="card">
          <div class="card-head">
            <h2>训练重点</h2>
            <button class="btn-link">配置计划</button>
          </div>
          <div class="focus-list">
            <div v-for="focus in focusAreas" :key="focus.title" class="focus-item">
              <div class="focus-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path :d="focus.icon" />
                </svg>
              </div>
              <div>
                <div class="focus-title">{{ focus.title }}</div>
                <div class="focus-desc">{{ focus.desc }}</div>
              </div>
              <span class="focus-score">{{ focus.score }}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="grid three">
        <div v-for="(feature, i) in features" :key="feature.title" class="feature-card" :class="'color-' + (i % 6)">
          <div class="feature-icon">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path :d="feature.icon" />
            </svg>
          </div>
          <div class="feature-title">{{ feature.title }}</div>
          <div class="feature-desc">{{ feature.desc }}</div>
        </div>
      </section>

      <section class="grid two">
        <div class="card chart-card">
          <div class="card-head">
            <h2>面试评分趋势</h2>
            <button class="btn-link">查看详情</button>
          </div>
          <div class="chart">
            <svg viewBox="0 0 600 220">
              <g stroke="var(--c-line)" stroke-width="1">
                <line x1="60" y1="40" x2="540" y2="40" />
                <line x1="60" y1="70" x2="540" y2="70" />
                <line x1="60" y1="100" x2="540" y2="100" />
                <line x1="60" y1="130" x2="540" y2="130" />
                <line x1="60" y1="160" x2="540" y2="160" />
                <line x1="60" y1="40" x2="60" y2="170" stroke="var(--c-text-sub)" />
                <line x1="140" y1="170" x2="140" y2="175" stroke="var(--c-text-sub)" />
                <line x1="220" y1="170" x2="220" y2="175" stroke="var(--c-text-sub)" />
                <line x1="300" y1="170" x2="300" y2="175" stroke="var(--c-text-sub)" />
                <line x1="380" y1="170" x2="380" y2="175" stroke="var(--c-text-sub)" />
                <line x1="460" y1="170" x2="460" y2="175" stroke="var(--c-text-sub)" />
                <line x1="540" y1="170" x2="540" y2="175" stroke="var(--c-text-sub)" />
              </g>
              <g fill="var(--c-text-sub)" font-size="12">
                <text x="40" y="45">100</text>
                <text x="40" y="75">80</text>
                <text x="40" y="105">60</text>
                <text x="40" y="135">40</text>
                <text x="40" y="165">20</text>
              </g>
              <g fill="var(--c-text-sub)" font-size="12" text-anchor="middle">
                <text x="60" y="190">1</text>
                <text x="140" y="190">2</text>
                <text x="220" y="190">3</text>
                <text x="300" y="190">4</text>
                <text x="380" y="190">5</text>
                <text x="460" y="190">6</text>
                <text x="540" y="190">7</text>
              </g>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="var(--c-primary)" stop-opacity=".3" />
                  <stop offset="100%" stop-color="var(--c-primary)" stop-opacity="0" />
                </linearGradient>
              </defs>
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
              <polyline
                fill="none"
                stroke="var(--c-primary)"
                stroke-width="3"
                stroke-linejoin="round"
                stroke-linecap="round"
                points="60,90 140,70 220,60 300,100 380,90 460,70 540,60"
              />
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
        <div class="card">
          <div class="card-head">
            <h2>智能推荐</h2>
            <button class="btn-link">全部</button>
          </div>
          <div class="insight-list">
            <div v-for="item in recommendations" :key="item.title" class="insight-card" :class="item.colorClass">
              <div class="insight-tag">{{ item.tag }}</div>
              <div class="insight-title">{{ item.title }}</div>
              <div class="insight-desc">{{ item.desc }}</div>
            </div>
          </div>
        </div>
      </section>

      <section class="card quick-card">
        <div class="card-head">
          <h2>快速入口</h2>
          <button class="btn-link">自定义</button>
        </div>
        <div class="quick-actions">
          <button v-for="action in quickActions" :key="action" class="btn-ghost">
            {{ action }}
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import {useUserStore} from "@/stores/api"
const userstore = useUserStore()

const user = {
  name: "阿维",
  lastScore: 86,
  resumeScore: 92,
  learnProgress: 67,
  weeklyHours: 4.2,
};

const progress = 72;
const ringRadius = 52;
const ringCircumference = 2 * Math.PI * ringRadius;
const ringOffset = ringCircumference * (1 - progress / 100);

const heroStats = [
  { label: "本周训练", value: 5, unit: "次", trend: "较上周 +2 次" },
  { label: "平均评分", value: user.lastScore, trend: "稳定提升中" },
  { label: "专注时长", value: 3.8, unit: "h", trend: "本周 +40 min" },
];

const todayPlan = [
  { title: "项目表达打磨", meta: "结构化叙述", time: "25 min" },
  { title: "系统设计追问", meta: "高并发场景", time: "35 min" },
  { title: "简历亮点优化", meta: "关键成果量化", time: "15 min" },
];

const kpis = [
  { label: "最近面试评分", value: user.lastScore, trend: "+6 比上次更好", trendType: "up" },
  { label: "简历评分", value: user.resumeScore, trend: "可继续补充亮点", trendType: "flat" },
  { label: "学习进度", value: user.learnProgress, unit: "%", trend: "稳步提升中", trendType: "up" },
  { label: "累计模拟时长", value: user.weeklyHours, unit: "h", trend: "本周 +52 min", trendType: "up" },
];

const focusAreas = [
  {
    title: "项目结构表达",
    desc: "强调挑战、方案与收益",
    score: "72",
    icon: "M4 5h16v14H4V5Zm2 2v10h12V7H6Zm2 2h8v2H8V9Zm0 4h6v2H8v-2Z",
  },
  {
    title: "系统设计思路",
    desc: "拆解边界与关键权衡",
    score: "68",
    icon: "M12 3a7 7 0 1 1-7 7 7 7 0 0 1 7-7Zm0 2a5 5 0 1 0 5 5 5 5 0 0 0-5-5Zm-1 2h2v3.2l2.4 2.4-1.4 1.4L11 11V7Z",
  },
  {
    title: "压力问题应对",
    desc: "保持逻辑与语速稳定",
    score: "81",
    icon: "M12 3a4 4 0 0 1 4 4v2.17a3 3 0 0 1 1.5 2.6V15a3 3 0 0 1-3 3H9.5a3 3 0 0 1-3-3v-3.23a3 3 0 0 1 1.5-2.6V7a4 4 0 0 1 4-4Zm-2 6.6V7a2 2 0 1 1 4 0v2.6a3.1 3.1 0 0 0-4 0Z",
  },
];

const features = [
  {
    title: "AI 模拟面试",
    desc: "全流程追问与多维度评分。",
    icon: "M12 3a4 4 0 0 1 4 4v5a4 4 0 0 1-8 0V7a4 4 0 0 1 4-4Zm-6 8h1v1a5 5 0 0 0 10 0v-1h1v1a6 6 0 0 1-5 5.92V20h3v1H8v-1h3v-3.08A6 6 0 0 1 6 12v-1Z",
  },
  {
    title: "简历优化助手",
    desc: "岗位导向优化与亮点提炼。",
    icon: "M8 3h8a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 2v12h8V5H8Zm2 3h4v2h-4V8Zm0 4h6v2h-6v-2Z",
  },
  {
    title: "能力趋势分析",
    desc: "可视化趋势与能力短板。",
    icon: "M4 19h16v2H2V3h2v16Zm4-2V9h2v8H8Zm4 0v-6h2v6h-2Zm4 0v-9h2v9h-2Z",
  },
  {
    title: "岗位匹配雷达",
    desc: "岗位差距与匹配度展示。",
    icon: "M12 2a10 10 0 1 1-7.07 2.93A9.96 9.96 0 0 1 12 2Zm0 2a8 8 0 1 0 5.66 2.34A7.96 7.96 0 0 0 12 4Zm0 2a1 1 0 0 1 1 1v3.59l2.7 2.7-1.4 1.42-3-3A1 1 0 0 1 11 11V7a1 1 0 0 1 1-1Z",
  },
  {
    title: "智能复盘建议",
    desc: "自动总结改进与补强策略。",
    icon: "M12 2a10 10 0 1 1-10 10A10 10 0 0 1 12 2Zm-1 5h2v6h-2V7Zm0 8h2v2h-2v-2Z",
  },
  {
    title: "成长档案",
    desc: "沉淀项目、能力与成果。",
    icon: "M6 4h9l3 3v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 2v14h10V8H12V6H6Zm2 4h6v2H8v-2Zm0 4h6v2H8v-2Z",
  },
];

const recommendations = [
  { tag: "训练重点", title: "系统设计 10 分钟挑战", desc: "快速拆解高并发架构问题", colorClass: "blue" },
  { tag: "简历建议", title: "补充关键成果指标", desc: "强调影响范围与量化结果", colorClass: "green" },
  { tag: "沟通提升", title: "STAR 表达训练", desc: "建立清晰的叙事链路", colorClass: "amber" },
  { tag: "项目复盘", title: "技术选型对比", desc: "突出权衡与长期影响", colorClass: "purple" },
];

const quickActions = ["上传岗位 JD", "历史回放", "题库刷题", "能力雷达", "我的报告", "预约训练"];
</script>

<style>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

:root {
  --c-bg: #f8fafc;
  --c-surface: #ffffff;
  --c-surface-2: #f1f5f9;
  --c-line: #e2e8f0;
  --c-text: #1e293b;
  --c-text-sub: #64748b;
  --c-primary: #6366f1;
  --c-primary-soft: rgba(99, 102, 241, 0.1);
  --c-primary-strong: #4f46e5;
  --c-accent: #818cf8;
  --c-shadow: 0 20px 50px rgba(15, 23, 42, 0.06);
  --radius: 14px;
  --radius-lg: 20px;
  --fast: 0.2s ease;
}
@media (prefers-color-scheme: dark) {
  :root {
    --c-bg: #0f172a;
    --c-surface: #1e293b;
    --c-surface-2: #334155;
    --c-line: #334155;
    --c-text: #f1f5f9;
    --c-text-sub: #94a3b8;
    --c-primary: #818cf8;
    --c-primary-soft: rgba(129, 140, 248, 0.15);
    --c-primary-strong: #a5b4fc;
    --c-accent: #c7d2fe;
    --c-shadow: 0 20px 50px rgba(2, 6, 23, 0.4);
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
  margin: 0px auto;
  padding: 28px;
  box-sizing: border-box;
  max-width: 2000px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.topbar {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-radius: var(--radius);
  background: var(--c-surface);
  border: 1px solid var(--c-line);
  box-shadow: var(--c-shadow);
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, var(--c-primary), var(--c-primary-strong));
}

.brand-title {
  font-size: 16px;
  font-weight: 700;
}

.brand-sub {
  font-size: 12px;
  color: var(--c-text-sub);
}

.topbar-center {
  display: flex;
  justify-content: center;
}

.search {
  width: min(460px, 100%);
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 14px;
  background: var(--c-surface-2);
  border: 1px solid var(--c-line);
}

.search svg {
  width: 18px;
  height: 18px;
  fill: var(--c-text-sub);
}

.search input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 14px;
  color: var(--c-text);
  outline: none;
}

.topbar-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 999px;
  background: var(--c-primary-soft);
  color: var(--c-primary-strong);
  font-weight: 600;
}

.user-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--c-primary-strong);
}

.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
  gap: 24px;
  padding: 28px;
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  border: 1px solid var(--c-line);
  box-shadow: var(--c-shadow);
}

.hero-main h1 {
  font-size: 34px;
  font-weight: 700;
  margin: 12px 0 8px;
}

.hero-main p {
  color: var(--c-text-sub);
  margin-bottom: 20px;
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  padding: 6px 12px;
  border-radius: 999px;
  background: var(--c-primary-soft);
  color: var(--c-primary-strong);
  font-size: 12px;
  font-weight: 600;
}

.hero-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
  margin-top: 20px;
}

.stat-card {
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--c-surface-2);
  border: 1px solid var(--c-line);
  display: grid;
  gap: 6px;
}

.stat-label {
  font-size: 12px;
  color: var(--c-text-sub);
}

.stat-value {
  font-size: 20px;
  font-weight: 700;
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.stat-unit {
  font-size: 12px;
  color: var(--c-text-sub);
}

.stat-trend {
  font-size: 12px;
  color: var(--c-text-sub);
}

.hero-side {
  display: grid;
  gap: 16px;
}

.card,
.focus-card,
.schedule-card {
  padding: 18px;
  border-radius: 18px;
  background: var(--c-surface);
  border: 1px solid var(--c-line);
  box-shadow: var(--c-shadow);
}

.card-title {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 12px;
}

.progress-ring {
  position: relative;
  width: 140px;
  height: 140px;
  margin: 8px auto 16px;
}

.progress-ring svg {
  width: 140px;
  height: 140px;
  transform: rotate(-90deg);
}

.ring-bg {
  fill: none;
  stroke: var(--c-line);
  stroke-width: 10;
}

.ring-fg {
  fill: none;
  stroke: var(--c-primary);
  stroke-width: 10;
  stroke-linecap: round;
  transition: stroke-dashoffset var(--fast);
}

.ring-value {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 20px;
}

.focus-sub {
  text-align: center;
  font-size: 12px;
  color: var(--c-text-sub);
}

.schedule-list {
  display: grid;
  gap: 10px;
}

.schedule-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  border-radius: 12px;
  background: var(--c-surface-2);
  border: 1px solid var(--c-line);
}

.schedule-title {
  font-weight: 600;
}

.schedule-meta {
  font-size: 12px;
  color: var(--c-text-sub);
}

.schedule-time {
  font-size: 12px;
  color: #5c6bc0;
  font-weight: 600;
}

.grid {
  display: grid;
  gap: 20px;
}

.grid.two {
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
}

.grid.three {
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}

.card-head h2 {
  font-size: 18px;
  font-weight: 700;
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}

.kpi-card {
  padding: 16px;
  border-radius: 14px;
  background: var(--c-surface-2);
  border: 1px solid var(--c-line);
  display: grid;
  gap: 6px;
}

.kpi-label {
  font-size: 12px;
  color: var(--c-text-sub);
}

.kpi-value {
  font-size: 22px;
  font-weight: 700;
  display: flex;
  align-items: baseline;
  gap: 6px;
}

.kpi-unit {
  font-size: 12px;
  color: var(--c-text-sub);
}

.kpi-trend {
  font-size: 12px;
  color: var(--c-text-sub);
}

.kpi-trend.up {
  color: #66bb6a;
}

.kpi-trend.flat {
  color: var(--c-text-sub);
}

.focus-list {
  display: grid;
  gap: 12px;
}

.focus-item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
  align-items: center;
  padding: 12px;
  border-radius: 14px;
  background: var(--c-surface-2);
  border: 1px solid var(--c-line);
}

.focus-icon {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: #e8eaf6;
  color: #5c6bc0;
}

.focus-icon svg {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.focus-title {
  font-weight: 600;
}

.focus-desc {
  font-size: 12px;
  color: var(--c-text-sub);
}

.focus-score {
  font-weight: 700;
  color: #5c6bc0;
}

.feature-card {
  padding: 18px;
  border-radius: 16px;
  background: var(--c-surface);
  border: 1px solid var(--c-line);
  box-shadow: var(--c-shadow);
  display: grid;
  gap: 10px;
}

.feature-icon {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: var(--c-surface-2);
  color: var(--c-primary-strong);
  transition: all var(--fast);
}

.feature-icon svg {
  width: 20px;
  height: 20px;
  fill: currentColor;
}

.feature-title {
  font-weight: 700;
}

.feature-desc {
  font-size: 13px;
  color: var(--c-text-sub);
}

/* Subtle color variations for feature cards - muted 4-color scheme */
.feature-card.color-0 .feature-icon { background: #e8eaf6; color: #5c6bc0; }
.feature-card.color-1 .feature-icon { background: #e8f5e9; color: #66bb6a; }
.feature-card.color-2 .feature-icon { background: #fff8e1; color: #ffb74d; }
.feature-card.color-3 .feature-icon { background: #f3e8ff; color: #ab7ff0; }
.feature-card.color-0 { border-left: 3px solid #5c6bc0; }
.feature-card.color-1 { border-left: 3px solid #66bb6a; }
.feature-card.color-2 { border-left: 3px solid #ffb74d; }
.feature-card.color-3 { border-left: 3px solid #ab7ff0; }

.chart {
  background: var(--c-surface-2);
  border-radius: 16px;
  padding: 12px;
}

.chart svg {
  width: 100%;
  height: 240px;
}

.insight-list {
  display: grid;
  gap: 12px;
}

.insight-card {
  padding: 14px 16px;
  border-radius: 14px;
  background: var(--c-surface-2);
  border: 1px solid var(--c-line);
  display: grid;
  gap: 8px;
  transition: all var(--fast);
  border-left: 3px solid transparent;
}

.insight-card:hover {
  transform: translateX(4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

/* Tag colors - limited to 4 */
.insight-card.blue { border-left-color: #3b82f6; }
.insight-card.green { border-left-color: #22c55e; }
.insight-card.amber { border-left-color: #f59e0b; }
.insight-card.purple { border-left-color: #a855f7; }

.insight-tag {
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 600;
  width: fit-content;
}

.insight-card.blue .insight-tag { background: #dbeafe; color: #1d4ed8; }
.insight-card.green .insight-tag { background: #dcfce7; color: #15803d; }
.insight-card.amber .insight-tag { background: #fef3c7; color: #b45309; }
.insight-card.purple .insight-tag { background: #f3e8ff; color: #7e22ce; }

.insight-title {
  font-weight: 700;
  font-size: 14px;
}

.insight-desc {
  font-size: 12px;
  color: var(--c-text-sub);
  line-height: 1.5;
}

.quick-card {
  display: grid;
  gap: 12px;
}

.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.btn-primary,
.btn-secondary,
.btn-ghost,
.btn-light,
.btn-link {
  border: none;
  background: none;
  font: inherit;
  cursor: pointer;
}

.btn-primary {
  padding: 10px 18px;
  border-radius: 10px;
  background: #5c6bc0;
  color: #fff;
  font-weight: 600;
  transition: transform var(--fast), box-shadow var(--fast);
  box-shadow: 0 2px 8px rgba(92, 107, 192, 0.2);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(92, 107, 192, 0.25);
}

.btn-secondary {
  padding: 10px 16px;
  border-radius: 12px;
  background: var(--c-surface-2);
  border: 1px solid var(--c-line);
  font-weight: 600;
}

.btn-ghost {
  padding: 10px 16px;
  border-radius: 12px;
  border: 1px solid var(--c-line);
  background: var(--c-surface);
  font-weight: 600;
  transition: background var(--fast);
}

.btn-ghost:hover {
  background: var(--c-surface-2);
}

.btn-light {
  padding: 10px 16px;
  border-radius: 12px;
  background: #5c6bc0;
  color: #fff;
  font-weight: 600;
  width: 100%;
  margin-top: 12px;
}

.btn-link {
  font-size: 13px;
  color: var(--c-primary-strong);
  font-weight: 600;
}

@media (max-width: 1200px) {
  .grid.two {
    grid-template-columns: 1fr;
  }

  .hero {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 900px) {
  .topbar {
    grid-template-columns: 1fr;
    align-items: flex-start;
  }

  .topbar-center {
    width: 100%;
  }

  .topbar-actions {
    flex-wrap: wrap;
  }
}

@media (max-width: 720px) {
  .dashboard {
    padding: 20px;
  }

  .hero-stats {
    grid-template-columns: 1fr;
  }
}
</style>

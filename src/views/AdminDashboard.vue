<template>
  <div class="page-wrapper">
    <div class="admin-dashboard">
      <div class="dashboard-header">
        <div class="header-content">
          <h1 class="page-title">仪表盘</h1>
          <p class="page-subtitle">欢迎使用管理后台</p>
        </div>
        <div class="header-actions">
          <div class="status-badge online">
            <span class="status-dot"></span>
            <span>系统正常</span>
          </div>
        </div>
      </div>

      <div class="dashboard-content">
        <div class="section" v-if="!hasData">
          <div class="empty-state">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
            </div>
            <h3 class="empty-title">暂无数据</h3>
            <p class="empty-desc">系统正在初始化，请稍后再来查看</p>
          </div>
        </div>

        <div class="section" v-else>
          <div class="stats-grid">
            <div class="stat-card">
              <div class="stat-icon users">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div class="stat-content">
                <div class="stat-value">1,234</div>
                <div class="stat-label">总用户数</div>
                <div class="stat-change positive">+12.5%</div>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-icon questions">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 1-3 3H2z"></path>
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 0 3 3h7z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
              </div>
              <div class="stat-content">
                <div class="stat-value">8,567</div>
                <div class="stat-label">题目总数</div>
                <div class="stat-change positive">+8.3%</div>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-icon interviews">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="12 2 2 7 12 22 22 7 12 2 7"></polygon>
                  <line x1="12" y1="22" x2="12" y2="15"></line>
                  <line x1="12" y1="2" x2="12" y2="9"></line>
                </svg>
              </div>
              <div class="stat-content">
                <div class="stat-value">3,892</div>
                <div class="stat-label">面试次数</div>
                <div class="stat-change positive">+15.2%</div>
              </div>
            </div>

            <div class="stat-card">
              <div class="stat-icon active">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <div class="stat-content">
                <div class="stat-value">892</div>
                <div class="stat-label">活跃用户</div>
                <div class="stat-change positive">+5.7%</div>
              </div>
            </div>
          </div>

          <div class="content-grid">
            <div class="card user-management">
              <div class="card-header">
                <div class="header-left">
                  <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <div class="header-text">
                    <h3 class="card-title">用户管理</h3>
                    <p class="card-subtitle">管理系统用户和权限</p>
                  </div>
                </div>
                <button class="view-all-btn">查看全部</button>
              </div>

              <div class="card-content">
                <div class="user-list">
                  <div class="user-item" v-for="i in 5" :key="i">
                    <div class="user-avatar">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    </div>
                    <div class="user-info">
                      <div class="user-name">用户 {{ i }}</div>
                      <div class="user-email">user{{ i }}@example.com</div>
                    </div>
                    <div class="user-status" :class="{ active: i <= 3 }">
                      {{ i <= 3 ? '活跃' : '离线' }}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="card question-management">
              <div class="card-header">
                <div class="header-left">
                  <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 1-3 3H2z"></path>
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 0 3 3h7z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                    </svg>
                  </div>
                  <div class="header-text">
                    <h3 class="card-title">题库管理</h3>
                    <p class="card-subtitle">管理面试题目和分类</p>
                  </div>
                </div>
                <button class="view-all-btn">查看全部</button>
              </div>

              <div class="card-content">
                <div class="question-stats">
                  <div class="question-stat-item">
                    <div class="stat-label">技术类</div>
                    <div class="stat-bar">
                      <div class="stat-progress" style="width: 75%"></div>
                    </div>
                    <div class="stat-count">3,245</div>
                  </div>
                  <div class="question-stat-item">
                    <div class="stat-label">行为类</div>
                    <div class="stat-bar">
                      <div class="stat-progress" style="width: 60%"></div>
                    </div>
                    <div class="stat-count">2,876</div>
                  </div>
                  <div class="question-stat-item">
                    <div class="stat-label">综合类</div>
                    <div class="stat-bar">
                      <div class="stat-progress" style="width: 85%"></div>
                    </div>
                    <div class="stat-count">2,446</div>
                  </div>
                </div>

                <div class="recent-questions">
                  <h4 class="section-title">最近添加</h4>
                  <div class="question-list">
                    <div class="question-item" v-for="i in 3" :key="i">
                      <div class="question-tag">技术</div>
                      <div class="question-text">Vue3 组合式 API 设计与实现 {{ i }}</div>
                      <div class="question-meta">
                        <span>2024-01-{{ 10 + i }}</span>
                        <span>中等难度</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="card analytics">
              <div class="card-header">
                <div class="header-left">
                  <div class="card-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <line x1="18" y1="20" x2="18" y2="10"></line>
                      <line x1="12" y1="20" x2="12" y2="4"></line>
                      <line x1="6" y1="20" x2="6" y2="14"></line>
                    </svg>
                  </div>
                  <div class="header-text">
                    <h3 class="card-title">数据分析</h3>
                    <p class="card-subtitle">查看系统使用情况和趋势</p>
                  </div>
                </div>
                <button class="view-all-btn">查看全部</button>
              </div>

              <div class="card-content">
                <div class="charts-grid">
                  <div class="chart-section">
                    <h4 class="chart-section-title">用户增长趋势</h4>
                    <LineChart
                      :data="lineChartData"
                      :series="['新增用户', '活跃用户']"
                      :width="600"
                      :height="250"
                    />
                  </div>

                  <div class="chart-section">
                    <h4 class="chart-section-title">题目分类统计</h4>
                    <BarChart
                      :data="barChartData"
                      :width="600"
                      :height="250"
                    />
                  </div>

                  <div class="chart-section">
                    <h4 class="chart-section-title">能力评估分布</h4>
                    <PieChart
                      :data="pieChartData"
                      :width="500"
                      :height="250"
                    />
                  </div>

                  <div class="chart-section">
                    <h4 class="chart-section-title">用户能力雷达</h4>
                    <RadarChart
                      :data="radarChartData"
                      :width="500"
                      :height="250"
                    />
                  </div>

                  <div class="chart-section">
                    <h4 class="chart-section-title">访问量趋势</h4>
                    <AreaChart
                      :data="areaChartData"
                      :series="['访问量']"
                      :width="600"
                      :height="250"
                    />
                  </div>

                  <div class="chart-section">
                    <h4 class="chart-section-title">用户分布</h4>
                    <DonutChart
                      :data="donutChartData"
                      :width="500"
                      :height="250"
                    />
                  </div>

                  <div class="chart-section">
                    <h4 class="chart-section-title">能力评分对比</h4>
                    <HorizontalBarChart
                      :data="horizontalBarChartData"
                      :width="600"
                      :height="250"
                    />
                  </div>

                  <div class="chart-section">
                    <h4 class="chart-section-title">用户活跃度</h4>
                    <ScatterChart
                      :data="scatterChartData"
                      :width="600"
                      :height="250"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue"
import { useUserStore } from "@/stores/api"

const userStore = useUserStore()
const hasData = ref(false)

const lineChartData = ref([
  { label: '周一', values: { '新增用户': 120, '活跃用户': 80 } },
  { label: '周二', values: { '新增用户': 200, '活跃用户': 150 } },
  { label: '周三', values: { '新增用户': 150, '活跃用户': 120 } },
  { label: '周四', values: { '新增用户': 280, '活跃用户': 200 } },
  { label: '周五', values: { '新增用户': 220, '活跃用户': 180 } },
  { label: '周六', values: { '新增用户': 300, '活跃用户': 250 } },
  { label: '周日', values: { '新增用户': 250, '活跃用户': 220 } }
])

const barChartData = ref([
  { label: '技术类', value: 3245 },
  { label: '行为类', value: 2876 },
  { label: '综合类', value: 2446 },
  { label: '场景类', value: 1892 },
  { label: '其他', value: 1234 }
])

const pieChartData = ref([
  { label: '技术能力', value: 3245 },
  { label: '沟通能力', value: 2876 },
  { label: '团队协作', value: 2446 },
  { label: '学习能力', value: 1892 },
  { label: '创新思维', value: 1234 }
])

const radarChartData = ref([
  { label: '技术能力', value: 85 },
  { label: '沟通能力', value: 72 },
  { label: '团队协作', value: 90 },
  { label: '学习能力', value: 78 },
  { label: '问题解决', value: 82 },
  { label: '创新思维', value: 75 }
])

const areaChartData = ref([
  { label: '周一', values: { '访问量': 1200 } },
  { label: '周二', values: { '访问量': 1900 } },
  { label: '周三', values: { '访问量': 1500 } },
  { label: '周四', values: { '访问量': 2800 } },
  { label: '周五', values: { '访问量': 2200 } },
  { label: '周六', values: { '访问量': 3000 } },
  { label: '周日', values: { '访问量': 2500 } }
])

const donutChartData = ref([
  { label: '活跃用户', value: 892 },
  { label: '新用户', value: 342 },
  { label: '流失用户', value: 56 },
  { label: '休眠用户', value: 123 },
  { label: '其他', value: 45 }
])

const horizontalBarChartData = ref([
  { label: '技术能力', value: 85 },
  { label: '沟通能力', value: 72 },
  { label: '团队协作', value: 90 },
  { label: '学习能力', value: 78 },
  { label: '问题解决', value: 82 }
])

const scatterChartData = ref([
  { x: 10, y: 20, label: '用户1' },
  { x: 20, y: 35, label: '用户2' },
  { x: 30, y: 25, label: '用户3' },
  { x: 40, y: 45, label: '用户4' },
  { x: 50, y: 30, label: '用户5' },
  { x: 60, y: 55, label: '用户6' },
  { x: 70, y: 40, label: '用户7' },
  { x: 80, y: 65, label: '用户8' },
  { x: 90, y: 50, label: '用户9' },
  { x: 100, y: 75, label: '用户10' }
])

onMounted(() => {
  console.log("管理员仪表盘已加载")
  console.log("当前用户:", userStore.user)
  
  setTimeout(() => {
    hasData.value = true
  }, 1000)
})
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.admin-dashboard {
  min-height: 100%;
  background: linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%);
  padding: 32px;
}

.dashboard-header {
  background: #ffffff;
  border-radius: 16px;
  padding: 24px 32px;
  margin-bottom: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.header-content {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.page-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.status-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.status-badge.online {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.dashboard-content {
  min-height: 400px;
  background: #ffffff;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.section {
  min-height: 400px;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 40px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}

.empty-icon {
  width: 80px;
  height: 80px;
  margin-bottom: 24px;
  color: #9ca3af;
}

.empty-icon svg {
  width: 100%;
  height: 100%;
}

.empty-title {
  font-size: 24px;
  font-weight: 600;
  color: #1a1a2e;
  margin: 0 0 12px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.empty-desc {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.stat-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.stat-icon.users {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
}

.stat-icon.questions {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: #ffffff;
}

.stat-icon.interviews {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: #ffffff;
}

.stat-icon.active {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: #ffffff;
}

.stat-icon svg {
  width: 24px;
  height: 24px;
}

.stat-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #1a1a2e;
  line-height: 1;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.stat-change {
  font-size: 13px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.stat-change.positive {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.stat-change.negative {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.analytics {
  grid-column: 1 / -1;
}

.card {
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  overflow: hidden;
}

.card-header {
  padding: 20px 24px;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
}

.card-icon svg {
  width: 20px;
  height: 20px;
}

.header-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.card-title {
  font-size: 18px;
  font-weight: 600;
  color: #1a1a2e;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.card-subtitle {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.view-all-btn {
  padding: 8px 16px;
  background: rgba(0, 0, 0, 0.04);
  color: #1a1a2e;
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.view-all-btn:hover {
  background: rgba(0, 0, 0, 0.08);
  border-color: rgba(0, 0, 0, 0.2);
}

.card-content {
  padding: 24px;
}

.user-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.02);
  transition: all 0.2s ease;
}

.user-item:hover {
  background: rgba(0, 0, 0, 0.04);
  transform: translateX(4px);
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
}

.user-avatar svg {
  width: 20px;
  height: 20px;
}

.user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: #1a1a2e;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.user-email {
  font-size: 12px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.user-status {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.user-status.active {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.user-status:not(.active) {
  background: rgba(107, 114, 128, 0.1);
  color: #6b7280;
}

.question-stats {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 24px;
}

.question-stat-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stat-label {
  width: 80px;
  font-size: 14px;
  font-weight: 500;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.stat-bar {
  flex: 1;
  height: 8px;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 4px;
  overflow: hidden;
}

.stat-progress {
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.stat-count {
  width: 80px;
  text-align: right;
  font-size: 14px;
  font-weight: 600;
  color: #1a1a2e;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.recent-questions {
  margin-top: 24px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #1a1a2e;
  margin: 0 0 16px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.question-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.question-item {
  padding: 12px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.02);
  transition: all 0.2s ease;
}

.question-item:hover {
  background: rgba(0, 0, 0, 0.04);
  transform: translateX(4px);
}

.question-tag {
  display: inline-block;
  padding: 2px 8px;
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
  margin-bottom: 8px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.question-text {
  font-size: 14px;
  color: #1a1a2e;
  margin-bottom: 8px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.question-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
  color: #6b7280;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.chart-section {
  background: #ffffff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.chart-section:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.chart-section-title {
  font-size: 16px;
  font-weight: 600;
  color: #1a1a2e;
  margin: 0 0 16px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .content-grid {
    grid-template-columns: 1fr;
  }
  
  .charts-grid {
    grid-template-columns: 1fr;
  }
}
</style>

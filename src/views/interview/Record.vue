<template>
  <div class="page-wrapper">
    <div class="record-page">
      <div class="page-header">
        <h1 class="page-title">面试记录</h1>
        <p class="page-subtitle">查看你的历史面试记录及整体数据分析</p>
      </div>

      <div class="content-container">
        <div class="stats-section">
          <InterviewStatsOverview
            :total-interviews="totalInterviews"
            :average-score="averageScore"
            :highest-score="highestScore"
          />
        </div>

        <div class="charts-section">
          <div class="chart-card">
            <GradientLineChart
              :chart-data="chartData"
              title-top="面试得分趋势（沿Y轴渐变）"
              title-bottom="面试得分趋势（沿X轴渐变）"
            />
          </div>
          <div class="chart-card">
            <GradientPieChart :pie-data="pieData" title="面试职位分布" />
          </div>
        </div>

        <div class="records-section">
          <div class="section-header">
            <h2 class="section-title">面试记录</h2>
            <div class="section-actions">
              <el-input
                v-model="searchKeyword"
                placeholder="搜索面试记录..."
                class="search-input"
                clearable
              >
                <template #prefix>
                  <el-icon><Search /></el-icon>
                </template>
              </el-input>
              <el-select
                v-model="filterPosition"
                placeholder="筛选职位"
                clearable
                class="filter-select"
              >
                <el-option label="全部" value="" />
                <el-option
                  v-for="position in uniquePositions"
                  :key="position"
                  :label="position"
                  :value="position"
                />
              </el-select>
            </div>
          </div>

          <div class="records-grid">
            <InterviewRecordCard
              v-for="record in filteredRecords"
              :key="record.date"
              :record="record"
              @click="handleRecordClick"
              @view-detail="handleViewDetail"
            />
          </div>

          <div v-if="filteredRecords.length === 0" class="empty-state">
            <el-empty description="暂无面试记录" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { Search } from "@element-plus/icons-vue";
import {
  InterviewStatsOverview,
  InterviewRecordCard,
  GradientLineChart,
  GradientPieChart,
} from "@/components/index";

interface FieldScores {
  [key: string]: number;
}

interface InterviewRecord {
  date: string;
  position: string;
  totalScore: number;
  fieldScores: FieldScores;
}

const router = useRouter();
const searchKeyword = ref("");
const filterPosition = ref("");

const records = ref<InterviewRecord[]>([
  { date: "2025-10-10", position: "前端开发", totalScore: 78, fieldScores: { 技术: 80, 沟通: 75 } },
  { date: "2025-10-12", position: "后端开发", totalScore: 82, fieldScores: { 技术: 85, 沟通: 78 } },
  { date: "2025-10-15", position: "算法岗", totalScore: 80, fieldScores: { 技术: 82, 沟通: 78 } },
  { date: "2025-10-17", position: "前端开发", totalScore: 84, fieldScores: { 技术: 88, 沟通: 80 } },
  { date: "2025-10-20", position: "后端开发", totalScore: 86, fieldScores: { 技术: 90, 沟通: 82 } },
  { date: "2025-10-22", position: "全栈开发", totalScore: 88, fieldScores: { 技术: 92, 沟通: 84 } },
  { date: "2025-10-25", position: "前端开发", totalScore: 90, fieldScores: { 技术: 94, 沟通: 86 } },
  { date: "2025-10-28", position: "算法岗", totalScore: 85, fieldScores: { 技术: 88, 沟通: 82 } },
]);

const totalInterviews = computed(() => records.value.length);

const averageScore = computed(() => {
  if (records.value.length === 0) return 0;
  const sum = records.value.reduce((acc, record) => acc + record.totalScore, 0);
  return Math.round(sum / records.value.length);
});

const highestScore = computed(() => {
  if (records.value.length === 0) return 0;
  return Math.max(...records.value.map((record) => record.totalScore));
});

const uniquePositions = computed(() => {
  const positions = records.value.map((record) => record.position);
  return [...new Set(positions)];
});

// 转换数据格式，适配GradientLineChart组件
const chartData = computed(() => {
  return records.value.map((record) => ({
    date: record.date,
    value: record.totalScore,
  }));
});

// 转换数据格式，适配GradientPieChart组件
const pieData = computed(() => {
  const positionCount: { [key: string]: number } = {};
  records.value.forEach((record) => {
    const pos = record.position;
    if (!pos) return;
    positionCount[pos] = (positionCount[pos] || 0) + 1;
  });
  // 转换为饼图需要的数据格式
  return Object.entries(positionCount).map(([name, value]) => ({
    name,
    value,
  }));
});

const filteredRecords = computed(() => {
  return records.value.filter((record) => {
    const matchKeyword =
      !searchKeyword.value ||
      record.position.toLowerCase().includes(searchKeyword.value.toLowerCase()) ||
      record.date.includes(searchKeyword.value);
    const matchPosition = !filterPosition.value || record.position === filterPosition.value;
    return matchKeyword && matchPosition;
  });
});

const handleRecordClick = (record: InterviewRecord) => {
  console.log("点击面试记录:", record);
};

const handleViewDetail = (record: InterviewRecord) => {
  // 使用date作为临时的id
  router.push(`/record/${record.date}`);
};
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.record-page {
  min-height: 100vh;
  background: #f9fafb;
  padding: 32px 24px;
}

.page-header {
  margin-bottom: 32px;
  text-align: center;
}

.page-title {
  font-size: 36px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 8px 0;
}

.page-subtitle {
  font-size: 16px;
  color: #6b7280;
  margin: 0;
}

.content-container {
  max-width: 1800px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.stats-section {
  width: 100%;
}

.charts-section {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
  gap: 24px;
}

.chart-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  min-height: 300px;
}

.records-section {
  width: 100%;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.section-title {
  font-size: 24px;
  font-weight: 600;
  color: #000000;
  margin: 0;
}

.section-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

.search-input {
  width: 280px;
}

.search-input :deep(.el-input__wrapper) {
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  transition: all 0.3s ease;
}

.search-input :deep(.el-input__wrapper:hover),
.search-input :deep(.el-input__wrapper.is-focus) {
  border-color: #000000;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.1);
}

.filter-select {
  width: 160px;
}

.filter-select :deep(.el-select__wrapper) {
  border-radius: 8px;
  border: 1px solid #e5e7eb;
}

.filter-select :deep(.el-select__wrapper:hover),
.filter-select :deep(.el-select__wrapper.is-focus) {
  border-color: #000000;
}

.records-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: 20px;
}

.empty-state {
  text-align: center;
  padding: 80px 24px;
  background: #ffffff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

@media (max-width: 1024px) {
  .charts-section {
    grid-template-columns: 1fr;
  }

  .records-grid {
    grid-template-columns: 1fr;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .search-input,
  .filter-select {
    width: 100%;
  }
}

@media (max-width: 640px) {
  .record-page {
    padding: 16px;
  }

  .page-title {
    font-size: 28px;
  }

  .page-subtitle {
    font-size: 14px;
  }
}
</style>

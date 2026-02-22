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
              :key="record.id || record.date"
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
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { Search } from "@element-plus/icons-vue";
import { ElLoading, ElMessage } from "element-plus";
import { api } from "@/utils/user";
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
  id?: number;
  date: string;
  position: string;
  jobId?: string | null;
  totalScore: number;
  fieldScores: FieldScores;
  conversationId?: string | null;
  startTime?: string | null;
  endTime?: string | null;
  feedback?: string | null;
}

const router = useRouter();
const searchKeyword = ref("");
const filterPosition = ref("");
const workflowId = import.meta.env.VITE_DIFY_EVAL_WORKFLOW_ID as string | undefined;

const records = ref<InterviewRecord[]>([]);

onMounted(async () => {
  try {
    const res = await api.get<InterviewRecord[]>("/interview/records");
    if (res.data) {
      records.value = res.data;
    }
  } catch (error) {
    console.error("Failed to fetch interview records:", error);
  }
});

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
    const jobKey = record.jobId?.trim() || record.position?.trim() || "未知";
    positionCount[jobKey] = (positionCount[jobKey] || 0) + 1;
  });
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

const handleViewDetail = async (record: InterviewRecord) => {
  if (!record.id) {
    console.warn("Record missing ID", record);
    return;
  }

  let loadingInstance: ReturnType<typeof ElLoading.service> | null = null;
  try {
    if (!record.feedback) {
      loadingInstance = ElLoading.service({
        fullscreen: true,
        text: "生成评价中...",
      });
    }
    const res = await api.post(
      `/interview/records/${record.id}/evaluation`,
      {
        workflow_id: workflowId,
        api_key_id: 3,
        timeout: 300,
      },
      { timeout: 30000 }
    );
    const feedback = res?.data?.feedback;
    if (feedback) {
      sessionStorage.setItem(`interview-eval-${record.id}`, feedback);
    } else {
      sessionStorage.setItem(`interview-eval-pending-${record.id}`, "1");
    }
  } catch (error) {
    console.error("Workflow evaluation failed:", error);
    sessionStorage.setItem(`interview-eval-pending-${record.id}`, "1");
    ElMessage.info("评价生成中，完成后会自动刷新");
  } finally {
    if (loadingInstance) loadingInstance.close();
  }

  router.push(`/record/${record.id}`);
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
  min-height: 100%;
  background: #f9fafb;
  padding: 24px 20px;
  box-sizing: border-box;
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
  width: 100%;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 32px;
  box-sizing: border-box;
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

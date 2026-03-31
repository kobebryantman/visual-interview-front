<template>
  <div class="page-wrapper">
    <transition name="fade">
      <ReviewModal
        v-if="showReviewModal"
        :record="reviewModalData"
        @close="showReviewModal = false"
        @submit="handleReviewSubmit"
      />
    </transition>
    <div class="interview-detail-view">
      <!-- 头部 -->
      <header class="detail-header">
        <div class="header-left">
          <button class="back-btn" @click="goBack">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              stroke="currentColor"
              stroke-width="2"
              fill="none"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            返回
          </button>
          <div class="header-title">
            <h1>面试详情</h1>
            <span class="status-badge">{{ interviewDetail?.evaluationLevel || "未评级" }}</span>
          </div>
        </div>
        <div class="header-right">
          <div class="meta-item">
            <span class="meta-label">面试官</span>
            <span class="meta-value">{{ interviewDetail?.interviewer }}</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">日期</span>
            <span class="meta-value">{{ interviewDetail?.date }}</span>
          </div>
        </div>
      </header>

      <div class="detail-content" v-if="interviewDetail">
        <!-- 左侧栏：概览与评分 -->
        <aside class="sidebar">
          <!-- 候选人卡片 -->
          <div class="detail-card profile-card">
            <div class="profile-header">
              <div class="avatar-placeholder">
                <img v-if="interviewDetail.candidateAvatar" :src="interviewDetail.candidateAvatar" alt="avatar" />
                <span v-else>{{ interviewDetail.candidateName.charAt(0) }}</span>
              </div>
              <div class="profile-info">
                <h2>{{ interviewDetail.candidateName }}</h2>
                <p>{{ interviewDetail.position }}</p>
              </div>
            </div>
            <div class="total-score-box">
              <svg class="score-ring" viewBox="0 0 36 36">
                <path
                  class="ring-bg"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  class="ring-progress"
                  :stroke-dasharray="`${interviewDetail.totalScore}, 100`"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div class="score-text">
                <span class="score-value">{{ interviewDetail.totalScore }}</span>
                <span class="score-label">总分</span>
              </div>
            </div>
          </div>
        </aside>

        <!-- 主内容区 -->
        <main class="main-content-area">
          <div class="detail-card charts-card">
            <div class="charts-row">
              <div class="chart-tile">
                <h3>活动热力图</h3>
                <div class="chart-wrapper-md">
                  <HeatmapChart title="" />
                </div>
              </div>
              <div class="chart-tile">
                <h3>能力评分</h3>
                <div class="chart-wrapper-md">
                  <AQIRadarChart
                    :indicators="scoreIndicators"
                    :cities="scoreCities"
                    title="能力评分"
                  />
                </div>
              </div>
            </div>
          </div>
          <!-- AI 评价 -->
          <div class="detail-card evaluation-card">
            <div class="card-header-row">
              <div class="title-with-icon">
                <span class="icon">✨</span>
                <h2>面试评价</h2>
              </div>
              <div class="header-actions">
                <button class="manual-eval-btn" @click="openReviewModal">
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    stroke="currentColor"
                    fill="none"
                    class="mr-2"
                  >
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                  </svg>
                  人工评价
                </button>
                <button class="ai-eval-btn" :disabled="aiLoading" @click="generateEvaluation">
                  <span v-if="aiLoading" class="loading-spinner"></span>
                  <span v-else>生成 AI 评价</span>
                </button>
              </div>
            </div>
            <div class="evaluation-body">
              <div v-if="interviewDetail.evaluationComments" class="evaluation-text">
                <div class="markdown-body" v-html="renderedMarkdown"></div>
              </div>
              <div v-else class="empty-state">暂无评价内容，点击右上角生成</div>
            </div>
          </div>

          

          <!-- 面试问题记录 -->
          <div class="detail-card questions-card">
            <h3>面试提问记录</h3>
            <div class="questions-timeline">
              <div
                class="timeline-item"
                v-for="(question, index) in interviewDetail.questions"
                :key="index"
              >
                <div class="timeline-marker">{{ index + 1 }}</div>
                <div class="timeline-content">
                  <p>{{ question }}</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <div class="loading-state" v-else>
        <div class="spinner"></div>
        <p>加载面试详情...</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, onBeforeUnmount } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useUserStore } from "@/stores/api";
import { api } from "@/utils/user";
import { ElMessage } from "element-plus";
import { AQIRadarChart, HeatmapChart, ReviewModal } from "@/components/index";

// 定义面试详情接口
interface InterviewDetail {
  id: string;
  candidateName: string;
  candidateAvatar?: string;
  position: string;
  date: string;
  totalScore: number;
  evaluationLevel: string;
  interviewer: string;
  fieldScores: {
    [key: string]: number;
  };
  evaluationComments: string;
  questions: string[];
}

interface ReviewModalData {
  id: string;
  candidateName: string;
  position: string;
  reviewed: boolean;
  score: number;
  detailedReview: string;
  dimensions: {
    technical: number;
    communication: number;
    logic: number;
    culture: number;
    potential: number;
  };
  questions: string[];
  tags: string[];
  summary: string;
  recommendation: string;
}

interface ReviewSubmitData {
  score: number;
  dimensions: {
    technical: number;
    communication: number;
    logic: number;
    culture: number;
    potential: number;
  };
  detailedReview: string;
}

const router = useRouter();
const route = useRoute();
const interviewDetail = ref<InterviewDetail | null>(null);
const aiLoading = ref(false);
const userStore = useUserStore();
const showReviewModal = ref(false);
const reviewModalData = ref<ReviewModalData | null>(null);
const workflowId = import.meta.env.VITE_DIFY_EVAL_WORKFLOW_ID as string | undefined;
const pollingTimer = ref<number | null>(null);
const pollingAttempts = ref(0);
const maxPollingAttempts = 36;
const pollingIntervalMs = 5000;
const pendingKey = (recordId: string) => `interview-eval-pending-${recordId}`;

const normalizeFeedback = (value: unknown) => {
  if (!value) return "";
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (parsed && typeof parsed.feedback_text === "string") {
          return parsed.feedback_text.replace(/\\n/g, "\n");
        }
      } catch {}
    }
    return value.replace(/\\n/g, "\n");
  }
  if (typeof value === "object") {
    const maybeFeedback = (value as { feedback_text?: string }).feedback_text;
    if (typeof maybeFeedback === "string") return maybeFeedback.replace(/\\n/g, "\n");
  }
  return String(value);
};

const buildInterviewDetail = (data: any): InterviewDetail => {
  let level = "良好";
  if (data.totalScore >= 90) level = "优秀";
  else if (data.totalScore >= 80) level = "良好";
  else if (data.totalScore >= 60) level = "合格";
  else level = "不合格";

  return {
    id: String(data.id),
    candidateName: userStore.user?.full_name || userStore.user?.username || "候选人",
    candidateAvatar: userStore.user?.avatar_url,
    position: data.position || "未知岗位",
    date: data.date,
    totalScore: data.totalScore,
    evaluationLevel: level,
    interviewer: "AI面试官",
    fieldScores: data.fieldScores || {},
    evaluationComments: normalizeFeedback(data.feedback),
    questions: [],
  };
};

const stopPolling = () => {
  if (pollingTimer.value !== null) {
    window.clearTimeout(pollingTimer.value);
    pollingTimer.value = null;
  }
  pollingAttempts.value = 0;
};

const getInterviewDetail = async () => {
  const id = route.params.id;
  if (!id) return;

  try {
    const res = await api.get(`/interview/records/${id}`);
    const data = res.data;
    interviewDetail.value = buildInterviewDetail(data);

    const cachedEvaluation = sessionStorage.getItem(`interview-eval-${id}`);
    if (cachedEvaluation && interviewDetail.value) {
      interviewDetail.value.evaluationComments = normalizeFeedback(cachedEvaluation);
      sessionStorage.removeItem(`interview-eval-${id}`);
    }
    const pending = sessionStorage.getItem(pendingKey(String(id)));
    if (!interviewDetail.value?.evaluationComments && pending) {
      aiLoading.value = true;
      startPollingEvaluation(String(id));
    }
  } catch (error) {
    console.error("Failed to fetch interview detail:", error);
    // Fallback or error handling
  }
};

const goBack = () => {
  router.push("/Record");
};

const scoreKeys = ["技术能力", "沟通能力", "解决问题能力", "情绪", "视频表现", "语音清晰度"];

const scoreIndicators = computed(() => {
  return scoreKeys.map((label) => ({ name: label, max: 100 }));
});

const scoreCities = computed(() => {
  if (!interviewDetail.value) return [];
  const values = scoreKeys.map((key) => Number(interviewDetail.value?.fieldScores?.[key] ?? 0));
  return [
    {
      name: "能力评分",
      data: [values],
      color: "#e4e4e7",
    },

  ];
});

onMounted(() => {
  getInterviewDetail();
});

onBeforeUnmount(() => {
  stopPolling();
});

const startPollingEvaluation = (recordId: string) => {
  if (pollingTimer.value !== null) return;

  const poll = async () => {
    try {
      const res = await api.get(`/interview/records/${recordId}`);
      const data = res.data;
      const feedback = normalizeFeedback(data?.feedback);
      if (feedback) {
        interviewDetail.value = buildInterviewDetail(data);
        aiLoading.value = false;
        sessionStorage.removeItem(pendingKey(recordId));
        stopPolling();
        return;
      }
    } catch (error) {
      console.error("轮询评价失败:", error);
    }

    pollingAttempts.value += 1;
    if (pollingAttempts.value >= maxPollingAttempts) {
      aiLoading.value = false;
      stopPolling();
      ElMessage.warning("评价生成超时，请稍后刷新页面查看");
      return;
    }

    pollingTimer.value = window.setTimeout(poll, pollingIntervalMs);
  };

  poll();
};

const generateEvaluation = async () => {
  if (!interviewDetail.value || aiLoading.value) return;
  aiLoading.value = true;
  try {
    const recordId = interviewDetail.value.id;
    const res = await api.post(`/interview/records/${recordId}/evaluation`, {
      workflow_id: workflowId || null,
      api_key_id: 3,
      timeout: 300,
    });
    const feedback = normalizeFeedback(res.data?.feedback);
    if (feedback && interviewDetail.value) {
      interviewDetail.value.evaluationComments = feedback;
      aiLoading.value = false;
      sessionStorage.removeItem(pendingKey(recordId));
      stopPolling();
      return;
    }
    sessionStorage.setItem(pendingKey(recordId), "1");
    startPollingEvaluation(recordId);
  } catch (error) {
    console.error("生成评价失败:", error);
    const recordId = interviewDetail.value?.id;
    if (recordId) {
      sessionStorage.setItem(pendingKey(recordId), "1");
      startPollingEvaluation(recordId);
      ElMessage.info("评价生成中，完成后会自动刷新");
    } else {
      aiLoading.value = false;
      ElMessage.error("生成评价失败");
    }
  } finally {
    if (!pollingTimer.value) {
      aiLoading.value = false;
    }
  }
};

const inlineTransform = (text: string) => {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
};

const renderMarkdown = (md: string) => {
  const lines = md.split(/\r?\n/);
  let html = "";
  let inCode = false;
  let inUL = false;
  let inOL = false;
  let inTable = false;
  let tableHeaderDone = false;
  const closeBlocks = () => {
    if (inCode) {
      html += "</code></pre>";
      inCode = false;
    }
    if (inUL) {
      html += "</ul>";
      inUL = false;
    }
    if (inOL) {
      html += "</ol>";
      inOL = false;
    }
    if (inTable) {
      html += "</tbody></table>";
      inTable = false;
      tableHeaderDone = false;
    }
  };
  for (const raw of lines) {
    const line = raw;
    if (/^\s*```/.test(line)) {
      if (!inCode) {
        closeBlocks();
        html += "<pre><code>";
        inCode = true;
      } else {
        html += "</code></pre>";
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      html += line.replace(/</g, "&lt;").replace(/>/g, "&gt;") + "\n";
      continue;
    }
    if (/^\s*---\s*$/.test(line)) {
      closeBlocks();
      html += "<hr/>";
      continue;
    }
    const h = line.match(/^(\#{1,6})\s+(.*)$/);
    if (h) {
      closeBlocks();
      const level = (h[1] ?? "").length || 1;
      const content = inlineTransform(h[2] ?? "");
      html += `<h${level}>${content}</h${level}>`;
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      if (!inOL) {
        closeBlocks();
        html += "<ol>";
        inOL = true;
      }
      const content = inlineTransform(line.replace(/^\s*\d+\.\s+/, ""));
      html += `<li>${content}</li>`;
      continue;
    }
    if (/^\s*-\s+/.test(line)) {
      if (!inUL) {
        closeBlocks();
        html += "<ul>";
        inUL = true;
      }
      const content = inlineTransform(line.replace(/^\s*-\s+/, ""));
      html += `<li>${content}</li>`;
      continue;
    }
    if (/^\|.*\|$/.test(line)) {
      if (!inTable) {
        closeBlocks();
        html += "<table><thead></thead><tbody>";
        inTable = true;
        tableHeaderDone = false;
      }
      if (/^\|\s*-+.*-+\s*\|$/.test(line)) {
        tableHeaderDone = true;
        continue;
      }
      const cells = line
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => inlineTransform(c.trim()));
      if (!tableHeaderDone) {
        html = html.replace("<thead></thead>", `<thead><tr>${cells.map((c) => `<th>${c}</th>`).join("")}</tr></thead>`);
        tableHeaderDone = true;
      } else {
        html += `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
      }
      continue;
    }
    if (line.trim().length === 0) {
      closeBlocks();
      continue;
    }
    closeBlocks();
    html += `<p>${inlineTransform(line)}</p>`;
  }
  closeBlocks();
  return html;
};

const renderedMarkdown = computed(() => {
  const text = interviewDetail.value?.evaluationComments || "";
  return renderMarkdown(text);
});

const openReviewModal = () => {
  if (!interviewDetail.value) return;

  reviewModalData.value = {
    id: interviewDetail.value.id,
    candidateName: interviewDetail.value.candidateName,
    position: interviewDetail.value.position,
    reviewed: true,
    score: interviewDetail.value.totalScore,
    detailedReview: interviewDetail.value.evaluationComments,
    dimensions: {
      technical: interviewDetail.value.fieldScores["技术能力"] || 80,
      communication: interviewDetail.value.fieldScores["沟通能力"] || 80,
      logic: interviewDetail.value.fieldScores["解决问题能力"] || 80,
      culture: interviewDetail.value.fieldScores["团队协作"] || 80,
      potential: interviewDetail.value.fieldScores["学习能力"] || 80,
    },
    questions: interviewDetail.value.questions,
    tags: [], // Could be parsed from comments or stored separately
    summary: "",
    recommendation: "maybe",
  };

  showReviewModal.value = true;
};

const handleReviewSubmit = async (data: ReviewSubmitData) => {
  if (!interviewDetail.value) return;

  try {
    const payload = {
      totalScore: data.score,
      fieldScores: {
        技术能力: data.dimensions.technical,
        沟通能力: data.dimensions.communication,
        解决问题能力: data.dimensions.logic,
        团队协作: data.dimensions.culture,
        学习能力: data.dimensions.potential,
      },
      evaluationComments: data.detailedReview,
    };

    await api.post(`/interview/records/${interviewDetail.value.id}/review`, payload);

    interviewDetail.value.totalScore = payload.totalScore;
    interviewDetail.value.evaluationComments = payload.evaluationComments;
    interviewDetail.value.fieldScores = payload.fieldScores;

    ElMessage.success("评价已保存");
    showReviewModal.value = false;
  } catch (error) {
    console.error("保存评价失败:", error);
    ElMessage.error("保存评价失败");
  }
};
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  background-color: #f8fafc; /* Slate-50 */
  overflow-y: auto;
  overflow-x: hidden;
}

.interview-detail-view {
  width: 100%;
  max-width: 100%;
  margin: 0;
  padding: 24px 32px;
  min-height: 100vh;
}

/* Header */
.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
  padding: 16px 24px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 10;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 24px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  color: #64748b;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.back-btn:hover {
  background: #f1f5f9;
  color: #0f172a;
  border-color: #cbd5e1;
}

.header-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-title h1 {
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.status-badge {
  padding: 4px 12px;
  background: #dbeafe;
  color: #1e40af;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.header-right {
  display: flex;
  gap: 24px;
}

.meta-item {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.meta-label {
  font-size: 12px;
  color: #94a3b8;
  margin-bottom: 2px;
}

.meta-value {
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

/* Layout Grid */
.detail-content {
  display: grid;
  grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}

/* Sidebar */
.sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
}

.detail-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  border: 1px solid #f1f5f9;
}

.detail-card h3 {
  font-size: 16px;
  font-weight: 600;
  color: #334155;
  margin: 0 0 16px 0;
}

/* Profile Card */
.profile-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.avatar-placeholder {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 24px;
  font-weight: 700;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
  overflow: hidden;
  flex-shrink: 0;
}

.avatar-placeholder img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile-info h2 {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 4px 0;
}

.profile-info p {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

.total-score-box {
  position: relative;
  width: 120px;
  height: 120px;
  margin: 0 auto;
}

.score-ring {
  transform: rotate(-90deg);
  width: 100%;
  height: 100%;
}

.ring-bg {
  fill: none;
  stroke: #f1f5f9;
  stroke-width: 2.5;
}

.ring-progress {
  fill: none;
  stroke: #3b82f6;
  stroke-width: 2.5;
  stroke-linecap: round;
  transition: stroke-dasharray 0.6s ease;
}

.score-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.score-value {
  display: block;
  font-size: 32px;
  font-weight: 800;
  color: #0f172a;
  line-height: 1;
}

.score-label {
  font-size: 12px;
  color: #94a3b8;
  font-weight: 500;
}

/* Skills List */
.skill-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.skill-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 6px;
  font-size: 13px;
}

.skill-name {
  color: #64748b;
  font-weight: 500;
}

.skill-score {
  color: #0f172a;
  font-weight: 600;
}

.progress-track {
  height: 6px;
  background: #f1f5f9;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #3b82f6;
  border-radius: 3px;
  transition: width 0.6s ease;
}

/* Main Content */
.main-content-area {
  display: flex;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
}

/* Evaluation Card */
.evaluation-card {
  min-height: 200px;
  border-left: 4px solid #3b82f6;
}

.card-header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.title-with-icon {
  display: flex;
  align-items: center;
  gap: 8px;
}

.title-with-icon .icon {
  font-size: 20px;
}

.title-with-icon h2 {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.manual-eval-btn {
  display: flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 8px;
  background: white;
  color: #18181b;
  border: 1px solid #e4e4e7;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.manual-eval-btn:hover {
  background: #f4f4f5;
  border-color: #d4d4d8;
}

.manual-eval-btn svg {
  margin-right: 6px;
}

.ai-eval-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 20px;
  background: #0f172a;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.15);
}

.ai-eval-btn:hover {
  background: #1e293b;
  transform: translateY(-1px);
}

.ai-eval-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.loading-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.evaluation-body {
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
  min-height: 100px;
}

.evaluation-text {
  font-size: 15px;
  line-height: 1.8;
  color: #334155;
  margin: 0;
  white-space: pre-wrap;
}

:deep(.markdown-body) {
  font-size: 14px;
  color: #334155;
}
:deep(.markdown-body h1),
:deep(.markdown-body h2),
:deep(.markdown-body h3),
:deep(.markdown-body h4) {
  margin: 16px 0 8px;
  color: #0f172a;
  font-weight: 600;
}
:deep(.markdown-body p) {
  margin: 8px 0;
}
:deep(.markdown-body hr) {
  border: none;
  border-top: 1px solid #e2e8f0;
  margin: 16px 0;
}
:deep(.markdown-body code) {
  background: #f1f5f9;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New",
    monospace;
}
:deep(.markdown-body pre) {
  background: #f1f5f9;
  padding: 12px;
  border-radius: 8px;
  overflow-x: auto;
}
:deep(.markdown-body table) {
  width: 100%;
  border-collapse: collapse;
  margin: 12px 0;
  font-size: 13px;
}
:deep(.markdown-body th),
:deep(.markdown-body td) {
  border: 1px solid #e2e8f0;
  padding: 8px 10px;
  text-align: left;
}
:deep(.markdown-body th) {
  background: #f8fafc;
  font-weight: 600;
  color: #0f172a;
}
:deep(.markdown-body ul),
:deep(.markdown-body ol) {
  padding-left: 18px;
  margin: 8px 0;
}
:deep(.markdown-body li) {
  margin: 4px 0;
}

.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100px;
  color: #94a3b8;
  font-size: 14px;
}

/* Charts Grid */
.charts-card {
  padding: 20px;
}

.charts-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 16px;
}

.chart-tile {
  background: #f8fafc;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.chart-tile h3 {
  font-size: 15px;
  font-weight: 600;
  color: #334155;
  margin: 0;
}

.chart-wrapper-md {
  height: 260px;
  width: 100%;
  background: #ffffff;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.chart-wrapper {
  height: 200px;
}

:deep(.heatmap-chart),
:deep(.aqi-radar-chart) {
  width: 100%;
  height: 100%;
  min-height: 0;
  max-width: 520px;
  margin: 0 auto;
}

:deep(.heatmap-chart .chart-container),
:deep(.aqi-radar-chart .chart-container) {
  width: 100%;
  height: 100%;
  min-height: 0;
}

/* Questions Timeline */
.questions-timeline {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.timeline-item {
  display: flex;
  gap: 16px;
  padding-bottom: 24px;
  position: relative;
}

.timeline-item:last-child {
  padding-bottom: 0;
}

.timeline-item:not(:last-child)::after {
  content: "";
  position: absolute;
  top: 32px;
  left: 14px;
  bottom: 0;
  width: 2px;
  background: #f1f5f9;
}

.timeline-marker {
  width: 30px;
  height: 30px;
  background: #eff6ff;
  color: #3b82f6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  flex-shrink: 0;
  z-index: 1;
}

.timeline-content {
  padding-top: 4px;
}

.timeline-content p {
  margin: 0;
  font-size: 15px;
  color: #334155;
  line-height: 1.6;
}

/* Loading */
.loading-state {
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #64748b;
  gap: 16px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e2e8f0;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* Transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 1024px) {
  .detail-content {
    grid-template-columns: 1fr;
  }

  .sidebar {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }
}

@media (max-width: 768px) {
  .detail-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .header-right {
    width: 100%;
    justify-content: space-between;
  }

  .sidebar {
    grid-template-columns: 1fr;
  }

  .charts-grid {
    grid-template-columns: 1fr;
  }
}
</style>

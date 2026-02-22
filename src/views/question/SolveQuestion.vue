<template>
  <div class="page-wrapper">
    <div class="solve-container">
      <!-- 顶部操作栏 -->
      <div class="top-bar">
        <div class="left-actions">
          <button class="back-btn" @click="router.back()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 class="page-title">
            <span class="id-badge">#{{ question.id }}</span>
            {{ question.title }}
          </h1>
        </div>
        <div class="right-actions">
          <div class="timer-display" v-if="timer > 0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            {{ formatTime(timer) }}
          </div>
          <button class="submit-btn" @click="submitAnswer" :disabled="loading || !answer.trim()">
            <span v-if="loading">提交中...</span>
            <span v-else>提交运行</span>
          </button>
        </div>
      </div>

      <div class="main-content">
        <div class="content-wrapper">
          <!-- 左侧：题目描述 -->
          <div class="left-panel">
            <div class="panel-header">
              <div class="tabs">
                <div class="tab-item active">题目描述</div>
                <div class="tab-item">评论 ({{ commentCount }})</div>
              </div>
            </div>

            <div class="panel-scroll-content">
              <div class="question-header">
                <div class="tags-row">
                  <span :class="['difficulty-tag', question.difficulty]">
                    {{ difficultyText }}
                  </span>
                  <span class="category-tag">{{ question.category }}</span>
                </div>

                <div class="meta-row">
                  <div class="meta-item">
                    <span class="label">时间限制</span>
                    <span class="value">{{ question.time_limit || "1000ms" }}</span>
                  </div>
                  <div class="meta-item">
                    <span class="label">内存限制</span>
                    <span class="value">{{ question.memory_limit || "128MB" }}</span>
                  </div>
                </div>
              </div>

              <div class="question-body markdown-body" v-html="question.description"></div>

              <div class="action-bar">
                <QuestionFavorite v-if="!isFavorited" :item="question" @click="toggleFavorite" />
                <QuestionCancelFavorite v-else :item="question" @click="toggleFavorite" />
              </div>
            </div>
          </div>
          <!-- 右侧：代码编辑 -->
          <div class="right-panel">
            <div class="panel-header">
              <div class="tabs">
                <button
                  v-for="tab in tabs"
                  :key="tab.id"
                  :class="['tab-btn', { active: activeTab === tab.id }]"
                  @click="activeTab = tab.id"
                >
                  {{ tab.name }}
                </button>
              </div>
              <div class="editor-actions">
                <button class="icon-btn" @click="resetAnswer" title="重置代码">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9 9z" />
                    <path d="M12 8v8M8 12h8" />
                  </svg>
                </button>
              </div>
            </div>

            <div class="editor-container">
              <div v-show="activeTab === 'answer'" class="code-editor-wrapper">
                <textarea
                  v-model="answer"
                  class="code-editor"
                  placeholder="// 在此输入你的代码..."
                  spellcheck="false"
                  :disabled="loading"
                  @input="onAnswerInput"
                ></textarea>
              </div>

              <div v-show="activeTab === 'solution'" class="solution-wrapper">
                <div class="solution-content" v-if="showSolution">
                  <div class="solution-body markdown-body" v-html="question.standard_answer"></div>
                </div>
                <div class="empty-state" v-else>
                  <div class="icon">🔒</div>
                  <p>提交答案并通过后查看解析</p>
                </div>
              </div>

              <div v-show="activeTab === 'evaluation'" class="evaluation-wrapper">
                <div class="evaluation-actions">
                  <button
                    class="evaluate-btn"
                    :disabled="evaluationLoading || !answer.trim()"
                    @click="generateEvaluation"
                  >
                    <span v-if="evaluationLoading">生成中...</span>
                    <span v-else>生成评价</span>
                  </button>
                </div>
                <div v-if="evaluationText" class="evaluation-content">
                  {{ evaluationText }}
                </div>
                <div v-else class="empty-state">
                  <div class="icon">🤖</div>
                  <p>{{ answer.trim() ? '点击生成获得 AI 评价' : '先输入答案再生成评价' }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- 底部评论区 -->
      <div class="comments-container">
        <Comments entityType="Question" :entityId="questionId" @count="updateCommentCount" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api } from "@/utils/user";
import { requestDifyChatStream } from "@/utils/dify";
import QuestionFavorite from "@/components/interview/QuestionFavorite.vue";
import QuestionCancelFavorite from "@/components/interview/QuestionCancelFavorite.vue";
import Comments from "@/components/community/Comments.vue";
import { useUserStore } from "@/stores/api";
const userStore = useUserStore();
const route = useRoute();
const router = useRouter();

const questionId = computed(() => parseInt(route.params.id as string));
const commentCount = ref(0);

const question = ref({
  id: 0,
  title: "加载中...",
  description: "",
  difficulty: "easy",
  category: "算法",
  time_limit: "",
  memory_limit: "",
  standard_answer: "",
  tags: "",
});

const answer = ref("");
const loading = ref(false);
const isFavorited = ref(false);
const showSolution = ref(false);
const activeTab = ref("answer");
const timer = ref(0);
const timerInterval = ref<number | null>(null);
const hasStartedTyping = ref(false);
const evaluationText = ref("");
const evaluationLoading = ref(false);

const tabs = [
  { id: "answer", name: "代码编辑" },
  { id: "solution", name: "题解" },
  { id: "evaluation", name: "AI 评价" },
];

const difficultyText = computed(() => {
  const map: Record<string, string> = {
    easy: "简单",
    medium: "中等",
    hard: "困难",
  };
  return map[question.value.difficulty] || "未知";
});

const updateCommentCount = (count: number) => {
  commentCount.value = count;
};

onMounted(async () => {
  await loadQuestion();
  await checkFavorite();
});

onUnmounted(() => {
  stopTimer();
});

async function loadQuestion() {
  try {
    loading.value = true;
    const response = await api.get(`/question/${questionId.value}`);
    question.value = response.data;
  } catch (error) {
    console.error("加载题目失败:", error);
  } finally {
    loading.value = false;
  }
}

async function checkFavorite() {
  try {
    const response = await api.get(`/favorited/${questionId.value}`);
    isFavorited.value = response.data;
  } catch (error) {
    console.error("检查收藏状态失败:", error);
  }
}

async function toggleFavorite() {
  try {
    const response = await api.post(`/favorited/${questionId.value}`);
    isFavorited.value = response.data.favorited;
  } catch (error) {
    console.error("切换收藏状态失败:", error);
  }
}

function resetAnswer() {
  if (confirm("确定要重置代码吗？")) {
    answer.value = "";
  }
}

async function submitAnswer() {
  if (!answer.value.trim()) return;

  try {
    loading.value = true;
    const response = await api.post("/record/", {
      question_id: questionId.value,
      user_answer: answer.value,
      time_used: Math.floor(Number(timer.value) / 1000),
    });

    showSolution.value = true;
    // 这里可以使用更友好的 Toast 提示
    alert(
      `运行成功！\n状态: ${response.data.is_correct ? "通过" : "未通过"}\n得分: ${
        response.data.score
      }`
    );
  } catch (error) {
    console.error("提交答案失败:", error);
    alert("提交失败，请重试");
  } finally {
    loading.value = false;
    stopTimer();
  }
}

function startTimer() {
  if (timerInterval.value) return;
  timer.value = 0;
  timerInterval.value = window.setInterval(() => {
    timer.value += 1000;
  }, 1000);
}

function stopTimer() {
  if (timerInterval.value) {
    clearInterval(timerInterval.value);
    timerInterval.value = null;
  }
}

function onAnswerInput() {
  if (!hasStartedTyping.value && answer.value.trim()) {
    hasStartedTyping.value = true;
    startTimer();
  }
}

function formatTime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
}

const stripHtml = (html: string) => html.replace(/<[^>]*>/g, "").trim();

const generateEvaluation = async () => {
  if (!answer.value.trim()) return;
  evaluationLoading.value = true;
  evaluationText.value = "";
  try {
    const prompt = [
      "你是面试官，请对候选人的答案进行评价，并给出改进建议。",
      `题目：${question.value.title}`,
      `题目描述：${stripHtml(question.value.description)}`,
      `参考答案：${stripHtml(question.value.standard_answer || "")}`,
      `我的答案：${answer.value}`,
      "请输出：总体评价、问题点、改进建议。",
    ].join("\n");

    const result = await requestDifyChatStream(
      {
        query: prompt,
        inputs: {},
        user: String(userStore.user?.id || "test_user"),
      },
      { token: userStore.token },
      (text) => {
        evaluationText.value = text;
      }
    );

    evaluationText.value = result.text;
  } catch (error) {
    console.error("生成评价失败:", error);
  } finally {
    evaluationLoading.value = false;
  }
};
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  background: #f4f4f5; /* Zinc-100 */
  display: flex;
  flex-direction: column;
  overflow: hidden;
  font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.solve-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* Top Bar */
.top-bar {
  height: 56px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid #e4e4e7; /* Zinc-200 */
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  flex-shrink: 0;
  z-index: 10;
}

.left-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.back-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #e4e4e7;
  background: #fff;
  border-radius: 6px;
  color: #52525b; /* Zinc-600 */
  cursor: pointer;
  transition: all 0.2s ease;
}

.back-btn:hover {
  background: #f4f4f5;
  color: #18181b;
}

.back-btn svg {
  width: 18px;
  height: 18px;
}

.page-title {
  font-size: 16px;
  font-weight: 600;
  color: #18181b;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
}

.id-badge {
  font-size: 12px;
  background: #f4f4f5;
  color: #71717a;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: monospace;
}

.right-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.timer-display {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: monospace;
  font-size: 14px;
  color: #52525b;
  background: #fff;
  padding: 4px 10px;
  border-radius: 4px;
  border: 1px solid #e4e4e7;
}

.timer-display svg {
  width: 16px;
  height: 16px;
  color: #71717a;
}

.submit-btn {
  height: 32px;
  padding: 0 16px;
  background: #18181b; /* Zinc-900 */
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 6px;
}

.submit-btn:hover:not(:disabled) {
  background: #27272a; /* Zinc-800 */
  transform: translateY(-1px);
}

.submit-btn:disabled {
  background: #a1a1aa;
  cursor: not-allowed;
}

/* Main Content */
.main-content {
  /* Use viewport height calculation to force size */
  height: calc(100vh - 470px); 
  display: flex;
  overflow: hidden;
  background: #fff;
  flex-shrink: 0;
  border-bottom: 1px solid #e4e4e7;
  flex-direction: column;
}
.content-wrapper {
  display: flex;
  flex-direction: row;
  flex: 1;
  height: 100%;
}

/* Left Panel */
.left-panel {
  width: 40%;
  min-width: 350px;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #e4e4e7;
  background: #fff;
}

.panel-header {
  height: 48px;
  border-bottom: 1px solid #e4e4e7;
  display: flex;
  align-items: center;
  padding: 0 16px;
  background: #fafafa; /* Zinc-50 */
  flex-shrink: 0;
}

.tabs {
  display: flex;
  gap: 24px;
  height: 100%;
}

.tab-item {
  height: 100%;
  display: flex;
  align-items: center;
  font-size: 13px;
  font-weight: 500;
  color: #71717a;
  cursor: pointer;
  position: relative;
  transition: color 0.2s;
}

.tab-item:hover {
  color: #18181b;
}

.tab-item.active {
  color: #18181b;
  font-weight: 600;
}

.tab-item.active::after {
  content: "";
  position: absolute;
  bottom: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background: #18181b;
}

.panel-scroll-content {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}

.question-header {
  margin-bottom: 24px;
}

.tags-row {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.difficulty-tag {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.difficulty-tag.easy {
  background: #ecfdf5;
  color: #059669;
}
.difficulty-tag.medium {
  background: #fffbeb;
  color: #d97706;
}
.difficulty-tag.hard {
  background: #fef2f2;
  color: #dc2626;
}

.category-tag {
  background: #f4f4f5;
  color: #52525b;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.meta-row {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #71717a;
}

.meta-item .label {
  margin-right: 4px;
}

.meta-item .value {
  color: #18181b;
  font-weight: 500;
}

.question-body {
  font-size: 14px;
  line-height: 1.6;
  color: #27272a;
  margin-bottom: 32px;
}

.action-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.divider {
  height: 1px;
  background: #e4e4e7;
  margin: 24px -24px;
}

/* Right Panel */
.right-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #fafafa;
  overflow: hidden;
}

.right-panel .panel-header {
  justify-content: space-between;
}

.tab-btn {
  height: 100%;
  background: transparent;
  border: none;
  font-size: 13px;
  color: #71717a;
  cursor: pointer;
  padding: 0 12px;
  position: relative;
  transition: all 0.2s;
}

.tab-btn:hover {
  color: #18181b;
  background: #f4f4f5;
}

.tab-btn.active {
  color: #18181b;
  font-weight: 600;
  background: #fff;
  border-top: 2px solid #18181b; /* Top highlight for editor tabs */
  border-bottom: 1px solid transparent; /* Cover bottom border */
  margin-bottom: -1px;
}

.editor-actions {
  display: flex;
  gap: 8px;
}

.icon-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid transparent;
  border-radius: 4px;
  background: transparent;
  color: #71717a;
  cursor: pointer;
  transition: all 0.2s;
}

.icon-btn:hover {
  background: #e4e4e7;
  color: #18181b;
}

.icon-btn svg {
  width: 16px;
  height: 16px;
}

.editor-container {
  flex: 1;
  position: relative;
  background: #fff;
}

.code-editor-wrapper {
  height: 100%;
  width: 100%;
}

.code-editor {
  width: 100%;
  height: 100%;
  padding: 16px;
  border: none;
  resize: none;
  font-family: "JetBrains Mono", "Fira Code", monospace;
  font-size: 14px;
  line-height: 1.5;
  background: #fff;
  color: #18181b;
  outline: none;
}

.solution-wrapper {
  height: 100%;
  overflow-y: auto;
  padding: 24px;
}

.evaluation-wrapper {
  height: 100%;
  overflow-y: auto;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.evaluation-actions {
  display: flex;
  justify-content: flex-end;
}

.evaluate-btn {
  height: 32px;
  padding: 0 16px;
  background: #18181b;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.evaluate-btn:disabled {
  background: #a1a1aa;
  cursor: not-allowed;
}

.evaluation-content {
  white-space: pre-wrap;
  line-height: 1.6;
  font-size: 14px;
  color: #18181b;
  background: #f8fafc;
  border: 1px solid #e4e4e7;
  border-radius: 10px;
  padding: 16px;
}

.empty-state {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #a1a1aa;
  gap: 12px;
}

.empty-state .icon {
  font-size: 32px;
  opacity: 0.5;
}

/* Markdown Styles */
:deep(.markdown-body) {
  font-size: 14px;
  color: #3f3f46;
}
:deep(.markdown-body h1),
:deep(.markdown-body h2),
:deep(.markdown-body h3) {
  margin-top: 1.5em;
  margin-bottom: 0.5em;
  color: #18181b;
}
:deep(.markdown-body p) {
  margin-bottom: 1em;
}
:deep(.markdown-body code) {
  background: #f4f4f5;
  padding: 2px 4px;
  border-radius: 4px;
  font-family: monospace;
  color: #ef4444;
}
:deep(.markdown-body pre) {
  background: #f4f4f5;
  padding: 12px;
  border-radius: 6px;
  overflow-x: auto;
  margin: 1em 0;
  align-items: center;
}

/* Comments Container */
.comments-container {
  padding: 16px 24px;
  background: #f9fafb; /* Lighter gray */
  flex-shrink: 0;
  border-top: 1px solid #e4e4e7;
}
</style>

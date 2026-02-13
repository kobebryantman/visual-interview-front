<template>
  <div class="page-wrapper">
    <div class="solve-page">
      <!-- 左侧：题目信息 -->
      <div class="question-panel">
        <div class="panel-header">
          <div class="header-left">
            <span :class="['difficulty-badge', question.difficulty]">
              {{ difficultyText }}
            </span>
            <span class="category-badge">{{ question.category }}</span>
          </div>
          <div class="header-right">
            <QuestionFavorite v-if="!isFavorited" :item="question" />
            <QuestionCancelFavorite v-else :item="question" />
          </div>
        </div>

        <div class="question-content">
          <h1 class="question-title">{{ question.title }}</h1>
          <div class="question-description" v-html="question.description"></div>
        </div>

        <div class="panel-footer">
          <div class="stats">
            <span class="stat-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v20M2 12h20" />
              </svg>
              {{ question.time_limit || "无限制" }}
            </span>
            <span class="stat-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12a9 9 0 1 1-9 9 9 9 0 0 1 9-9 9 9 0 0 1-9 9 9 9 0 0 1 9 9z" />
              </svg>
              {{ question.memory_limit || "无限制" }}
            </span>
          </div>
        </div>
      </div>

      <!-- 右侧：答题区域 -->
      <div class="answer-panel">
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
          <div class="header-actions">
            <button class="action-btn" @click="resetAnswer" title="重置">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 12a9 9 0 1 0 9-9 9 9 0 0 1-9 9 9 9 0 0 1-9-9 9 9 0 0 1 9 9z" />
                <path d="M12 8v8M8 12h8" />
              </svg>
            </button>
          </div>
        </div>

        <div class="answer-content">
          <!-- 答案输入 -->
          <div v-show="activeTab === 'answer'" class="answer-input-section">
            <div class="answer-header">
              <span class="answer-label">你的答案</span>
              <span class="answer-timer" v-if="timer > 0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                做题用时: {{ formatTime(timer) }}
              </span>
            </div>
            <textarea
              v-model="answer"
              class="answer-textarea"
              placeholder="请输入你的答案..."
              :disabled="loading"
              @input="onAnswerInput"
            ></textarea>
          </div>

          <!-- 答案解析 -->
          <div v-show="activeTab === 'solution'" class="solution-section">
            <div class="solution-content" v-if="showSolution">
              <div class="solution-header">
                <h3>参考答案</h3>
              </div>
              <div class="solution-body" v-html="question.standard_answer"></div>
            </div>
            <div class="solution-placeholder" v-else>
              <p>提交答案后查看参考答案</p>
            </div>
          </div>
        </div>

        <div class="panel-footer">
          <div class="footer-right">
            <button class="submit-btn" @click="submitAnswer" :disabled="loading || !answer.trim()">
              <span v-if="loading">提交中...</span>
              <span v-else>提交答案</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 评论区域 -->
    <div class="comments-container">
      <Comments entityType="Question" :entityId="questionId" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { api } from "@/utils/user";
import QuestionFavorite from "@/components/interview/QuestionFavorite.vue";
import QuestionCancelFavorite from "@/components/interview/QuestionCancelFavorite.vue";
import Comments from "@/components/community/Comments.vue";

const route = useRoute();
const router = useRouter();

const questionId = computed(() => parseInt(route.params.id as string));

const question = ref({
  id: 0,
  title: "",
  description: "",
  difficulty: "easy",
  category: "",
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

const tabs = [
  { id: "answer", name: "答案" },
  { id: "solution", name: "答案解析" },
];



const difficultyText = computed(() => {
  const map: Record<string, string> = {
    easy: "简单",
    medium: "中等",
    hard: "困难",
  };
  return map[question.value.difficulty] || "未知";
});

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
loadQuestion();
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
  answer.value = "";
}

async function submitAnswer() {
  if (!answer.value.trim()) {
    return;
  }

  try {
    loading.value = true;

    const response = await api.post("/record/", {
      question_id: questionId.value,
      user_answer: answer.value,
      time_used: Math.floor(Number(timer.value) / 1000)
    });

    showSolution.value = true;

    alert(
      `提交成功！\n正确性: ${response.data.is_correct ? "正确" : "错误"}\n得分: ${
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
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  min-height: 100vh;
  background: #f8f9fa;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24px 0;
}

.solve-page {
  display: flex;
  gap: 24px;
  width: 100%;
  max-width: 1600px;
  padding: 0 24px;
  box-sizing: border-box;
  margin-bottom: 24px;
}

.question-panel,
.answer-panel {
  flex: 1;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #e8e8e8;
}

.question-panel {
  flex: 1;
  max-width: 50%;
}

.answer-panel {
  flex: 1;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid #e8e8e8;
  background: #fafafa;
}

.header-left {
  display: flex;
  gap: 12px;
  align-items: center;
}

.difficulty-badge {
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.difficulty-badge.easy {
  background: #f0f0f0;
  color: #666;
  border: 1px solid #e0e0e0;
}

.difficulty-badge.medium {
  background: #e8e8e8;
  color: #555;
  border: 1px solid #d8d8d8;
}

.difficulty-badge.hard {
  background: #e0e0e0;
  color: #333;
  border: 1px solid #d0d0d0;
}

.category-badge {
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  background: #f5f5f5;
  color: #666;
  border: 1px solid #e8e8e8;
}

.header-right {
  display: flex;
  gap: 8px;
}

.favorite-btn {
  width: 40px;
  height: 40px;
  border: 1px solid #e8e8e8;
  background: #ffffff;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  color: #999;
}

.favorite-btn:hover {
  background: #f5f5f5;
  color: #666;
  border-color: #d8d8d8;
}

.favorite-btn.active {
  color: #333;
  background: #f0f0f0;
}

.favorite-btn svg {
  width: 20px;
  height: 20px;
}

.question-content {
  flex: 1;
  padding: 28px 24px;
  overflow-y: auto;
  background: #ffffff;
}

.question-title {
  font-size: 26px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 20px 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
  line-height: 1.4;
}

.question-description {
  font-size: 15px;
  line-height: 1.8;
  color: #4a4a4a;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", sans-serif;
}

.question-description >>> pre {
  background: #f8f9fa;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  border: 1px solid #e8e8e8;
}

.question-description >>> code {
  background: #f0f0f0;
  padding: 3px 8px;
  border-radius: 4px;
  font-family: "Courier New", monospace;
  font-size: 13px;
  color: #333;
}

.panel-footer {
  padding: 16px 24px;
  border-top: 1px solid #e8e8e8;
  background: #fafafa;
}

.stats {
  display: flex;
  gap: 24px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #666;
  font-weight: 500;
}

.stat-item svg {
  width: 18px;
  height: 18px;
}

.tabs {
  display: flex;
  gap: 4px;
  background: #f0f0f0;
  padding: 4px;
  border-radius: 8px;
}

.tab-btn {
  padding: 8px 20px;
  border: none;
  background: transparent;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  transition: all 0.2s ease;
}

.tab-btn:hover {
  color: #333;
}

.tab-btn.active {
  background: #ffffff;
  color: #333;
  font-weight: 600;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.header-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  width: 40px;
  height: 40px;
  border: 1px solid #e8e8e8;
  background: #ffffff;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  color: #999;
}

.action-btn:hover {
  background: #f5f5f5;
  color: #666;
  border-color: #d8d8d8;
}

.action-btn svg {
  width: 18px;
  height: 18px;
}

.answer-content {
  flex: 1;
  overflow-y: auto;
  background: #ffffff;
}

.answer-input-section {
  height: 100%;
  padding: 24px;
  display: flex;
  flex-direction: column;
}

.answer-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.answer-label {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
}

.answer-timer {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #666;
  background: #f0f0f0;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 600;
  border: 1px solid #e8e8e8;
}

.answer-timer svg {
  width: 16px;
  height: 16px;
}

.answer-textarea {
  width: 100%;
  flex: 1;
  min-height: 400px;
  padding: 20px;
  border: 1px solid #e8e8e8;
  border-radius: 12px;
  font-size: 14px;
  font-family: "Courier New", monospace;
  line-height: 1.6;
  color: #333;
  resize: none;
  outline: none;
  transition: all 0.2s ease;
  background: #fafafa;
}

.answer-textarea:focus {
  border-color: #333;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.05);
  background: #ffffff;
}

.answer-textarea::placeholder {
  color: #aaa;
}

.answer-textarea:disabled {
  background: #f8f9fa;
  cursor: not-allowed;
  color: #999;
}

.testcase-section {
  padding: 24px;
}

.testcase-item {
  background: #f8f9fa;
  border: 1px solid #e8e8e8;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
}

.testcase-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.testcase-title {
  font-size: 15px;
  font-weight: 600;
  color: #1a1a1a;
}

.testcase-status {
  font-size: 12px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 6px;
}

.testcase-status.pass {
  background: #e8f5e9;
  color: #4caf50;
  border: 1px solid #c8e6c9;
}

.testcase-status.fail {
  background: #ffebee;
  color: #f44336;
  border: 1px solid #ffcdd2;
}

.testcase-status.untested {
  background: #f5f5f5;
  color: #999;
  border: 1px solid #e8e8e8;
}

.testcase-body {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.testcase-row {
  display: flex;
  gap: 12px;
  font-size: 13px;
}

.testcase-row .label {
  font-weight: 600;
  color: #666;
  min-width: 70px;
}

.testcase-row .value {
  flex: 1;
  background: #ffffff;
  padding: 12px 16px;
  border-radius: 8px;
  font-family: "Courier New", monospace;
  color: #333;
  border: 1px solid #e8e8e8;
}

.solution-section {
  padding: 24px;
}

.solution-placeholder {
  padding: 60px 24px;
  text-align: center;
  color: #999;
  font-size: 15px;
  background: #f8f9fa;
  border-radius: 12px;
  border: 1px dashed #e8e8e8;
}

.solution-content {
  background: #f8f9fa;
  border: 1px solid #e8e8e8;
  border-radius: 12px;
  padding: 24px;
}

.solution-header {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e8e8e8;
}

.solution-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1a1a1a;
}

.solution-body {
  font-size: 14px;
  line-height: 1.8;
  color: #4a4a4a;
  font-family: "Courier New", monospace;
}

.panel-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-top: 1px solid #e8e8e8;
  background: #fafafa;
}

.footer-left {
  display: flex;
  gap: 16px;
}

.timer {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 600;
  color: #666;
  font-family: "Courier New", monospace;
}

.timer svg {
  width: 20px;
  height: 20px;
}

.footer-right {
  display: flex;
  gap: 12px;
}

.submit-btn {
  padding: 12px 32px;
  background: linear-gradient(135deg, #333 0%, #555 100%);
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  cursor: pointer;
  transition: all 0.2s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.submit-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #444 0%, #666 100%);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.submit-btn:active:not(:disabled) {
  transform: translateY(0);
  box-shadow: none;
}

.submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  background: #e0e0e0;
}

.comments-container {
  width: 100%;
  max-width: 1800px;
  margin: 0 auto;
  padding: 0 40px;
  box-sizing: border-box;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .solve-page {
    flex-direction: column;
  }

  .question-panel {
    max-width: 100%;
    min-height: 450px;
  }

  .answer-panel {
    min-height: 450px;
  }

  .comments-container {
    padding: 0 20px;
  }
}

@media (max-width: 768px) {
  .page-wrapper {
    padding: 16px 0;
  }

  .solve-page {
    padding: 0 16px;
    gap: 16px;
    margin-bottom: 16px;
  }

  .comments-container {
    padding: 0 16px;
  }

  .question-title {
    font-size: 22px;
  }

  .answer-textarea {
    min-height: 300px;
  }

  .panel-header {
    padding: 16px 20px;
  }

  .question-content {
    padding: 20px;
  }

  .answer-input-section {
    padding: 20px;
  }
}

/* 滚动条样式 */
.question-content::-webkit-scrollbar,
.answer-content::-webkit-scrollbar {
  width: 6px;
}

.question-content::-webkit-scrollbar-track,
.answer-content::-webkit-scrollbar-track {
  background: #f0f0f0;
}

.question-content::-webkit-scrollbar-thumb,
.answer-content::-webkit-scrollbar-thumb {
  background: #ccc;
  border-radius: 3px;
}

.question-content::-webkit-scrollbar-thumb:hover,
.answer-content::-webkit-scrollbar-thumb:hover {
  background: #999;
}
</style>

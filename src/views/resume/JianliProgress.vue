<template>
  <div class="page-wrapper">
    <el-container class="optimize-page">
      <!-- 顶部标题 -->
      <el-header height="60px" class="page-header">
        <h2>简历优化</h2>
      </el-header>

      <el-main class="page-main">
        <el-row :gutter="16">
          <!-- 左侧：简历预览（占位） -->
          <el-col :span="12">
            <el-card shadow="hover" class="resume-preview-card">
              <template #header>
                <span>简历预览</span>
              </template>
              <!-- 后续放 PdfViewer / HtmlPreview 组件 -->
              <div class="placeholder-box">简历预览占位</div>
            </el-card>
          </el-col>

        <!-- 右侧：优化面板（占位） -->
        <el-col :span="12">
          <el-card shadow="hover" class="optimize-panel-card">
            <template #header>
              <span>AI 优化建议</span>
            </template>
            <div class="optimize-input">
              <el-input
                v-model="resumeText"
                type="textarea"
                :rows="10"
                placeholder="粘贴简历文本或简历要点"
              />
              <el-button
                type="primary"
                size="large"
                class="full-width"
                :loading="aiLoading"
                @click="generateSuggestions"
              >
                生成优化建议
              </el-button>
            </div>
            <div v-if="aiSuggestion" class="ai-suggestion">{{ aiSuggestion }}</div>
            <div v-else class="placeholder-box">暂无建议，点击生成</div>
          </el-card>

          <!-- 操作栏 -->
          <el-card shadow="hover" class="action-card">
            <el-button type="primary" size="large" class="full-width">
              应用优化
            </el-button>
            <el-button size="large" class="full-width" style="margin-top:12px">
              下载新简历
            </el-button>
          </el-card>
        </el-col>
      </el-row>
    </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '@/stores/api'
import { requestDifyChatStream } from '@/utils/dify'

const resumeText = ref('')
const aiSuggestion = ref('')
const aiLoading = ref(false)
const userStore = useUserStore()

const generateSuggestions = async () => {
  if (!resumeText.value.trim()) return
  aiLoading.value = true
  aiSuggestion.value = ''
  try {
    const prompt = [
      '你是资深招聘面试官，请基于以下简历内容给出优化建议。',
      '请输出：整体评价、亮点、问题点、可量化改进建议。',
      `简历内容：${resumeText.value}`
    ].join('\n')

    const result = await requestDifyChatStream(
      {
        query: prompt,
        inputs: {},
        user: String(userStore.user?.id || 'test_user'),
      },
      { token: userStore.token },
      (text) => {
        aiSuggestion.value = text
      }
    )

    aiSuggestion.value = result.text
  } catch (error) {
    console.error('生成建议失败:', error)
  } finally {
    aiLoading.value = false
  }
}
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.optimize-page {
  height: 100vh;
  background: #f8f9fa;
  display: flex;
  flex-direction: column;
}

.page-header {
  display: flex;
  align-items: center;
  padding: 0 32px;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  height: 64px;
  border-bottom: 1px solid #eaecef;
}

.page-header h2 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  color: #333333;
}

.page-main {
  padding: 24px;
  flex: 1;
  overflow-y: auto;
}

/* 卡片样式优化 */
.resume-preview-card,
.optimize-panel-card,
.action-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: all 0.2s ease;
  margin-bottom: 24px;
}

.resume-preview-card:hover,
.optimize-panel-card:hover,
.action-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

/* 卡片头部样式 */
:deep(.el-card__header) {
  padding: 16px;
  border-bottom: 1px solid #f0f2f5;
  background-color: #fafafa;
  border-radius: 8px 8px 0 0;
}

:deep(.el-card__header) .el-card__title {
  font-size: 16px;
  font-weight: 600;
  color: #333333;
}

/* 卡片内容区域 */
:deep(.el-card__body) {
  padding: 20px;
}

/* 占位符样式优化 */
.placeholder-box {
  height: 450px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
  background: #fafafa;
  border: 1px dashed #dcdfe6;
  border-radius: 6px;
  font-size: 14px;
  transition: all 0.2s ease;
}

.placeholder-box:hover {
  border-color: #c0c4cc;
  background: #f5f7fa;
}

.optimize-input {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}

.ai-suggestion {
  white-space: pre-wrap;
  line-height: 1.6;
  font-size: 14px;
  color: #18181b;
  background: #f8fafc;
  border: 1px solid #e4e4e7;
  border-radius: 10px;
  padding: 16px;
  min-height: 160px;
}

/* 按钮样式优化 */
.full-width {
  width: 100%;
  height: 44px;
  font-size: 15px;
  font-weight: 500;
  border-radius: 6px;
  transition: all 0.2s ease;
}

:deep(.el-button--primary) {
  background-color: #000000;
  border-color: #000000;
}

:deep(.el-button--primary:hover) {
  background-color: #333333;
  border-color: #333333;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

:deep(.el-button--default) {
  background-color: #ffffff;
  border-color: #dcdfe6;
  color: #606266;
}

:deep(.el-button--default:hover) {
  background-color: #f5f7fa;
  border-color: #c0c4cc;
  color: #000000;
}

/* 栅格间距调整 */
:deep(.el-row) {
  margin-bottom: 0;
}

:deep(.el-col) {
  padding: 0 8px;
}
</style>

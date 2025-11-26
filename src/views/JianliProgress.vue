<template>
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
            <!-- 后续放 AIComment / ScoreRadar / KeyworkHighlight 组件 -->
            <div class="placeholder-box">优化建议占位</div>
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
</template>

<script setup lang="ts">
// 后续导入各子组件 & API
</script>

<style scoped>
.optimize-page {
  height: 100vh;
  background: #f5f7fa;
}
.page-header {
  display: flex;
  align-items: center;
  padding-left: 24px;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}
.page-main {
  padding: 16px;
}
.placeholder-box {
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #909399;
  background: #fafafa;
  border-radius: 4px;
}
.full-width {
  width: 100%;
}
</style>
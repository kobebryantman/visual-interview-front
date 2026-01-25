<template>
  <div class="page-wrapper">
    <div class="w-full h-full p-8 bg-gray-50 flex justify-center">
      <div class="w-full max-w-5xl space-y-6">

        <!-- 页面标题 -->
        <h1 class="text-2xl font-semibold text-gray-800">面试反馈报告</h1>

        <div class="grid grid-cols-3 gap-6">
          <!-- 左侧：模拟内容占位（你以后替换为视频/音频/文本等） -->
          <div class="col-span-2 space-y-6">
            <div class="bg-white p-6 rounded-2xl shadow-sm h-64 flex items-center justify-center text-gray-400">
              此区域可用于放置"多模态面试回放 / 视频 / 文本记录"
            </div>

            <div class="bg-white p-6 rounded-2xl shadow-sm h-64 flex items-center justify-center text-gray-400">
              这里可以放置"实时情绪分析曲线 / 发言内容分析"
            </div>
          </div>

          <!-- 右侧：综合面试反馈（核心模块） -->
          <div class="col-span-1">
            <div class="bg-white p-5 rounded-2xl shadow-md">
              <h2 class="text-lg font-semibold text-gray-800 mb-4">综合面试反馈</h2>

              <!-- 简历反馈 -->
              <section class="mb-5">
                <h3 class="font-medium text-gray-700 mb-2">📄 简历反馈</h3>
                <ul class="text-gray-600 text-sm space-y-1 leading-relaxed">
                  <li>• 项目经历真实完整，具备业务理解能力。</li>
                  <li>• 技术栈覆盖较全面，但实战深度可提升。</li>
                <li>• 缺少可量化成果的数据支撑。</li>
              </ul>
            </section>

            <hr class="my-4">

            <!-- 面试表现 -->
            <section class="mb-5">
              <h3 class="font-medium text-gray-700 mb-2">🎤 面试过程反馈</h3>
              <ul class="text-gray-600 text-sm space-y-1 leading-relaxed">
                <li>• 回答逻辑清晰，语言表达自然。</li>
                <li>• 处理追问能力中等，部分场景回答较浅。</li>
                <li>• 情绪稳定性高，镜头专注度良好。</li>
                <li>• 具备成长潜力，但系统设计理解略弱。</li>
              </ul>
            </section>

            <hr class="my-4">

            <!-- 核心能力评分 -->
            <section class="mb-5">
              <h3 class="font-medium text-gray-700 mb-3">📊 核心能力评分</h3>
              <div class="grid grid-cols-2 gap-3 text-center">
                <div class="bg-gray-50 p-3 rounded-xl">
                  <div class="text-xl font-bold text-gray-800">85</div>
                  <div class="text-sm text-gray-500">专业能力</div>
                </div>
                <div class="bg-gray-50 p-3 rounded-xl">
                  <div class="text-xl font-bold text-gray-800">88</div>
                  <div class="text-sm text-gray-500">表达能力</div>
                </div>
                <div class="bg-gray-50 p-3 rounded-xl">
                  <div class="text-xl font-bold text-gray-800">82</div>
                  <div class="text-sm text-gray-500">临场反应</div>
                </div>
                <div class="bg-gray-50 p-3 rounded-xl">
                  <div class="text-xl font-bold text-gray-800">90</div>
                  <div class="text-sm text-gray-500">情绪稳定</div>
                </div>
              </div>
            </section>

            <hr class="my-4">

            <!-- AI 综合评价 -->
            <section>
              <h3 class="font-medium text-gray-700 mb-2">🤖 AI 综合评价</h3>
              <p class="text-gray-600 text-sm leading-relaxed">
                候选人整体表现稳定，专业能力与沟通能力达到岗位要求，
                对项目技术栈理解清晰，但对于系统设计与底层原理的深度略显不足。
                若提供一定培训与岗位支持，具备较强成长潜力。
                推荐进入下一轮技术深度面试。
              </p>
            </section>

          </div>
        </div>
      </div>

    </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// 当前组件不需要逻辑，后续你可加入 API 获取反馈数据等
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

/* 你可在这里写额外样式 */
</style>

<template>
  <div class="interview-page min-h-screen bg-gray-50 p-6 flex flex-col gap-6">
    <!-- 顶部标题 -->
    <header class="text-2xl font-semibold text-gray-800">多模态面试系统</header>

    <!-- 主体区域 -->
    <div class="flex gap-6 flex-1">
      <!-- 左侧音频 + 摄像头 -->
      <div class="flex flex-col gap-6 w-1/2">
        <!-- 麦克风 & 语音波形 -->
        <div class="card p-4 bg-white rounded-2xl shadow-sm flex flex-col items-center">
          <h3 class="font-semibold text-lg mb-2">语音输入</h3>
          <div class="waveform w-full h-24 bg-gray-100 rounded-lg flex items-center justify-center">
            <span class="text-gray-400">[实时语音波形占位]</span>
          </div>
          <TestView />
        </div>

        <!-- 摄像头 + 情绪检测 -->
        <div class="card p-4 bg-white rounded-2xl shadow-sm flex flex-col items-center">
          <h3 class="font-semibold text-lg mb-2">摄像头 & 情绪检测</h3>
          <div
            class="camera-feed w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center"
          >
            <GetCaremaVue style="width: 110vh; height: 70vh" />
          </div>
          <div class="mt-2 w-full flex justify-around">
            <div class="emotion text-center">
              <div class="text-xl font-bold">😀</div>
              <div class="text-gray-500 text-sm">快乐 75%</div>
            </div>
            <div class="emotion text-center">
              <div class="text-xl font-bold">😐</div>
              <div class="text-gray-500 text-sm">中性 20%</div>
            </div>
            <div class="emotion text-center">
              <div class="text-xl font-bold">😟</div>
              <div class="text-gray-500 text-sm">紧张 5%</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧文本模块 -->
      <div class="flex-1 flex flex-col gap-6">
        <!-- 实时对话 / 回答显示 -->
        <div class="card p-4 bg-white rounded-2xl shadow-sm flex-1 overflow-auto">
          <h3 class="font-semibold text-lg mb-2">实时文本反馈</h3>
          <div class="chat-window flex flex-col gap-2">
            <div class="user-text bg-gray-100 p-2 rounded-lg self-start max-w-xs">
              你好，我准备好了。
            </div>
            <div class="ai-text bg-blue-50 p-2 rounded-lg self-end max-w-xs">
              请介绍一下你的项目经验。
            </div>
            <div class="user-text bg-gray-100 p-2 rounded-lg self-start max-w-xs">
              我在某公司参与了...
            </div>
            <div class="ai-text bg-blue-50 p-2 rounded-lg self-end max-w-xs">很好，下一题：...</div>
          </div>
        </div>

        <!-- 面试评价 / 统计 -->
        <div class="card p-4 bg-white rounded-2xl shadow-sm">
          <h3 class="font-semibold text-lg mb-2">面试评价</h3>
          <div class="grid grid-cols-2 gap-4">
            <div class="stat-card p-2 bg-gray-50 rounded-lg text-center">
              <div class="text-2xl font-bold text-gray-800">86</div>
              <div class="text-gray-500 text-sm">综合评分</div>
            </div>
            <div class="stat-card p-2 bg-gray-50 rounded-lg text-center">
              <div class="text-2xl font-bold text-gray-800">90%</div>
              <div class="text-gray-500 text-sm">回答完成度</div>
            </div>
            <div class="stat-card p-2 bg-gray-50 rounded-lg text-center">
              <div class="text-2xl font-bold text-gray-800">75%</div>
              <div class="text-gray-500 text-sm">情绪稳定性</div>
            </div>
            <div class="stat-card p-2 bg-gray-50 rounded-lg text-center">
              <div class="text-2xl font-bold text-gray-800">88</div>
              <div class="text-gray-500 text-sm">流畅度评分</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { TestView } from ".";
import { GetCaremaVue } from "@/components";

// 模板页面，数据和逻辑后续可接真实接口
const audioData = ref(null);
const cameraData = ref(null);
const textData = ref([]);
const emotionData = ref({
  happy: 0.75,
  neutral: 0.2,
  nervous: 0.05,
});
</script>

<style scoped>
.interview-page {
  font-family: "Inter", sans-serif;
}

/* 卡片样式 */
.card {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.06);
  padding: 1rem;
  transition: all 0.2s ease;
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

/* 波形和摄像头占位 */
.waveform,
.camera-feed {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #aaa;
  font-size: 0.875rem;
}

/* 情绪显示 */
.emotion {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 0.875rem;
}

/* 聊天文本 */
.chat-window {
  max-height: 300px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.user-text {
  background-color: #f5f5f5;
}
.ai-text {
  background-color: #ebf5ff;
  align-self: flex-end;
}

/* 数据统计 */
.stat-card {
  transition: all 0.2s ease;
}
.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.08);
}
</style>

<template>
  <div class="page-wrapper">
    <div class="entry-card">
      <div class="header">
        <h1>沉浸式 AI 模拟面试</h1>
        <p>基于简历生成个性化面试问题，体验真实面试流程</p>
      </div>

      <!-- 面试类型 -->
      <div class="section">
        <div class="section-label">面试类型</div>
        <div class="round-list">
          <div
            v-for="round in rounds"
            :key="round.id"
            class="round-item"
            :class="{ active: selectedRound.id === round.id }"
            @click="selectedRound = round"
          >
            <div class="round-icon">{{ round.icon }}</div>
            <div class="round-content">
              <div class="round-name">{{ round.name }}</div>
              <div class="round-desc">{{ round.description }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 说明 -->
      <div class="section notice">
        <div class="notice-title">面试说明</div>
        <ul class="notice-list">
          <li>系统根据简历内容生成针对性面试问题</li>
          <li>每轮模拟约 15-20 分钟，含自我介绍和问答</li>
          <li>面试后可查看详细报告和改进建议</li>
          <li>建议使用耳机麦克风以获得最佳体验</li>
        </ul>
      </div>

      <!-- 上传简历 -->
      <div class="section">
        <div class="section-label">上传简历（可选）</div>
        <div class="upload-box">
          <input class="file-input" type="file" accept=".pdf,.doc,.docx" @change="handleFileChange" />
          <div v-if="selectedFileName" class="file-name">已选择：{{ selectedFileName }}</div>
          <div v-else class="file-hint">点击选择文件 · 支持 PDF / Word</div>
        </div>
      </div>

      <div class="actions">
        <button class="start-btn" @click="startInterview">开始模拟面试</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

interface Round {
  id: string;
  name: string;
  icon: string;
  description: string;
}

const rounds: Round[] = [
  { id: "tech", name: "技术面试", icon: "1", description: "考察专业知识、算法能力、项目经验和系统设计" },
  { id: "hr", name: "HR 面试", icon: "2", description: "考察职业素养、沟通表达、团队协作和求职动机" },
  { id: "manager", name: "管理面试", icon: "3", description: "考察领导力、决策能力、团队管理和业务理解" },
  { id: "pressure", name: "压力面试", icon: "4", description: "考察应变能力、抗压能力、逻辑思维和情绪管理" },
  { id: "behavior", name: "行为面试", icon: "5", description: "通过 STAR 法则考察过往经历和行为模式" }
];

const selectedRound = ref<Round>(rounds[0]!); //TODO
const selectedFileName = ref("");

const handleFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  selectedFileName.value = input.files?.[0]?.name ?? "";
};

const startInterview = () => {
  router.push({
    path: "/ai-interview/deepmock/room",
    query: { round: selectedRound.value.name }
  });
};

// 平滑滚动到顶部
const smoothScrollTo = (target: HTMLElement, duration = 300) => {
  const start = target.scrollTop;
  const change = -start;
  const startTime = performance.now();

  const animateScroll = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutCubic 缓动函数
    const ease = 1 - Math.pow(1 - progress, 3);
    target.scrollTop = start + change * ease;
    if (progress < 1) {
      requestAnimationFrame(animateScroll);
    }
  };

  requestAnimationFrame(animateScroll);
};

onMounted(() => {
  const wrapper = document.querySelector('.page-wrapper') as HTMLElement;
  if (wrapper) {
    smoothScrollTo(wrapper, 200);
  }
});
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100vh;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  box-sizing: border-box;
  overflow-y: auto;
}

.entry-card {
  width: 100%;
  max-width: 600px;
  max-height: calc(100vh - 40px);
  background: #fff;
  border-radius: 8px;
  padding: 28px;
  border: 1px solid #e0e0e0;
  overflow-y: auto;
}

.header {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eee;
}

.header h1 {
  font-size: 20px;
  font-weight: 600;
  color: #111;
  margin: 0 0 8px;
}

.header p {
  font-size: 14px;
  color: #666;
  margin: 0;
}

.section {
  margin-bottom: 20px;
}

.section-label {
  font-size: 12px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.round-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.round-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.round-item:hover {
  border-color: #bbb;
}

.round-item.active {
  border-color: #111;
  background: #fafafa;
}

.round-icon {
  width: 28px;
  height: 28px;
  background: #f0f0f0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: #666;
  flex-shrink: 0;
}

.round-item.active .round-icon {
  background: #111;
  color: #fff;
}

.round-name {
  font-size: 14px;
  font-weight: 600;
  color: #111;
  margin-bottom: 2px;
}

.round-desc {
  font-size: 12px;
  color: #888;
}

.notice {
  background: #f9f9f9;
  padding: 14px 16px;
  border-radius: 6px;
  border: 1px solid #eee;
}

.notice-title {
  font-size: 13px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.notice-list {
  margin: 0;
  padding-left: 18px;
}

.notice-list li {
  font-size: 13px;
  color: #666;
  line-height: 1.7;
  margin-bottom: 3px;
}

.notice-list li:last-child {
  margin-bottom: 0;
}

.upload-box {
  position: relative;
  padding: 12px 14px;
  border: 1px dashed #ccc;
  border-radius: 6px;
  background: #fafafa;
  cursor: pointer;
}

.upload-box:hover {
  border-color: #999;
}

.file-input {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.file-name {
  font-size: 13px;
  color: #333;
}

.file-hint {
  font-size: 13px;
  color: #999;
}

.actions {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}

.start-btn {
  width: 100%;
  padding: 12px 24px;
  border-radius: 6px;
  border: none;
  background: #111;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.15s ease;
}

.start-btn:hover {
  background: #333;
  transform: translateY(-1px);
}

.start-btn:active {
  transform: translateY(0);
}
</style>

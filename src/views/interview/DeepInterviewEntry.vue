<template>
  <div class="page-wrapper">
    <div class="entry-container">
      <div class="entry-card">
        <div class="header">
          <h1>沉浸面试准备</h1>
          <p>上传简历并选择面试轮次后开始</p>
        </div>
        <div class="form-section">
          <label class="section-title">上传简历</label>
          <div class="upload-box">
            <input class="file-input" type="file" accept=".pdf,.doc,.docx" @change="handleFileChange" />
            <div v-if="selectedFileName" class="file-info">已选择：{{ selectedFileName }}</div>
            <div v-else class="file-hint">支持 PDF / Word</div>
          </div>
        </div>
        <div class="form-section">
          <label class="section-title">面试类型</label>
          <div class="round-options">
            <button
              v-for="round in rounds"
              :key="round"
              class="round-btn"
              :class="{ active: selectedRound === round }"
              @click="selectedRound = round"
            >
              {{ round }}
            </button>
          </div>
        </div>
        <div class="actions">
          <button class="start-btn" @click="startInterview">开始面试</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const rounds = ["一面", "二面", "三面"];
const selectedRound = ref("一面");
const selectedFileName = ref("");

const handleFileChange = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  selectedFileName.value = file?.name ?? "";
};

const startInterview = () => {
  router.push({ path: "/ai-interview/deepmock/room", query: { round: selectedRound.value } });
};
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  background: #f4f4f5;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  box-sizing: border-box;
}

.entry-container {
  width: 100%;
  max-width: 720px;
}

.entry-card {
  background: #ffffff;
  border: 1px solid #d4d4d8;
  border-radius: 10px;
  padding: 32px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.header h1 {
  font-size: 24px;
  font-weight: 600;
  color: #18181b;
  margin: 0 0 8px;
}

.header p {
  margin: 0;
  color: #71717a;
  font-size: 14px;
}

.form-section {
  margin-top: 24px;
}

.section-title {
  display: block;
  font-size: 14px;
  font-weight: 600;
  color: #27272a;
  margin-bottom: 12px;
}

.upload-box {
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  padding: 16px;
  background: #fafafa;
}

.file-input {
  width: 100%;
}

.file-info {
  margin-top: 10px;
  font-size: 13px;
  color: #0f172a;
}

.file-hint {
  margin-top: 10px;
  font-size: 13px;
  color: #94a3b8;
}

.round-options {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.round-btn {
  padding: 10px 16px;
  border-radius: 8px;
  border: 1px solid #d4d4d8;
  background: #ffffff;
  color: #18181b;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s ease;
}

.round-btn:hover {
  border-color: #a1a1aa;
}

.round-btn.active {
  background: #111827;
  color: #ffffff;
  border-color: #111827;
}

.actions {
  margin-top: 32px;
  display: flex;
  justify-content: flex-end;
}

.start-btn {
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  background: #111827;
  color: #ffffff;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.start-btn:hover {
  background: #1f2937;
}
</style>

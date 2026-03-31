<!-- 绿色简历模板 -->
<template>
  <div class="resume-green">
    <header class="resume-header">
      <div class="header-accent"></div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="name-section">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
      </div>
      <div class="contact-row">
        <span
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-item"
        >
          <span class="contact-alt">{{ contact.alt }}</span>
          <span class="contact-text">{{ contact.text }}</span>
        </span>
      </div>
    </header>

    <main class="resume-body">
      <section
        v-for="(section, secIdx) in info.sections"
        :key="secIdx"
        class="section"
      >
        <h2 class="section-title">{{ section.title }}</h2>

        <div class="section-items">
          <div
            v-for="(item, itemIdx) in section.items"
            :key="itemIdx"
            class="item"
          >
            <div v-if="item.headers && item.headers.length > 0" class="item-header-row">
              <span
                v-for="(header, hIdx) in item.headers"
                :key="hIdx"
                class="item-header"
              >{{ header }}</span>
            </div>

            <div class="item-contents">
              <div
                v-for="(group, gIdx) in item.contents"
                :key="gIdx"
                class="content-group"
              >
                <div
                  v-for="(row, rIdx) in group"
                  :key="rIdx"
                  class="content-row"
                >
                  <span
                    v-for="(cell, cIdx) in row"
                    :key="cIdx"
                    class="content-cell"
                  >{{ cell }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
import type { ResumeInfo } from '../ResumeGenerater/types'

defineProps<{
  info: ResumeInfo
}>()
</script>

<style scoped>
.resume-green {
  width: 210mm;
  min-height: 297mm;
  background: #f8fdf8;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  background: #fff;
}

.header-accent {
  height: 6px;
  background: linear-gradient(90deg, #2e7d32 0%, #4caf50 50%, #81c784 100%);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px 20mm;
}

.avatar {
  width: 66px;
  height: 66px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #4caf50;
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.name-section {
  flex: 1;
}

.name {
  font-size: 26px;
  font-weight: 700;
  color: #1b5e20;
  margin: 0 0 8px 0;
  letter-spacing: 3px;
}

.note {
  font-size: 12px;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

.contact-row {
  display: flex;
  gap: 20px;
  padding: 14px 20mm;
  background: #2e7d32;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  gap: 8px;
  font-size: 11px;
  color: #fff;
}

.contact-alt {
  opacity: 0.8;
}

.contact-text {
  font-weight: 500;
}

.resume-body {
  padding: 24px 20mm;
}

.section {
  margin-bottom: 22px;
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(90deg, #2e7d32 0%, #4caf50 100%);
  margin: 0 0 16px 0;
  padding: 10px 16px;
  border-radius: 4px;
  letter-spacing: 1px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item {
  padding: 14px;
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
  border-top: 2px solid #81c784;
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #2e7d32;
}

.item-contents {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.content-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.content-row {
  display: flex;
  gap: 10px;
}

.content-cell {
  font-size: 10px;
  color: #555;
  line-height: 1.5;
}

@media print {
  .resume-green {
    width: 100%;
    min-height: auto;
  }
  .header-accent {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .contact-row {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .section-title {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

<!-- 清新简历模板 -->
<template>
  <div class="resume-clean">
    <header class="resume-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="name-section">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
      </div>
      <div class="contact-strip">
        <span
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-item"
        >
          <span class="contact-icon">●</span>
          <span class="contact-text">{{ contact.alt }}: {{ contact.text }}</span>
        </span>
      </div>
    </header>

    <main class="resume-body">
      <section
        v-for="(section, secIdx) in info.sections"
        :key="secIdx"
        class="section"
      >
        <div class="section-header">
          <h2 class="section-title">{{ section.title }}</h2>
          <div class="section-decoration"></div>
        </div>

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
.resume-clean {
  width: 210mm;
  min-height: 297mm;
  background: #fff;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  position: relative;
  background: linear-gradient(180deg, #e8f5e9 0%, #fff 100%);
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 60%;
  background: linear-gradient(180deg, #81c784 0%, #a5d6a7 100%);
  clip-path: polygon(0 0, 100% 0, 100% 70%, 0 100%);
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 28px 20mm;
}

.avatar {
  width: 66px;
  height: 66px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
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
  color: #2e7d32;
  margin: 0 0 8px 0;
  letter-spacing: 2px;
}

.note {
  font-size: 12px;
  color: #555;
  margin: 0;
  line-height: 1.5;
}

.contact-strip {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 20px;
  padding: 14px 20mm;
  background: #fff;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
}

.contact-icon {
  color: #81c784;
  font-size: 8px;
}

.contact-text {
  color: #555;
}

.resume-body {
  padding: 24px 20mm;
}

.section {
  margin-bottom: 22px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: #2e7d32;
  margin: 0;
  letter-spacing: 1px;
  white-space: nowrap;
}

.section-decoration {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, #81c784 0%, transparent 100%);
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item {
  padding: 12px;
  background: #f9fbf9;
  border-left: 3px solid #81c784;
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 8px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #333;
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
  .resume-clean {
    width: 100%;
    min-height: auto;
  }
  .header-bg {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

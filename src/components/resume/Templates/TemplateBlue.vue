<!-- 蓝色简历模板 -->
<template>
  <div class="resume-blue">
    <header class="resume-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <div class="name-section">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
      </div>
      <div class="contact-grid">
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
        <div class="section-header">
          <div class="section-icon"></div>
          <h2 class="section-title">{{ section.title }}</h2>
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
.resume-blue {
  width: 210mm;
  min-height: 297mm;
  background: #f0f7ff;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  position: relative;
  background: #fff;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 100px;
  background: linear-gradient(135deg, #1976d2 0%, #42a5f5 100%);
  clip-path: polygon(0 0, 100% 0, 100% 60%, 0 100%);
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 20mm;
}

.name-section {
  flex: 1;
}

.name {
  font-size: 28px;
  font-weight: 700;
  color: #0d47a1;
  margin: 0 0 8px 0;
  letter-spacing: 3px;
}

.note {
  font-size: 12px;
  color: #555;
  margin: 0;
  line-height: 1.5;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contact-grid {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 20px;
  padding: 14px 20mm;
  background: #1976d2;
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

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.section-icon {
  width: 20px;
  height: 20px;
  background: #1976d2;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.section-icon::after {
  content: '';
  width: 8px;
  height: 8px;
  background: #fff;
  border-radius: 2px;
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: #0d47a1;
  margin: 0;
  letter-spacing: 1px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item {
  background: #fff;
  padding: 14px;
  border-radius: 6px;
  border-left: 4px solid #1976d2;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #0d47a1;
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
  .resume-blue {
    width: 100%;
    min-height: auto;
  }
  .header-bg {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .contact-grid {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

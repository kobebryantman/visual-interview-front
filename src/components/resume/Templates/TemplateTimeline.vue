<!-- 时间线简历模板 -->
<template>
  <div class="resume-timeline">
    <header class="resume-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="header-text">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
      </div>
      <div class="contact-bar">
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

        <div class="timeline">
          <div
            v-for="(item, itemIdx) in section.items"
            :key="itemIdx"
            class="timeline-item"
          >
            <div class="timeline-dot"></div>
            <div class="timeline-content">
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
.resume-timeline {
  width: 210mm;
  min-height: 297mm;
  background: #f5f5f5;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  position: relative;
  background: #fff;
  padding: 0;
}

.header-bg {
  height: 8px;
  background: linear-gradient(90deg, #e74c3c 0%, #f39c12 50%, #27ae60 100%);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px 20mm;
  background: #fff;
}

.avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #e74c3c;
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.header-text {
  flex: 1;
}

.name {
  font-size: 24px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 6px 0;
  letter-spacing: 2px;
}

.note {
  font-size: 12px;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

.contact-bar {
  display: flex;
  gap: 20px;
  padding: 12px 20mm;
  background: #2c3e50;
  flex-wrap: wrap;
}

.contact-item {
  font-size: 10px;
  color: #fff;
}

.contact-alt {
  opacity: 0.7;
  margin-right: 4px;
}

.contact-text {
  font-weight: 500;
}

.resume-body {
  padding: 24px 20mm;
  background: #f5f5f5;
}

.section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 15px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 18px 0;
  padding-left: 16px;
  border-left: 4px solid #e74c3c;
  letter-spacing: 1px;
}

.timeline {
  position: relative;
  padding-left: 20px;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 4px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #ddd;
}

.timeline-item {
  position: relative;
  padding-bottom: 16px;
}

.timeline-dot {
  position: absolute;
  left: -20px;
  top: 4px;
  width: 10px;
  height: 10px;
  background: #e74c3c;
  border-radius: 50%;
  border: 2px solid #fff;
  box-shadow: 0 0 0 2px #e74c3c;
}

.timeline-content {
  background: #fff;
  padding: 12px 14px;
  border-radius: 4px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.item-header-row {
  display: flex;
  gap: 16px;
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
  .resume-timeline {
    width: 100%;
    min-height: auto;
    background: #fff;
  }
  .header-bg {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .contact-bar {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

<!-- 圆形元素简历模板 -->
<template>
  <div class="resume-circle">
    <header class="resume-header">
      <div class="circle-bg"></div>
      <div class="header-content">
        <div class="avatar-ring">
          <div class="avatar" v-if="info.identity.photoUrl">
            <img :src="info.identity.photoUrl" alt="photo" />
          </div>
        </div>
        <div class="name-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
      </div>
      <div class="contact-dots">
        <span
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-dot"
        >
          <span class="dot"></span>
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
          <div class="circle-marker"></div>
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
.resume-circle {
  width: 210mm;
  min-height: 297mm;
  background: #f8f9fa;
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
  overflow: hidden;
}

.circle-bg {
  position: absolute;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, #e3f2fd 0%, transparent 70%);
  top: -100px;
  right: -100px;
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 28px 20mm;
}

.avatar-ring {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);
  padding: 4px;
  flex-shrink: 0;
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  background: #fff;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.name-block {
  flex: 1;
}

.name {
  font-size: 26px;
  font-weight: 700;
  color: #1565c0;
  margin: 0 0 8px 0;
  letter-spacing: 2px;
}

.note {
  font-size: 12px;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

.contact-dots {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 16px;
  padding: 14px 20mm;
  background: #1565c0;
  flex-wrap: wrap;
}

.contact-dot {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 10px;
  color: #fff;
}

.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #fff;
}

.contact-text {
  opacity: 0.9;
}

.resume-body {
  padding: 24px 20mm;
  background: #f8f9fa;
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

.circle-marker {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #1565c0;
  border: 2px solid #fff;
  box-shadow: 0 0 0 2px #1565c0;
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: #1565c0;
  margin: 0;
  letter-spacing: 1px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-left: 24px;
}

.item {
  background: #fff;
  padding: 14px;
  border-radius: 50%;
  width: fit-content;
  max-width: 100%;
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 8px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #1565c0;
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
  .resume-circle {
    width: 100%;
    min-height: auto;
    background: #fff;
  }
  .avatar-ring {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .contact-dots {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

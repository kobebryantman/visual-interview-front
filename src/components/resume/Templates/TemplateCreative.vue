<!-- 创意简历模板 -->
<template>
  <div class="resume-creative">
    <header class="resume-header">
      <div class="header-shape shape1"></div>
      <div class="header-shape shape2"></div>
      <div class="header-shape shape3"></div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="name-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
      </div>
      <div class="contact-float">
        <div
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-bubble"
        >
          <span class="contact-alt">{{ contact.alt }}</span>
          <span class="contact-text">{{ contact.text }}</span>
        </div>
      </div>
    </header>

    <main class="resume-body">
      <section
        v-for="(section, secIdx) in info.sections"
        :key="secIdx"
        class="section"
      >
        <div class="section-wave">
          <svg viewBox="0 0 100 10" preserveAspectRatio="none">
            <path d="M0 5 Q 25 0, 50 5 T 100 5 V 10 H 0 Z" :fill="getSectionColor(secIdx)"/>
          </svg>
        </div>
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

const getSectionColor = (index: number) => {
  const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181']
  return colors[index % colors.length]
}
</script>

<style scoped>
.resume-creative {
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 28px 20mm 60px;
  overflow: hidden;
}

.header-shape {
  position: absolute;
  border-radius: 50%;
  opacity: 0.1;
}

.shape1 {
  width: 200px;
  height: 200px;
  background: #fff;
  top: -100px;
  right: -50px;
}

.shape2 {
  width: 150px;
  height: 150px;
  background: #fff;
  bottom: -75px;
  left: 10%;
}

.shape3 {
  width: 80px;
  height: 80px;
  background: #fff;
  top: 20px;
  left: 20%;
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 20px;
}

.avatar {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid rgba(255,255,255,0.3);
  flex-shrink: 0;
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
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px 0;
  letter-spacing: 2px;
}

.note {
  font-size: 12px;
  color: rgba(255,255,255,0.85);
  margin: 0;
  line-height: 1.5;
}

.contact-float {
  position: absolute;
  bottom: -30px;
  left: 20mm;
  right: 20mm;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  z-index: 2;
}

.contact-bubble {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  font-size: 10px;
}

.contact-alt {
  color: #667eea;
  font-weight: 600;
}

.contact-text {
  color: #333;
}

.resume-body {
  padding: 50px 20mm 24px;
}

.section {
  margin-bottom: 22px;
}

.section-wave {
  height: 10px;
  margin-bottom: 14px;
}

.section-wave svg {
  width: 100%;
  height: 100%;
}

.section-title {
  font-size: 15px;
  font-weight: 700;
  color: #333;
  margin: 0 0 14px 0;
  letter-spacing: 1px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 8px;
}

.item-header-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #667eea;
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
  .resume-creative {
    width: 100%;
    min-height: auto;
  }
  .contact-float {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .section-wave svg {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

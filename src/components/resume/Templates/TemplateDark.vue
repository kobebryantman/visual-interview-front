<!-- 深色简历模板 -->
<template>
  <div class="resume-dark">
    <header class="resume-header">
      <div class="header-accent"></div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="info-block">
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
        <div class="section-header">
          <h2 class="section-title">{{ section.title }}</h2>
          <div class="section-line"></div>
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
.resume-dark {
  width: 210mm;
  min-height: 297mm;
  background: #1a1a2e;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #e0e0e0;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  background: #16213e;
  padding: 28px 20mm 0;
  position: relative;
}

.header-accent {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #e94560 0%, #ff6b6b 50%, #feca57 100%);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #e94560;
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.info-block {
  flex: 1;
}

.name {
  font-size: 26px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px 0;
  letter-spacing: 2px;
}

.note {
  font-size: 12px;
  color: #a0a0a0;
  margin: 0;
  line-height: 1.5;
}

.contact-row {
  display: flex;
  gap: 24px;
  padding: 14px 0;
  border-top: 1px solid #2d3a5c;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  gap: 8px;
  font-size: 11px;
}

.contact-alt {
  color: #e94560;
  font-weight: 500;
}

.contact-text {
  color: #e0e0e0;
}

.resume-body {
  padding: 24px 20mm;
}

.section {
  margin-bottom: 24px;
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
  color: #fff;
  margin: 0;
  letter-spacing: 2px;
  text-transform: uppercase;
  white-space: nowrap;
}

.section-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, #e94560 0%, transparent 100%);
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-left: 16px;
}

.item {
  border-left: 2px solid #e94560;
  padding-left: 14px;
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 8px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #ff6b6b;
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
  gap: 12px;
}

.content-cell {
  font-size: 10px;
  color: #b0b0b0;
  line-height: 1.6;
}

@media print {
  .resume-dark {
    width: 100%;
    min-height: auto;
    background: #fff;
    color: #333;
  }
  .resume-header {
    background: #f5f5f5;
  }
  .header-accent {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .name {
    color: #333;
  }
  .section-title {
    color: #333;
  }
}
</style>

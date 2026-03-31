<!-- 线条简历模板 -->
<template>
  <div class="resume-line">
    <header class="resume-header">
      <div class="top-line"></div>
      <div class="header-content">
        <div class="name-section">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <div class="name-underline"></div>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
      </div>
      <div class="bottom-line"></div>
      <div class="contact-row">
        <span
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-item"
        >
          <span class="contact-label">{{ contact.alt }}</span>
          <span class="contact-divider">|</span>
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
        <h2 class="section-title">
          <span class="title-text">{{ section.title }}</span>
          <div class="title-line"></div>
        </h2>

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
.resume-line {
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
  padding: 0 20mm;
}

.top-line {
  height: 3px;
  background: #333;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding: 24px 0 20px;
}

.name-section {
  flex: 1;
}

.name {
  font-size: 32px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
  letter-spacing: 4px;
}

.name-underline {
  width: 80px;
  height: 3px;
  background: #333;
  margin: 10px 0;
}

.note {
  font-size: 12px;
  color: #666;
  margin: 0;
  line-height: 1.5;
  max-width: 380px;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  overflow: hidden;
  border: 2px solid #333;
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.bottom-line {
  height: 1px;
  background: #ccc;
}

.contact-row {
  display: flex;
  gap: 24px;
  padding: 12px 0;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
}

.contact-label {
  color: #999;
  text-transform: uppercase;
  letter-spacing: 1px;
  font-size: 10px;
}

.contact-divider {
  color: #ccc;
}

.contact-text {
  color: #333;
  font-weight: 500;
}

.resume-body {
  padding: 24px 20mm;
}

.section {
  margin-bottom: 24px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.title-text {
  font-size: 14px;
  font-weight: 700;
  color: #1a1a1a;
  letter-spacing: 2px;
  text-transform: uppercase;
  white-space: nowrap;
}

.title-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, #333 0%, #ddd 100%);
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.item {
  padding-left: 14px;
  border-left: 2px solid #333;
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
  line-height: 1.6;
}

@media print {
  .resume-line {
    width: 100%;
    min-height: auto;
  }
}
</style>

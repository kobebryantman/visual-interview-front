<!-- 现代简历模板 -->
<template>
  <div class="resume-modern">
    <!-- 头部信息 -->
    <header class="resume-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="name-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
        <div class="contact-list">
          <div
            v-for="(contact, idx) in info.identity.contents"
            :key="idx"
            class="contact-item"
          >
            <span class="contact-alt">{{ contact.alt }}:</span>
            <span class="contact-text">{{ contact.text }}</span>
          </div>
        </div>
      </div>
    </header>

    <!-- 章节列表 -->
    <main class="resume-body">
      <section
        v-for="(section, secIdx) in info.sections"
        :key="secIdx"
        class="section"
      >
        <div class="section-header">
          <div class="section-line"></div>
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
                :class="{ 'main': hIdx === 0 }"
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
.resume-modern {
  width: 210mm;
  min-height: 297mm;
  background: #fafafa;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  position: relative;
  background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
  padding: 24px 20mm;
  color: #fff;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
  z-index: 0;
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 20px;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid rgba(255,255,255,0.3);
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
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 6px 0;
  letter-spacing: 1px;
}

.note {
  font-size: 12px;
  margin: 0;
  opacity: 0.9;
  line-height: 1.5;
}

.contact-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: right;
}

.contact-item {
  font-size: 11px;
}

.contact-alt {
  opacity: 0.8;
  margin-right: 4px;
}

.contact-text {
  font-weight: 500;
}

/* 主体 */
.resume-body {
  padding: 24px 20mm;
  background: #fff;
}

.section {
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.section-line {
  width: 4px;
  height: 20px;
  background: linear-gradient(180deg, #3498db 0%, #2c3e50 100%);
  border-radius: 2px;
}

.section-title {
  font-size: 15px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0;
  letter-spacing: 1px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-left: 16px;
}

.item {
  border-left: 2px solid #e8e8e8;
  padding-left: 14px;
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 6px;
}

.item-header {
  font-size: 12px;
  color: #666;
}

.item-header.main {
  font-size: 13px;
  font-weight: 600;
  color: #2c3e50;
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
  font-size: 11px;
  color: #555;
  line-height: 1.6;
}

@media print {
  .resume-modern {
    width: 100%;
    min-height: auto;
    background: #fff;
  }
  .resume-header {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

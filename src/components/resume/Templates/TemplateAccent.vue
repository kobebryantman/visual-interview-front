<!-- 强调色块简历模板 -->
<template>
  <div class="resume-accent">
    <header class="resume-header">
      <div class="accent-block"></div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="info-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
      </div>
      <div class="contact-block">
        <div
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-item"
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
.resume-accent {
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
  background: #fff;
}

.accent-block {
  height: 8px;
  background: linear-gradient(90deg, #ff5722 0%, #ff9800 50%, #ffc107 100%);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px 20mm 20px;
}

.avatar {
  width: 70px;
  height: 70px;
  border-radius: 8px;
  overflow: hidden;
  border: 3px solid #ff5722;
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
  color: #1a1a1a;
  margin: 0 0 8px 0;
  letter-spacing: 2px;
}

.note {
  font-size: 12px;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

.contact-block {
  display: flex;
  gap: 20px;
  padding: 14px 20mm;
  background: #ff5722;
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
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  background: #ff5722;
  margin: 0 0 16px 0;
  padding: 10px 16px;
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
  box-shadow: 0 2px 4px rgba(0,0,0,0.08);
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #ff5722;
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
  .resume-accent {
    width: 100%;
    min-height: auto;
  }
  .accent-block {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .contact-block {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .section-title {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

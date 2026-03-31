<!-- Executive简历模板 -->
<template>
  <div class="resume-executive">
    <header class="resume-header">
      <div class="header-top"></div>
      <div class="header-content">
        <div class="name-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
      </div>
    </header>

    <div class="contact-bar">
      <div
        v-for="(contact, idx) in info.identity.contents"
        :key="idx"
        class="contact-item"
      >
        <span class="contact-label">{{ contact.alt }}</span>
        <span class="contact-text">{{ contact.text }}</span>
      </div>
    </div>

    <main class="resume-body">
      <section
        v-for="(section, secIdx) in info.sections"
        :key="secIdx"
        class="section"
      >
        <div class="section-frame">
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
.resume-executive {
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
  background: #1a2e40;
  color: #fff;
}

.header-top {
  height: 6px;
  background: linear-gradient(90deg, #c9a227 0%, #e8d48b 50%, #c9a227 100%);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28px 20mm;
}

.name-block {
  flex: 1;
}

.name {
  font-size: 30px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px 0;
  letter-spacing: 4px;
  text-transform: uppercase;
}

.note {
  font-size: 12px;
  color: #a0b0c0;
  margin: 0;
  line-height: 1.5;
  font-style: italic;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 4px;
  overflow: hidden;
  border: 2px solid #c9a227;
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contact-bar {
  display: flex;
  gap: 24px;
  padding: 14px 20mm;
  background: #f5f0e6;
  border-bottom: 1px solid #e0d8c8;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  gap: 8px;
  font-size: 11px;
}

.contact-label {
  color: #8b7355;
  font-weight: 600;
}

.contact-text {
  color: #333;
}

.resume-body {
  padding: 24px 20mm;
}

.section {
  margin-bottom: 22px;
}

.section-frame {
  margin-bottom: 14px;
  padding-bottom: 8px;
  border-bottom: 1px solid #ddd;
}

.section-title {
  font-size: 13px;
  font-weight: 700;
  color: #1a2e40;
  margin: 0;
  letter-spacing: 3px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-title::before {
  content: '';
  width: 12px;
  height: 12px;
  background: #c9a227;
  transform: rotate(45deg);
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-left: 22px;
}

.item {
  position: relative;
}

.item::before {
  content: '';
  position: absolute;
  left: -14px;
  top: 6px;
  width: 6px;
  height: 6px;
  background: #c9a227;
  transform: rotate(45deg);
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 8px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #1a2e40;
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
  .resume-executive {
    width: 100%;
    min-height: auto;
  }
  .header-top {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .contact-bar {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

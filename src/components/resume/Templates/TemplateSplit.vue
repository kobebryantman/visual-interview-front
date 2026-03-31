<!-- 分栏简历模板 -->
<template>
  <div class="resume-split">
    <header class="resume-header">
      <div class="header-left">
        <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
        <p class="note">{{ info.identity.note || '个人简介' }}</p>
      </div>
      <div class="header-right">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
      </div>
    </header>

    <div class="contact-section">
      <div
        v-for="(contact, idx) in info.identity.contents"
        :key="idx"
        class="contact-item"
      >
        <span class="contact-alt">{{ contact.alt }}</span>
        <span class="contact-text">{{ contact.text }}</span>
      </div>
    </div>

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
.resume-split {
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
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28px 18mm;
  background: linear-gradient(90deg, #1a1a1a 0%, #2d2d2d 100%);
}

.header-left {
  flex: 1;
}

.name {
  font-size: 30px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px 0;
  letter-spacing: 4px;
}

.note {
  font-size: 12px;
  color: #aaa;
  margin: 0;
  line-height: 1.5;
}

.header-right {
  flex-shrink: 0;
}

.avatar {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #fff;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contact-section {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: #ddd;
}

.contact-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 14px 12px;
  background: #f5f5f5;
}

.contact-alt {
  font-size: 9px;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.contact-text {
  font-size: 11px;
  color: #333;
  font-weight: 500;
}

.resume-body {
  padding: 24px 18mm;
  columns: 2;
  column-gap: 20mm;
}

.section {
  break-inside: avoid;
  margin-bottom: 20px;
}

.section-title {
  font-size: 13px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 12px 0;
  padding-bottom: 8px;
  border-bottom: 2px solid #1a1a1a;
  letter-spacing: 1px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item {
  padding-left: 10px;
  border-left: 2px solid #ccc;
}

.item-header-row {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 6px;
}

.item-header {
  font-size: 11px;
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
  gap: 8px;
}

.content-cell {
  font-size: 10px;
  color: #555;
  line-height: 1.5;
}

@media print {
  .resume-split {
    width: 100%;
    min-height: auto;
  }
  .resume-header {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

<!-- 时尚简历模板 -->
<template>
  <div class="resume-stylish">
    <header class="resume-header">
      <div class="stripe stripe1"></div>
      <div class="stripe stripe2"></div>
      <div class="stripe stripe3"></div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="name-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
      </div>
      <div class="contact-cards">
        <div
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-card"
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
.resume-stylish {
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
  background: #fff;
  overflow: hidden;
}

.stripe {
  position: absolute;
  height: 4px;
  width: 100%;
}

.stripe1 {
  background: #ff006e;
  top: 0;
}

.stripe2 {
  background: #8338ec;
  top: 4px;
}

.stripe3 {
  background: #3a86ff;
  top: 8px;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 28px 20mm 16px;
}

.avatar {
  width: 68px;
  height: 68px;
  border-radius: 12px;
  overflow: hidden;
  border: 3px solid #8338ec;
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
  font-weight: 800;
  color: #1a1a1a;
  margin: 0 0 8px 0;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.note {
  font-size: 12px;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

.contact-cards {
  display: flex;
  gap: 10px;
  padding: 0 20mm 16px;
  flex-wrap: wrap;
}

.contact-card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 14px;
  background: #f5f5f5;
  border-radius: 6px;
  border-left: 3px solid #ff006e;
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
  padding: 20px 20mm;
}

.section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: #8338ec;
  margin: 0 0 14px 0;
  padding-bottom: 8px;
  border-bottom: 2px solid #8338ec;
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
  background: linear-gradient(135deg, #fff 0%, #faf5ff 100%);
  border-radius: 8px;
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 6px;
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
  .resume-stylish {
    width: 100%;
    min-height: auto;
  }
  .stripe {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

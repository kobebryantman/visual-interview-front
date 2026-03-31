<!-- 粗体简历模板 -->
<template>
  <div class="resume-bold">
    <header class="resume-header">
      <div class="header-top-bar"></div>
      <div class="header-main">
        <div class="name-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
      </div>
      <div class="contact-grid">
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
        <h2 class="section-title">
          <span class="section-num">{{ String(secIdx + 1).padStart(2, '0') }}</span>
          {{ section.title }}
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
.resume-bold {
  width: 210mm;
  min-height: 297mm;
  background: #fff;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #111;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  background: #111;
  color: #fff;
  padding: 0;
}

.header-top-bar {
  height: 6px;
  background: linear-gradient(90deg, #ff4d4d 0%, #ffceles 50%, #ffd700 100%);
}

.header-main {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28px 20mm;
}

.name-block {
  flex: 1;
}

.name {
  font-size: 36px;
  font-weight: 900;
  color: #fff;
  margin: 0 0 10px 0;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.note {
  font-size: 13px;
  color: #999;
  margin: 0;
  line-height: 1.5;
  max-width: 380px;
}

.avatar {
  width: 72px;
  height: 72px;
  border-radius: 8px;
  overflow: hidden;
  border: 3px solid #ff4d4d;
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: #333;
  border-top: 1px solid #333;
}

.contact-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 16px;
  background: #111;
}

.contact-alt {
  font-size: 9px;
  color: #ff4d4d;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 700;
}

.contact-text {
  font-size: 11px;
  color: #fff;
  font-weight: 500;
}

.resume-body {
  padding: 28px 20mm;
}

.section {
  margin-bottom: 26px;
}

.section-title {
  font-size: 18px;
  font-weight: 900;
  color: #111;
  margin: 0 0 16px 0;
  letter-spacing: 2px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.section-num {
  font-size: 24px;
  color: #ff4d4d;
  font-weight: 900;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.item {
  padding: 14px;
  background: #f8f8f8;
  border-left: 4px solid #ff4d4d;
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}

.item-header {
  font-size: 13px;
  font-weight: 700;
  color: #444;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.item-header.main {
  font-size: 14px;
  color: #111;
}

.item-contents {
  display: flex;
  flex-direction: column;
  gap: 6px;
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
  .resume-bold {
    width: 100%;
    min-height: auto;
  }
  .header-top-bar {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .contact-grid {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

<!-- 青色简历模板 -->
<template>
  <div class="resume-teal">
    <header class="resume-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <div class="name-section">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
      </div>
      <div class="contact-row">
        <span
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-item"
        >
          <span class="contact-icon">▸</span>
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
.resume-teal {
  width: 210mm;
  min-height: 297mm;
  background: #f5fffe;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  position: relative;
  background: #fff;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 130px;
  background: linear-gradient(135deg, #00897b 0%, #26a69a 100%);
  clip-path: polygon(0 0, 100% 0, 100% 65%, 0 100%);
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding: 24px 20mm;
}

.name-section {
  flex: 1;
}

.name {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px 0;
  letter-spacing: 3px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.note {
  font-size: 12px;
  color: rgba(255,255,255,0.9);
  margin: 0;
  line-height: 1.5;
}

.avatar {
  width: 66px;
  height: 66px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contact-row {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 20px;
  padding: 14px 20mm;
  background: #fff;
  border-bottom: 2px solid #00897b;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  gap: 6px;
  font-size: 11px;
}

.contact-icon {
  color: #00897b;
  font-size: 10px;
}

.contact-alt {
  color: #00897b;
  font-weight: 600;
}

.contact-text {
  color: #555;
}

.resume-body {
  padding: 24px 20mm;
}

.section {
  margin-bottom: 22px;
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: #00695c;
  margin: 0 0 16px 0;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding-bottom: 8px;
  border-bottom: 1px solid #b2dfdb;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item {
  padding: 12px;
  background: #fff;
  border-radius: 4px;
  border-top: 2px solid #26a69a;
  box-shadow: 0 1px 3px rgba(0,0,0,0.04);
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 8px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #00897b;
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
  .resume-teal {
    width: 100%;
    min-height: auto;
  }
  .header-bg {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

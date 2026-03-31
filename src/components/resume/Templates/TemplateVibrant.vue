<!-- 活力简历模板 -->
<template>
  <div class="resume-vibrant">
    <header class="resume-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="info-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
      </div>
      <div class="contact-strip">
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
        :style="{ '--section-color': getSectionColor(secIdx) }"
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

const getSectionColor = (index: number) => {
  const colors = ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0', '#9966ff', '#ff9f40']
  return colors[index % colors.length]
}
</script>

<style scoped>
.resume-vibrant {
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
  background: #fff;
}

.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 110px;
  background: linear-gradient(135deg, #ff6384 0%, #ff9f40 50%, #ffce56 100%);
  z-index: 0;
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  gap: 18px;
  padding: 24px 20mm;
}

.avatar {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.15);
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.info-block {
  padding-bottom: 6px;
}

.name {
  font-size: 26px;
  font-weight: 800;
  color: #fff;
  margin: 0 0 6px 0;
  letter-spacing: 2px;
  text-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.note {
  font-size: 12px;
  color: rgba(255,255,255,0.95);
  margin: 0;
  line-height: 1.5;
}

.contact-strip {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 20px;
  padding: 14px 20mm;
  background: #fff;
  border-bottom: 3px solid #ff6384;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  gap: 8px;
  font-size: 11px;
}

.contact-alt {
  color: #ff6384;
  font-weight: 700;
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
  color: var(--section-color);
  margin: 0 0 14px 0;
  letter-spacing: 1px;
  padding-bottom: 8px;
  border-bottom: 2px solid var(--section-color);
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item {
  padding: 14px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.06);
  border-left: 4px solid var(--section-color);
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: var(--section-color);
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
  .resume-vibrant {
    width: 100%;
    min-height: auto;
  }
  .header-bg {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .contact-strip {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

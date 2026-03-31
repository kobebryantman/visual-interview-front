<!-- 橙色简历模板 -->
<template>
  <div class="resume-orange">
    <header class="resume-header">
      <div class="header-bg"></div>
      <div class="header-content">
        <div class="name-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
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
.resume-orange {
  width: 210mm;
  min-height: 297mm;
  background: #fffbf5;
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
  height: 140px;
  background: linear-gradient(135deg, #ff6f00 0%, #ff8f00 100%);
  clip-path: polygon(0 0, 100% 0, 100% 70%, 0 100%);
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  padding: 24px 20mm;
}

.name-block {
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
  width: 68px;
  height: 68px;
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

.contact-strip {
  position: relative;
  z-index: 1;
  display: flex;
  gap: 20px;
  padding: 14px 20mm;
  background: #fff;
  border-bottom: 3px solid #ff6f00;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  gap: 8px;
  font-size: 11px;
}

.contact-alt {
  color: #ff6f00;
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
  color: #e65100;
  margin: 0 0 16px 0;
  padding: 8px 0;
  border-left: 4px solid #ff6f00;
  padding-left: 12px;
  letter-spacing: 1px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item {
  padding: 14px;
  background: #fffbf5;
  border-radius: 6px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.06);
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #e65100;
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
  .resume-orange {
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

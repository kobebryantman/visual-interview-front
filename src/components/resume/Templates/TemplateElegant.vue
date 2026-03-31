<!-- 优雅简历模板 -->
<template>
  <div class="resume-elegant">
    <header class="resume-header">
      <div class="decorative-line"></div>
      <div class="header-content">
        <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
        <p class="note">{{ info.identity.note || '个人简介' }}</p>
      </div>
      <div class="decorative-line reverse"></div>
      <div class="contact-row">
        <span
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-item"
        >
          <span class="contact-alt">{{ contact.alt }}</span>
          <span class="contact-sep">/</span>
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
        <div class="section-header">
          <span class="section-decorator"></span>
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
.resume-elegant {
  width: 210mm;
  min-height: 297mm;
  background: #fefefc;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #3d3d3d;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  text-align: center;
  padding: 32px 20mm 24px;
  background: linear-gradient(180deg, #f9f9f9 0%, #fefefc 100%);
}

.decorative-line {
  width: 60px;
  height: 1px;
  background: #c9a96e;
  margin: 0 auto 20px;
}

.decorative-line.reverse {
  margin: 20px auto 0;
}

.header-content {
  margin-bottom: 8px;
}

.name {
  font-size: 30px;
  font-weight: 400;
  color: #2d2d2d;
  margin: 0 0 10px 0;
  letter-spacing: 6px;
  font-family: 'Georgia', serif;
}

.note {
  font-size: 12px;
  color: #888;
  margin: 0;
  font-style: italic;
  line-height: 1.6;
}

.contact-row {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
}

.contact-alt {
  color: #c9a96e;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.contact-sep {
  color: #ddd;
}

.contact-text {
  color: #666;
}

.resume-body {
  padding: 24px 22mm;
}

.section {
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 18px;
}

.section-decorator {
  width: 8px;
  height: 8px;
  background: #c9a96e;
  border-radius: 50%;
}

.section-title {
  font-size: 13px;
  font-weight: 600;
  color: #2d2d2d;
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 3px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.item {
  text-align: center;
  padding: 12px 20px;
  border-top: 1px solid #eee;
}

.item:first-child {
  border-top: none;
}

.item-header-row {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-bottom: 10px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #3d3d3d;
  letter-spacing: 1px;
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
  justify-content: center;
  gap: 10px;
}

.content-cell {
  font-size: 10px;
  color: #666;
  line-height: 1.6;
}

@media print {
  .resume-elegant {
    width: 100%;
    min-height: auto;
    background: #fff;
  }
}
</style>

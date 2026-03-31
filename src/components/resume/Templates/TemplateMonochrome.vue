<!-- 黑白简历模板 -->
<template>
  <div class="resume-monochrome">
    <header class="resume-header">
      <div class="header-border"></div>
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
          <span class="contact-alt">{{ contact.alt }}</span>
          <span class="contact-text">{{ contact.text }}</span>
        </span>
      </div>
      <div class="header-border bottom"></div>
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
.resume-monochrome {
  width: 210mm;
  min-height: 297mm;
  background: #fff;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #000;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  text-align: center;
}

.header-border {
  height: 2px;
  background: #000;
}

.header-border.bottom {
  margin-top: 16px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 28px 20mm 16px;
}

.name-section {
  flex: 1;
  text-align: left;
}

.name {
  font-size: 32px;
  font-weight: 700;
  color: #000;
  margin: 0 0 8px 0;
  letter-spacing: 4px;
  text-transform: uppercase;
}

.note {
  font-size: 12px;
  color: #555;
  margin: 0;
  line-height: 1.5;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 0;
  overflow: hidden;
  border: 2px solid #000;
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contact-row {
  display: flex;
  justify-content: center;
  gap: 24px;
  padding: 12px 20mm;
  border-top: 1px solid #ddd;
  border-bottom: 1px solid #ddd;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  gap: 8px;
  font-size: 11px;
}

.contact-alt {
  color: #000;
  font-weight: 700;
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

.section-title {
  font-size: 13px;
  font-weight: 700;
  color: #000;
  margin: 0 0 14px 0;
  letter-spacing: 3px;
  text-transform: uppercase;
  text-align: center;
  padding-bottom: 8px;
  border-bottom: 1px solid #000;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.item {
  text-align: center;
  padding: 12px;
  border: 1px solid #ddd;
}

.item-header-row {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-bottom: 8px;
}

.item-header {
  font-size: 12px;
  font-weight: 700;
  color: #000;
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
  justify-content: center;
  gap: 10px;
}

.content-cell {
  font-size: 10px;
  color: #333;
  line-height: 1.5;
}

@media print {
  .resume-monochrome {
    width: 100%;
    min-height: auto;
  }
}
</style>

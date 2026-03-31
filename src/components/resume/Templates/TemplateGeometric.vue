<!-- 几何简历模板 -->
<template>
  <div class="resume-geometric">
    <header class="resume-header">
      <div class="geo-shapes">
        <div class="circle c1"></div>
        <div class="circle c2"></div>
        <div class="square s1"></div>
        <div class="triangle t1"></div>
      </div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="name-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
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
    </header>

    <main class="resume-body">
      <section
        v-for="(section, secIdx) in info.sections"
        :key="secIdx"
        class="section"
      >
        <div class="section-header">
          <div class="geo-icon">
            <div class="geo-square"></div>
          </div>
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
.resume-geometric {
  width: 210mm;
  min-height: 297mm;
  background: #fafbfc;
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

.geo-shapes {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.circle {
  position: absolute;
  border-radius: 50%;
}

.c1 {
  width: 120px;
  height: 120px;
  background: #e8f4f8;
  top: -40px;
  right: 10mm;
}

.c2 {
  width: 60px;
  height: 60px;
  background: #f0e6ff;
  bottom: 20px;
  left: 5mm;
}

.square {
  position: absolute;
}

.s1 {
  width: 40px;
  height: 40px;
  background: #ffe6e6;
  top: 30px;
  left: 15mm;
  transform: rotate(15deg);
}

.triangle {
  position: absolute;
  width: 0;
  height: 0;
}

.t1 {
  border-left: 30px solid transparent;
  border-right: 30px solid transparent;
  border-bottom: 52px solid #e6f7ff;
  bottom: 10px;
  right: 20mm;
}

.header-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 24px 20mm;
}

.avatar {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  overflow: hidden;
  border: 3px solid #333;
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
  font-size: 26px;
  font-weight: 800;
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

.contact-row {
  display: flex;
  gap: 20px;
  padding: 14px 20mm;
  background: #1a1a1a;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  gap: 8px;
  font-size: 10px;
}

.contact-alt {
  color: #888;
}

.contact-text {
  color: #fff;
}

.resume-body {
  padding: 24px 20mm;
  background: #fafbfc;
}

.section {
  margin-bottom: 22px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.geo-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.geo-square {
  width: 14px;
  height: 14px;
  background: #333;
  transform: rotate(45deg);
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
  letter-spacing: 1px;
  text-transform: uppercase;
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
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
}

.item-header-row {
  display: flex;
  gap: 16px;
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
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
  .resume-geometric {
    width: 100%;
    min-height: auto;
  }
  .contact-row {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

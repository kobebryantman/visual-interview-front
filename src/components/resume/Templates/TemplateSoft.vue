<!-- 柔和简历模板 -->
<template>
  <div class="resume-soft">
    <header class="resume-header">
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="info-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
      </div>
      <div class="contact-pills">
        <span
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-pill"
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
.resume-soft {
  width: 210mm;
  min-height: 297mm;
  background: #fefcf8;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #4a4a4a;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  background: linear-gradient(180deg, #fdf2e9 0%, #fefcf8 100%);
  padding: 28px 20mm;
  border-bottom: 1px solid #f5e6d3;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.avatar {
  width: 68px;
  height: 68px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #f5e6d3;
  flex-shrink: 0;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.info-block {
  flex: 1;
}

.name {
  font-size: 26px;
  font-weight: 500;
  color: #8b7355;
  margin: 0 0 8px 0;
  letter-spacing: 3px;
}

.note {
  font-size: 12px;
  color: #a08060;
  margin: 0;
  line-height: 1.5;
  font-style: italic;
}

.contact-pills {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.contact-pill {
  display: flex;
  gap: 6px;
  padding: 6px 14px;
  background: #fff;
  border-radius: 20px;
  border: 1px solid #f5e6d3;
}

.contact-alt {
  font-size: 10px;
  color: #c9a96e;
  font-weight: 600;
}

.contact-text {
  font-size: 10px;
  color: #666;
}

.resume-body {
  padding: 24px 20mm;
}

.section {
  margin-bottom: 22px;
}

.section-title {
  font-size: 13px;
  font-weight: 600;
  color: #8b7355;
  margin: 0 0 14px 0;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding-bottom: 8px;
  border-bottom: 1px dashed #e0d0b8;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.item {
  padding: 12px;
  background: #fff;
  border-radius: 8px;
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
  color: #8b7355;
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
  color: #777;
  line-height: 1.6;
}

@media print {
  .resume-soft {
    width: 100%;
    min-height: auto;
  }
}
</style>

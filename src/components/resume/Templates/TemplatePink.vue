<!-- 粉色简历模板 -->
<template>
  <div class="resume-pink">
    <header class="resume-header">
      <div class="header-top"></div>
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="name-block">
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
.resume-pink {
  width: 210mm;
  min-height: 297mm;
  background: #fef9f9;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  background: #fff;
}

.header-top {
  height: 6px;
  background: linear-gradient(90deg, #ec407a 0%, #f48fb1 100%);
}

.header-content {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px 20mm;
}

.avatar {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #f48fb1;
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
  font-weight: 700;
  color: #ad1457;
  margin: 0 0 8px 0;
  letter-spacing: 3px;
}

.note {
  font-size: 12px;
  color: #666;
  margin: 0;
  line-height: 1.5;
}

.contact-pills {
  display: flex;
  gap: 12px;
  padding: 14px 20mm;
  background: #fce4ec;
  flex-wrap: wrap;
}

.contact-pill {
  display: flex;
  gap: 6px;
  padding: 6px 14px;
  background: #fff;
  border-radius: 20px;
  border: 1px solid #f48fb1;
}

.contact-alt {
  font-size: 10px;
  color: #ec407a;
  font-weight: 600;
}

.contact-text {
  font-size: 10px;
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
  color: #ec407a;
  margin: 0 0 16px 0;
  letter-spacing: 1px;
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
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
  border-left: 4px solid #f48fb1;
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #ad1457;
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
  .resume-pink {
    width: 100%;
    min-height: auto;
  }
  .header-top {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .contact-pills {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

<!-- 卡片简历模板 -->
<template>
  <div class="resume-card">
    <header class="resume-header">
      <div class="header-content">
        <div class="avatar" v-if="info.identity.photoUrl">
          <img :src="info.identity.photoUrl" alt="photo" />
        </div>
        <div class="name-block">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
      </div>
      <div class="contact-grid">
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

        <div class="card-grid">
          <div
            v-for="(item, itemIdx) in section.items"
            :key="itemIdx"
            class="card"
          >
            <div v-if="item.headers && item.headers.length > 0" class="card-header">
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
.resume-card {
  width: 210mm;
  min-height: 297mm;
  background: #f0f4f8;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  background: #fff;
  padding: 24px 18mm;
  margin-bottom: 20px;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 12px;
  overflow: hidden;
  border: 3px solid #667eea;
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
  font-size: 24px;
  font-weight: 700;
  color: #1a202c;
  margin: 0 0 6px 0;
  letter-spacing: 1px;
}

.note {
  font-size: 12px;
  color: #718096;
  margin: 0;
  line-height: 1.5;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.contact-card {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  color: #fff;
}

.contact-alt {
  font-size: 9px;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.contact-text {
  font-size: 11px;
  font-weight: 500;
}

.resume-body {
  padding: 0 18mm 24px;
}

.section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: #1a202c;
  margin: 0 0 14px 0;
  padding: 10px 16px;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border-radius: 8px 8px 0 0;
  letter-spacing: 1px;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.card {
  background: #fff;
  padding: 14px;
  border-radius: 0 0 8px 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.06);
}

.card-header {
  display: flex;
  gap: 16px;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid #e2e8f0;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #667eea;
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
  gap: 8px;
}

.content-cell {
  font-size: 10px;
  color: #555;
  line-height: 1.5;
}

@media print {
  .resume-card {
    width: 100%;
    min-height: auto;
    background: #fff;
  }
  .contact-card {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .section-title {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

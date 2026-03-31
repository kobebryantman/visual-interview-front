<!-- 专业简历模板 -->
<template>
  <div class="resume-professional">
    <header class="resume-header">
      <div class="header-accent-bar"></div>
      <div class="header-content">
        <div class="left-section">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
        <div class="right-section">
          <div class="avatar" v-if="info.identity.photoUrl">
            <img :src="info.identity.photoUrl" alt="photo" />
          </div>
        </div>
      </div>
      <div class="contact-strip">
        <span
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-item"
        >
          <span class="contact-icon">{{ getIcon(contact.alt) }}</span>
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
          <h2 class="section-title">{{ section.title }}</h2>
          <div class="section-underline"></div>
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

const getIcon = (alt: string) => {
  const icons: Record<string, string> = {
    '电话': 'TEL',
    '邮箱': 'MAIL',
    '地址': 'ADD',
    '网站': 'WEB'
  }
  return icons[alt] || alt.substring(0, 3)
}
</script>

<style scoped>
.resume-professional {
  width: 210mm;
  min-height: 297mm;
  background: #fff;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  background: #fff;
  border-bottom: 3px solid #0066cc;
}

.header-accent-bar {
  height: 4px;
  background: linear-gradient(90deg, #0066cc 0%, #0052a3 100%);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 20mm 16px;
}

.left-section {
  flex: 1;
}

.name {
  font-size: 28px;
  font-weight: 700;
  color: #003366;
  margin: 0 0 8px 0;
  letter-spacing: 3px;
}

.note {
  font-size: 12px;
  color: #666;
  margin: 0;
  line-height: 1.5;
  max-width: 400px;
}

.right-section {
  flex-shrink: 0;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 4px;
  overflow: hidden;
  border: 2px solid #0066cc;
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contact-strip {
  display: flex;
  gap: 24px;
  padding: 12px 20mm;
  background: #f5f8fa;
  border-top: 1px solid #e5e5e5;
  flex-wrap: wrap;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
}

.contact-icon {
  padding: 2px 6px;
  background: #0066cc;
  color: #fff;
  font-size: 9px;
  font-weight: 700;
  border-radius: 2px;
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

.section-header {
  margin-bottom: 16px;
}

.section-title {
  font-size: 15px;
  font-weight: 700;
  color: #003366;
  margin: 0 0 8px 0;
  letter-spacing: 2px;
}

.section-underline {
  height: 2px;
  background: linear-gradient(90deg, #0066cc 0%, #e5e5e5 100%);
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.item {
  padding-left: 14px;
  border-left: 3px solid #0066cc;
}

.item-header-row {
  display: flex;
  gap: 20px;
  margin-bottom: 8px;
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
  .resume-professional {
    width: 100%;
    min-height: auto;
  }
  .header-accent-bar {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .contact-icon {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

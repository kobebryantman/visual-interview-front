<!-- 侧边栏简历模板 -->
<template>
  <div class="resume-sidebar">
    <aside class="sidebar">
      <div class="avatar" v-if="info.identity.photoUrl">
        <img :src="info.identity.photoUrl" alt="photo" />
      </div>
      <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
      <p class="note">{{ info.identity.note || '个人简介' }}</p>
      <div class="contact-section">
        <div
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-item"
        >
          <span class="contact-alt">{{ contact.alt }}</span>
          <span class="contact-text">{{ contact.text }}</span>
        </div>
      </div>
    </aside>

    <main class="main-content">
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
.resume-sidebar {
  width: 210mm;
  min-height: 297mm;
  display: flex;
  background: #fff;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.sidebar {
  width: 60mm;
  background: linear-gradient(180deg, #2c3e50 0%, #1a252f 100%);
  padding: 24px 16px;
  color: #fff;
}

.avatar {
  width: 50mm;
  height: 50mm;
  margin: 0 auto 16px;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid rgba(255,255,255,0.2);
}

.avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.name {
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  margin: 0 0 8px 0;
  letter-spacing: 1px;
}

.note {
  font-size: 10px;
  text-align: center;
  color: rgba(255,255,255,0.7);
  margin: 0 0 20px 0;
  line-height: 1.5;
}

.contact-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 16px;
  border-top: 1px solid rgba(255,255,255,0.1);
}

.contact-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.contact-alt {
  font-size: 9px;
  color: rgba(255,255,255,0.5);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.contact-text {
  font-size: 11px;
  color: #fff;
}

.main-content {
  flex: 1;
  padding: 24px 18mm;
  background: #fff;
}

.section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 14px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 14px 0;
  padding-bottom: 8px;
  border-bottom: 2px solid #2c3e50;
  letter-spacing: 1px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.item {
  padding-left: 12px;
  border-left: 2px solid #e0e0e0;
}

.item-header-row {
  display: flex;
  gap: 16px;
  margin-bottom: 6px;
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
  .resume-sidebar {
    width: 100%;
    min-height: auto;
  }
  .sidebar {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>

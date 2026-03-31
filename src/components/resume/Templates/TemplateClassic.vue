<!-- 经典简历模板 -->
<template>
  <div class="resume-classic">
    <!-- 头部信息 -->
    <header class="resume-header">
      <div class="header-content">
        <div class="name-section">
          <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
          <p class="note">{{ info.identity.note || '个人简介' }}</p>
        </div>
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
      </div>
    </header>

    <!-- 章节列表 -->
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
            <!-- 标题字段 -->
            <div v-if="item.headers && item.headers.length > 0" class="item-headers">
              <span
                v-for="(header, hIdx) in item.headers"
                :key="hIdx"
                class="item-header"
              >{{ header }}</span>
            </div>

            <!-- 内容 -->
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
.resume-classic {
  width: 210mm;
  min-height: 297mm;
  padding: 20mm 18mm;
  background: #ffffff;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 12px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

/* 头部 */
.resume-header {
  border-bottom: 2px solid #1a1a1a;
  padding-bottom: 16px;
  margin-bottom: 20px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.name-section {
  flex: 1;
}

.name {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 8px 0;
  letter-spacing: 2px;
}

.note {
  font-size: 12px;
  color: #666;
  margin: 0;
  line-height: 1.6;
  max-width: 400px;
}

.contact-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: right;
}

.contact-item {
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  font-size: 11px;
}

.contact-alt {
  color: #888;
}

.contact-text {
  color: #333;
}

/* 章节 */
.section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a1a;
  border-left: 4px solid #1a1a1a;
  padding-left: 10px;
  margin: 0 0 14px 0;
  letter-spacing: 1px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.item {
  padding-left: 14px;
}

.item-headers {
  display: flex;
  gap: 16px;
  margin-bottom: 6px;
}

.item-header {
  font-size: 12px;
  font-weight: 600;
  color: #444;
}

.item-contents {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.content-group {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.content-row {
  display: flex;
  gap: 12px;
}

.content-cell {
  font-size: 11px;
  color: #555;
  line-height: 1.5;
}

@media print {
  .resume-classic {
    padding: 0;
    margin: 0;
    width: 100%;
    min-height: auto;
  }
}
</style>

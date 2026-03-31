<!-- 简约简历模板 -->
<template>
  <div class="resume-simple">
    <header class="resume-header">
      <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
      <p class="note">{{ info.identity.note || '个人简介' }}</p>
      <div class="contact-row">
        <span
          v-for="(contact, idx) in info.identity.contents"
          :key="idx"
          class="contact-item"
        >
          <span class="contact-text">{{ contact.alt }}: {{ contact.text }}</span>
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
.resume-simple {
  width: 210mm;
  min-height: 297mm;
  padding: 30mm 25mm;
  background: #fff;
  font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  font-size: 11px;
  color: #333;
  box-sizing: border-box;
  margin: 0 auto;
}

.resume-header {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #ddd;
}

.name {
  font-size: 24px;
  font-weight: 600;
  color: #1a1a1a;
  margin: 0 0 6px 0;
  letter-spacing: 2px;
}

.note {
  font-size: 11px;
  color: #888;
  margin: 0 0 12px 0;
  line-height: 1.5;
}

.contact-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.contact-item {
  font-size: 10px;
  color: #555;
}

.contact-text {
  color: #555;
}

.resume-body {
  max-width: 160mm;
  margin: 0 auto;
}

.section {
  margin-bottom: 20px;
}

.section-title {
  font-size: 12px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 12px 0;
  letter-spacing: 1px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.item {
  padding-left: 12px;
  border-left: 2px solid #ccc;
}

.item-header-row {
  display: flex;
  gap: 16px;
  margin-bottom: 6px;
}

.item-header {
  font-size: 11px;
  font-weight: 600;
  color: #333;
}

.item-contents {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.content-group {
  display: flex;
  flex-direction: column;
  gap: 1px;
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
  .resume-simple {
    width: 100%;
    min-height: auto;
    padding: 0;
  }
}
</style>

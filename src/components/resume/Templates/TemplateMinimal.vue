<!-- 极简简历模板 -->
<template>
  <div class="resume-minimal">
    <header class="resume-header">
      <h1 class="name">{{ info.identity.name || '姓名' }}</h1>
      <p class="note">{{ info.identity.note || '个人简介' }}</p>
      <div class="contact-list">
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
.resume-minimal {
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
  text-align: center;
  padding-bottom: 24px;
  margin-bottom: 28px;
}

.name {
  font-size: 32px;
  font-weight: 300;
  color: #1a1a1a;
  margin: 0 0 10px 0;
  letter-spacing: 4px;
}

.note {
  font-size: 12px;
  color: #888;
  margin: 0 0 16px 0;
  line-height: 1.6;
}

.contact-list {
  display: flex;
  justify-content: center;
  gap: 24px;
  flex-wrap: wrap;
}

.contact-item {
  font-size: 10px;
  color: #666;
}

.contact-alt {
  color: #aaa;
  margin-right: 4px;
}

.contact-text {
  color: #666;
}

.resume-body {
  max-width: 160mm;
  margin: 0 auto;
}

.section {
  margin-bottom: 28px;
}

.section-title {
  font-size: 11px;
  font-weight: 600;
  color: #999;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin: 0 0 16px 0;
  text-align: center;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.item {
  text-align: center;
}

.item-header-row {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-bottom: 8px;
}

.item-header {
  font-size: 13px;
  font-weight: 500;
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
  justify-content: center;
  gap: 8px;
}

.content-cell {
  font-size: 10px;
  color: #666;
  line-height: 1.6;
}

@media print {
  .resume-minimal {
    width: 100%;
    min-height: auto;
    padding: 0;
  }
}
</style>

<template>
  <div class="resume-container">
    <header class="resume-header">
      <h1 class="resume-name">{{ props.info?.identity?.name || "姓名未填写" }}</h1>
      <p class="resume-note">{{ props.info?.identity?.note || "" }}</p>
    </header>

    <section class="resume-contacts">
      <div v-for="contact in contacts" :key="contact.alt" class="contact-item">
        <span class="contact-icon"></span>
        <a
          v-if="contact.link"
          :href="contact.link"
          target="_blank"
          rel="noreferrer"
          class="contact-link"
        >
          {{ contact.text }}
        </a>
        <span v-else class="contact-text">{{ contact.text }}</span>
      </div>
    </section>

    <main class="resume-content">
      <section
        v-for="(section, index) in props.info?.sections || []"
        :key="section?.title || `section-${index}`"
        class="resume-section"
      >
        <h2 class="section-title">{{ section?.title || "" }}</h2>

        <div v-if="section?.items" class="section-items">
          <div
            v-for="(item, itemIndex) in section.items"
            :key="`item-${itemIndex}`"
            class="section-item"
          >
            <!-- 头部信息 -->
            <div v-if="item?.headers" class="item-headers">
              <span
                v-for="(header, headerIndex) in item.headers"
                :key="`header-${headerIndex}`"
                class="item-header"
              >
                {{ header }}
              </span>
            </div>

            <!-- 内容信息 -->
            <div v-if="item?.contents" class="item-contents">
              <div
                v-for="(content, contentIndex) in item.contents"
                :key="`content-${contentIndex}`"
                class="content-row"
              >
                <!-- 简单处理内容显示 -->
                <div v-html="JSON.stringify(content)"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup lang="ts">
// 定义数据接口
interface Contact {
  alt: string;
  text: string;
  link?: string;
}

interface Identity {
  name?: string;
  note?: string;
  contents?: Contact[];
}

interface SectionItem {
  headers?: string[];
  contents?: any[];
}

interface Section {
  title?: string;
  items?: SectionItem[];
}

interface ResumeInfo {
  identity?: Identity;
  sections?: Section[];
}

// 定义组件props
const props = defineProps<{
  info: ResumeInfo;
}>();

// 过滤出有效的联系方式
const contacts = props.info?.identity?.contents?.filter((c: any) => c.alt) || [];
</script>

<style scoped>
.resume-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  line-height: 1.6;
  color: #333;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.resume-header {
  text-align: center;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid #0070f3;
}

.resume-name {
  font-size: 28px;
  margin: 0 0 5px 0;
  color: #222;
}

.resume-note {
  font-size: 16px;
  color: #666;
  margin: 0;
}

.resume-contacts {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 15px;
  margin-bottom: 30px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.contact-icon {
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.contact-link {
  color: #0070f3;
  text-decoration: none;
}

.contact-link:hover {
  text-decoration: underline;
}

.resume-content {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.resume-section {
  margin-bottom: 10px;
}

.section-title {
  font-size: 20px;
  margin: 0 0 15px 0;
  color: #0070f3;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 5px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-item {
  margin-left: 10px;
}

.item-headers {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 10px;
  font-weight: 600;
}

.item-header {
  font-size: 14px;
}

.item-contents {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.content-row {
  font-size: 14px;
  color: #555;
}
</style>

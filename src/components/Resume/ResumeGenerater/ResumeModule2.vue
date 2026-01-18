<template>
  <div class="resume-container">
    <header class="resume-header">
      <h1 class="resume-name">{{ props.info?.identity?.name || "姓名未填写" }}</h1>
      <p class="resume-note">{{ props.info?.identity?.note || "" }}</p>
    </header>

    <section class="resume-contacts">
      <div 
        v-for="contact in contacts" 
        :key="contact.alt" 
        class="contact-item"
      >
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
            <div v-if="item?.headers" class="item-headers">
              <span 
                v-for="(header, headerIndex) in item.headers" 
                :key="`header-${headerIndex}`"
                class="item-header"
              >
                {{ header }}
              </span>
            </div>
            <div v-if="item?.contents" class="item-contents">
              <div 
                v-for="(content, contentIndex) in item.contents" 
                :key="`content-${contentIndex}`"
                class="content-row"
              >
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

const props = defineProps<{
  info: ResumeInfo;
}>();

const contacts = props.info?.identity?.contents?.filter((c: any) => c.alt) || [];
</script>

<style scoped>
.resume-container {
  max-width: 750px;
  margin: 0 auto;
  padding: 30px;
  font-family: 'Times New Roman', Times, serif;
  line-height: 1.7;
  color: #000;
  background-color: #fff;
  border: 2px solid #000;
}

.resume-header {
  text-align: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 3px solid #000;
}

.resume-name {
  font-size: 32px;
  font-weight: bold;
  margin: 0 0 10px 0;
  color: #000;
}

.resume-note {
  font-size: 18px;
  font-style: italic;
  margin: 0;
  color: #333;
}

.resume-contacts {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
  gap: 8px;
  border: 1px solid #000;
  padding: 15px;
  background-color: #f9f9f9;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.contact-link {
  color: #000;
  text-decoration: none;
  border-bottom: 1px dashed #000;
}

.contact-link:hover {
  border-bottom: 1px solid #000;
}

.resume-content {
  margin-top: 30px;
}

.resume-section {
  margin-bottom: 35px;
}

.section-title {
  font-size: 22px;
  font-weight: bold;
  margin: 0 0 15px 0;
  padding-bottom: 5px;
  border-bottom: 2px solid #000;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.section-items {
  margin-left: 20px;
}

.section-item {
  margin-bottom: 25px;
}

.item-headers {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 10px;
}

.item-header {
  font-weight: bold;
  font-size: 16px;
}

.item-contents {
  margin-left: 20px;
}

.content-row {
  margin-bottom: 8px;
  font-size: 14px;
  color: #333;
}
</style>
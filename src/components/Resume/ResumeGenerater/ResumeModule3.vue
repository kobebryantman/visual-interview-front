<template>
  <div class="resume-container">
    <aside class="resume-sidebar">
      <div class="sidebar-header">
        <h1 class="resume-name">{{ props.info?.identity?.name || "姓名未填写" }}</h1>
        <p class="resume-note">{{ props.info?.identity?.note || "" }}</p>
      </div>
      
      <section class="resume-contacts">
        <h2 class="sidebar-section-title">联系方式</h2>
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
    </aside>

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
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.8;
  color: #444;
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border-radius: 15px;
  background-color: #fff;
}

.resume-sidebar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.sidebar-header {
  text-align: center;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.resume-name {
  font-size: 26px;
  margin: 0 0 10px 0;
  color: white;
  font-weight: 600;
}

.resume-note {
  font-size: 16px;
  margin: 0;
  color: rgba(255, 255, 255, 0.9);
}

.sidebar-section-title {
  font-size: 18px;
  margin: 0 0 15px 0;
  font-weight: 500;
  padding-bottom: 5px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.resume-contacts {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.9);
}

.contact-link {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  border-bottom: 1px dashed rgba(255, 255, 255, 0.5);
  transition: all 0.3s ease;
}

.contact-link:hover {
  color: white;
  border-bottom: 1px solid white;
}

.resume-content {
  padding: 20px 0;
}

.resume-section {
  margin-bottom: 40px;
}

.section-title {
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 20px 0;
  color: #333;
  position: relative;
  padding-left: 20px;
}

.section-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
}

.section-items {
  margin-left: 20px;
}

.section-item {
  margin-bottom: 30px;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 8px;
  border-left: 4px solid #667eea;
  transition: all 0.3s ease;
}

.section-item:hover {
  transform: translateX(5px);
  box-shadow: 0 5px 15px rgba(102, 126, 234, 0.1);
}

.item-headers {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.item-header {
  font-weight: 600;
  font-size: 16px;
  color: #333;
}

.item-contents {
  margin-top: 15px;
}

.content-row {
  margin-bottom: 10px;
  font-size: 14px;
  color: #555;
  line-height: 1.6;
}
</style>
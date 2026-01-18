<template>
  <div class="resume-container">
    <div class="resume-banner">
      <h1 class="resume-name">{{ props.info?.identity?.name || "姓名未填写" }}</h1>
      <p class="resume-note">{{ props.info?.identity?.note || "" }}</p>
    </div>

    <section class="resume-contacts">
      <div 
        v-for="contact in contacts" 
        :key="contact.alt" 
        class="contact-card"
      >
        <div class="contact-icon"></div>
        <div class="contact-content">
          <div class="contact-label">{{ contact.alt }}</div>
          <div class="contact-text">{{ contact.text }}</div>
          <a 
            v-if="contact.link" 
            :href="contact.link" 
            target="_blank" 
            rel="noreferrer"
            class="contact-link"
          >
            打开链接
          </a>
        </div>
      </div>
    </section>

    <main class="resume-content">
      <section 
        v-for="(section, index) in props.info?.sections || []" 
        :key="section?.title || `section-${index}`"
        class="resume-section"
      >
        <h2 class="section-title">{{ section?.title || "" }}</h2>
        <div v-if="section?.items" class="section-grid">
          <div 
            v-for="(item, itemIndex) in section.items" 
            :key="`item-${itemIndex}`"
            class="item-card"
          >
            <div v-if="item?.headers" class="item-header">
              <div class="item-title">{{ item.headers[0] || "" }}</div>
              <div class="item-subtitle">{{ item.headers[1] || "" }}</div>
            </div>
            
            <div v-if="item?.contents" class="item-content">
              <div 
                v-for="(content, contentIndex) in item.contents" 
                :key="`content-${contentIndex}`"
                class="content-item"
              >
                <div class="content-icon">→</div>
                <div class="content-text" v-html="JSON.stringify(content)"></div>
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
  max-width: 1000px;
  margin: 0 auto;
  padding: 0;
  font-family: 'Poppins', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f5f5f5;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
}

.resume-banner {
  background: linear-gradient(135deg, #ff6b6b, #ee5a24, #ff9ff3);
  color: white;
  padding: 60px 40px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.resume-banner::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
  opacity: 0.3;
}

.resume-name {
  font-size: 42px;
  font-weight: 700;
  margin: 0 0 15px 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 1;
  letter-spacing: 1px;
}

.resume-note {
  font-size: 18px;
  margin: 0;
  opacity: 0.95;
  position: relative;
  z-index: 1;
  font-weight: 300;
}

.resume-contacts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  padding: 30px;
  background-color: #fff;
}

.contact-card {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: linear-gradient(135deg, #fff, #f8f9fa);
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
  border-left: 4px solid #ff6b6b;
  transition: all 0.3s ease;
}

.contact-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.contact-icon {
  width: 40px;
  height: 40px;
  background-color: #ff6b6b;
  border-radius: 50%;
  flex-shrink: 0;
}

.contact-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.contact-label {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  color: #666;
  letter-spacing: 1px;
}

.contact-text {
  font-size: 16px;
  font-weight: 500;
  color: #333;
}

.contact-link {
  font-size: 12px;
  color: #ff6b6b;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
  margin-top: 2px;
}

.contact-link:hover {
  color: #ee5a24;
  text-decoration: underline;
}

.resume-content {
  padding: 40px;
}

.resume-section {
  margin-bottom: 60px;
}

.section-title {
  font-size: 30px;
  font-weight: 700;
  margin: 0 0 30px 0;
  color: #2d3436;
  text-align: center;
  position: relative;
  display: inline-block;
  left: 50%;
  transform: translateX(-50%);
  font-family: 'Montserrat', sans-serif;
}

.section-title::before {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #ff6b6b, #ee5a24);
  border-radius: 2px;
}

.section-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 25px;
}

.item-card {
  background-color: #fff;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border-top: 4px solid #4ecdc4;
}

.item-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.12);
}

.item-header {
  background-color: #f8f9fa;
  padding: 20px;
  border-bottom: 1px solid #e9ecef;
}

.item-title {
  font-size: 18px;
  font-weight: 600;
  color: #2d3436;
  margin-bottom: 5px;
}

.item-subtitle {
  font-size: 14px;
  color: #636e72;
  font-style: italic;
}

.item-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.content-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.content-icon {
  color: #4ecdc4;
  font-weight: bold;
  font-size: 18px;
  margin-top: 2px;
  flex-shrink: 0;
}

.content-text {
  font-size: 14px;
  color: #636e72;
  line-height: 1.7;
}

@media (max-width: 768px) {
  .resume-container {
    border-radius: 0;
  }
  
  .resume-banner {
    padding: 40px 20px;
  }
  
  .resume-name {
    font-size: 32px;
  }
  
  .resume-contacts {
    grid-template-columns: 1fr;
    padding: 20px;
  }
  
  .resume-content {
    padding: 20px;
  }
  
  .section-grid {
    grid-template-columns: 1fr;
  }
}
</style>
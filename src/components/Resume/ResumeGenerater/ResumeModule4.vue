<template>
  <div class="resume-container">
    <div class="resume-header">
      <h1 class="resume-name">{{ props.info?.identity?.name || "姓名未填写" }}</h1>
      <p class="resume-note">{{ props.info?.identity?.note || "" }}</p>
    </div>

    <section class="resume-contacts">
      <div 
        v-for="contact in contacts" 
        :key="contact.alt" 
        class="contact-item"
      >
        <span class="contact-icon"></span>
        <span class="contact-text">{{ contact.text }}</span>
        <a 
          v-if="contact.link" 
          :href="contact.link" 
          target="_blank" 
          rel="noreferrer"
          class="contact-link"
        >
          访问链接
        </a>
      </div>
    </section>

    <main class="resume-content">
      <div class="section-wrapper">
        <section 
          v-for="(section, index) in props.info?.sections || []" 
          :key="section?.title || `section-${index}`"
          class="resume-section"
        >
          <div class="section-header">
            <h2 class="section-title">{{ section?.title || "" }}</h2>
            <div class="section-divider"></div>
          </div>
          
          <div v-if="section?.items" class="section-items">
            <div 
              v-for="(item, itemIndex) in section.items" 
              :key="`item-${itemIndex}`"
              class="section-item"
            >
              <div v-if="item?.headers" class="item-headers">
                <div class="item-title">
                  {{ item.headers[0] || "" }}
                </div>
                <div class="item-meta">
                  {{ item.headers[1] || "" }}
                </div>
              </div>
              
              <div v-if="item?.contents" class="item-contents">
                <div 
                  v-for="(content, contentIndex) in item.contents" 
                  :key="`content-${contentIndex}`"
                  class="content-row"
                >
                  <span class="content-bullet">•</span>
                  <!-- 更好的内容显示 -->
                  <div class="content-content">
                    <div v-if="content && content.length > 0">
                      <div v-for="(contentRow, rowIndex) in content" :key="`row-${rowIndex}`" class="content-subrow">
                        <div v-for="(contentCol, colIndex) in contentRow" :key="`col-${colIndex}`" class="content-col">
                          <div v-for="(contentText, textIndex) in contentCol" :key="`text-${textIndex}`">
                            <div v-if="contentText" v-html="contentText" class="content-text"></div>
                            <div v-else class="placeholder-text">请输入内容</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div v-else class="placeholder-text">请输入内容</div>
                  </div>
                </div>
              </div>
              <div v-else class="item-contents placeholder-contents">
                <div class="content-row">
                  <span class="content-bullet">•</span>
                  <div class="placeholder-text">请输入内容</div>
                </div>
              </div>
          </div>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, defineEmits } from 'vue';
import type { ResumeInfo, Section } from './types';

const props = defineProps<{
  info: ResumeInfo;
}>();

// 定义emit事件
const emit = defineEmits<{
  // 发送默认模板配置
  (e: 'default-config', config: { sections: Section[] }): void;
}>();

const contacts = computed(() => {
  return props.info?.identity?.contents?.filter((c: any) => c.alt) || [];
});

// 模板4的默认配置
const defaultConfig = {
  sections: [
    {
      title: "简介",
      items: [
        {
          headers: [],
          contents: [[["请输入个人简介"]]],
        },
      ],
    },
    {
      title: "工作经历",
      items: [
        {
          headers: ["公司", "职位", "时间"],
          contents: [[["请输入工作内容"]]],
        },
      ],
    },
    {
      title: "教育",
      items: [
        {
          headers: ["学校", "专业", "时间"],
          contents: [[["请输入教育详情"]]],
        },
      ],
    },
    {
      title: "技能",
      items: [
        {
          headers: ["技能"],
          contents: [[["请输入技能详情"]]],
        },
      ],
    },
  ]
};

// 组件挂载时发送默认配置
onMounted(() => {
  emit('default-config', defaultConfig);
});
</script>

<style scoped>
.resume-container {
  max-width: 850px;
  margin: 0 auto;
  padding: 40px 60px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #fafafa;
  border-radius: 12px;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.05);
}

.resume-header {
  text-align: center;
  margin-bottom: 50px;
  padding-bottom: 30px;
  border-bottom: 1px solid #eaeaea;
}

.resume-name {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 10px 0;
  color: #1a1a1a;
  letter-spacing: -0.5px;
}

.resume-note {
  font-size: 18px;
  color: #666;
  margin: 0;
  font-weight: 300;
}

.resume-contacts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 50px;
  padding: 25px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
}

.contact-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 14px;
  color: #666;
}

.contact-text {
  font-weight: 500;
  color: #444;
}

.contact-link {
  font-size: 12px;
  color: #000000;
  text-decoration: none;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.contact-link:hover {
  opacity: 1;
  text-decoration: underline;
}

.resume-content {
  display: flex;
  justify-content: center;
}

.section-wrapper {
  width: 100%;
  max-width: 600px;
}

.resume-section {
  margin-bottom: 60px;
}

.section-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
}

.section-title {
  font-size: 24px;
  font-weight: 600;
  margin: 0 0 10px 0;
  color: #2d3748;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-family: 'Montserrat', sans-serif;
}

.section-divider {
  width: 60px;
  height: 3px;
  background-color: #4299e1;
  border-radius: 2px;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 35px;
}

.section-item {
  background-color: #fff;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.section-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
}

.item-headers {
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 1px solid #f1f1f1;
}

.item-title {
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
}

.item-meta {
  font-size: 14px;
  color: #718096;
  font-style: italic;
}

.item-contents {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.content-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 14px;
  color: #4a5568;
  line-height: 1.7;
}

.content-bullet {
  color: #4299e1;
  font-weight: bold;
  font-size: 16px;
  margin-top: 2px;
  flex-shrink: 0;
}

.content-content {
  flex: 1;
}

.content-subrow {
  margin-bottom: 8px;
}

.content-col {
  margin-bottom: 8px;
}

.content-text {
  font-size: 14px;
  color: #4a5568;
  line-height: 1.7;
}

.placeholder-text {
  font-size: 14px;
  color: #a0aec0;
  font-style: italic;
  background-color: #edf2f7;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  margin: 2px 0;
}

.placeholder-contents {
  margin-top: 20px;
}

@media (max-width: 768px) {
  .resume-container {
    padding: 30px 20px;
  }
  
  .resume-contacts {
    grid-template-columns: 1fr;
  }
  
  .resume-name {
    font-size: 28px;
  }
}
</style>
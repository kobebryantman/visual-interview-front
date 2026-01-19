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
                <!-- 更好的内容显示 -->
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
            <div v-else class="placeholder-text">请输入内容</div>
          </div>
        </div>
      </section>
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

// 模板2的默认配置
const defaultConfig = {
  sections: [
    {
      title: "专业概述",
      items: [
        {
          headers: [],
          contents: [[["请输入您的专业概述"]]],
        },
      ],
    },
    {
      title: "职业经历",
      items: [
        {
          headers: ["公司名称", "职位", "时间段"],
          contents: [[["<b>主要职责</b>"], ["请输入主要职责"]]],
        },
      ],
    },
    {
      title: "教育背景",
      items: [
        {
          headers: ["学校名称", "学位", "专业", "毕业时间"],
          contents: [[["<b>学业成就</b>"], ["请输入学业成就"]]],
        },
      ],
    },
    {
      title: "核心技能",
      items: [
        {
          headers: ["技能类别", "技能名称"],
          contents: [[["请输入技能熟练度"]]],
        },
      ],
    },
    {
      title: "职业认证",
      items: [
        {
          headers: ["认证名称", "颁发机构", "获取时间"],
          contents: [[["请输入认证描述"]]],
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

.content-subrow {
  margin-bottom: 8px;
}

.content-col {
  margin-bottom: 8px;
}

.content-text {
  font-size: 14px;
  color: #333;
  line-height: 1.7;
}

.placeholder-text {
  font-size: 14px;
  color: #999;
  font-style: italic;
  background-color: #f5f5f5;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  margin: 2px 0;
}
</style>
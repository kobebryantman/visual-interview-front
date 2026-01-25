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

// 模板3的默认配置
const defaultConfig = {
  sections: [
    {
      title: "设计理念",
      items: [
        {
          headers: [],
          contents: [[["请输入您的设计理念"]]],
        },
      ],
    },
    {
      title: "项目经验",
      items: [
        {
          headers: ["项目名称", "角色", "时间"],
          contents: [[["<b>项目描述</b>"], ["请输入项目描述"]]],
        },
      ],
    },
    {
      title: "教育经历",
      items: [
        {
          headers: ["学校名称", "专业", "时间"],
          contents: [[["<b>主修课程</b>"], ["请输入主修课程"]]],
        },
      ],
    },
    {
      title: "技术能力",
      items: [
        {
          headers: ["软件/工具", "熟练度"],
          contents: [[["请输入使用经验"]]],
        },
      ],
    },
    {
      title: "奖项与荣誉",
      items: [
        {
          headers: ["奖项名称", "颁发机构", "时间"],
          contents: [[["请输入获奖描述"]]],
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
  background: linear-gradient(135deg, #333333 0%, #666666 100%);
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
  background: linear-gradient(135deg, #333333 0%, #666666 100%);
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
  border-left: 4px solid #333333;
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

.content-subrow {
  margin-bottom: 8px;
}

.content-col {
  margin-bottom: 8px;
}

.content-text {
  font-size: 14px;
  color: #555;
  line-height: 1.6;
}

.placeholder-text {
  font-size: 14px;
  color: #999;
  font-style: italic;
  background-color: rgba(102, 126, 234, 0.1);
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  margin: 2px 0;
}
</style>
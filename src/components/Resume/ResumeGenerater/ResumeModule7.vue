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

// 模板5的默认配置
const defaultConfig = {
  sections: [
    {
      title: "个人经历",
      items: [
        {
          headers: [],
          contents: [[["请输入个人介绍"]]],
        },
      ],
    },
    {
      title: "竞赛奖项",
      items: [
        {
          headers: ["公司", "职位", "时间段"],
          contents: [[["<b>我的贡献</b>"], ["请输入主要工作内容"]]],
        },
      ],
    },
    {
      title: "学习经历",
      items: [
        {
          headers: ["学校", "专业", "时间"],
          contents: [[["<b>学习成果</b>"], ["请输入学习亮点"]]],
        },
      ],
    },
    {
      title: "知识技能",
      items: [
        {
          headers: ["技能名称", "等级"],
          contents: [[["请输入技能描述"]]],
        },
      ],
    },
    {
      title: "兴趣爱好",
      items: [
        {
          headers: ["爱好"],
          contents: [[["请输入爱好描述"]]],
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
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 40px;
  min-height: 100vh;
  padding: 40px;
  background: #ffffff;
}

.resume-sidebar {
  position: sticky;
  top: 40px;
  height: fit-content;
}

.sidebar-header {
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 2px solid #000000;
}

.resume-name {
  font-size: 28px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 12px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.resume-note {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  line-height: 1.6;
}

.resume-contacts {
  margin-top: 32px;
}

.sidebar-section-title {
  font-size: 16px;
  font-weight: 600;
  color: #000000;
  margin: 0 0 20px 0;
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e7eb;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
}

.contact-item:last-child {
  border-bottom: none;
}

.contact-icon {
  width: 20px;
  height: 20px;
  background: #000000;
  border-radius: 4px;
  flex-shrink: 0;
}

.contact-link {
  font-size: 14px;
  color: #000000;
  text-decoration: none;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  transition: color 0.2s ease;
}

.contact-link:hover {
  color: #6b7280;
}

.contact-text {
  font-size: 14px;
  color: #000000;
  font-weight: 500;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.resume-content {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.resume-section {
  padding-bottom: 32px;
  border-bottom: 1px solid #e5e7eb;
}

.resume-section:last-child {
  border-bottom: none;
}

.section-title {
  font-size: 20px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 24px 0;
  padding-bottom: 16px;
  border-bottom: 2px solid #000000;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.section-items {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.section-item {
  padding: 20px;
  background: #f9fafb;
  border-radius: 8px;
  border-left: 3px solid #000000;
}

.item-headers {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.item-header {
  font-size: 13px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.item-contents {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.content-row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.content-subrow {
  display: flex;
  gap: 16px;
}

.content-col {
  flex: 1;
  font-size: 14px;
  color: #374151;
  line-height: 1.7;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.placeholder-text {
  font-size: 14px;
  color: #9ca3af;
  font-style: italic;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

@media (max-width: 1024px) {
  .resume-container {
    grid-template-columns: 1fr;
    padding: 24px;
  }

  .resume-sidebar {
    position: static;
  }
}

@media (max-width: 768px) {
  .resume-container {
    padding: 16px;
    gap: 24px;
  }

  .resume-name {
    font-size: 24px;
  }

  .section-title {
    font-size: 18px;
  }

  .content-subrow {
    flex-direction: column;
    gap: 8px;
  }
}
</style>



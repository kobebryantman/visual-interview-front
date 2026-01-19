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

// 定义组件props
const props = defineProps<{
  info: ResumeInfo;
}>();

// 定义emit事件
const emit = defineEmits<{
  // 发送默认模板配置
  (e: 'default-config', config: { sections: Section[] }): void;
}>();

// 过滤出有效的联系方式 - 使用computed使其响应式
const contacts = computed(() => {
  return props.info?.identity?.contents?.filter((c: any) => c.alt) || [];
});

// 模板1的默认配置
const defaultConfig = {
  sections: [
    {
      title: "个人优势",
      items: [
        {
          headers: ["优势标题"],
          contents: [[["请输入优势描述"]]],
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
      title: "工作经历",
      items: [
        {
          headers: ["公司名称", "职位", "时间"],
          contents: [[["<b>工作内容</b>"], ["请输入工作内容"]]],
        },
      ],
    },
    {
      title: "项目经历",
      items: [
        {
          headers: ["项目名称", "角色", "时间"],
          contents: [[["<b>项目描述</b>"], ["请输入项目描述"]]],
        },
      ],
    },
    {
      title: "技能",
      items: [
        {
          headers: ["技能名称", "熟练程度"],
          contents: [[["请输入技能描述"]]],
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
  background-color: #f5f5f5;
  padding: 4px 8px;
  border-radius: 4px;
  display: inline-block;
  margin: 2px 0;
}
</style>

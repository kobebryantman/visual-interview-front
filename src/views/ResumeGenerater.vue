<template>
  <div class="page-wrapper">
    <div class="resume-generator-container">
      <h1 class="page-title">简历生成器</h1>

      <!-- 模板选择 -->
      <div class="template-selector">
        <h2 class="section-title">选择模板</h2>
        <div class="templates">
          <div
            v-for="template in templates"
            :key="template.id"
            class="template-card"
            :class="{ active: selectedTemplateId === template.id }"
            @click="selectTemplate(template.id)"
          >
            <div class="template-thumbnail">
              <!-- 这里可以添加模板预览图 -->
              <div class="template-name">{{ template.name }}</div>
            </div>
            <p class="template-description">{{ template.description }}</p>
          </div>
        </div>
      </div>

      <div class="main-content">
        <!-- 左侧表单 -->
        <aside class="form-container">
          <h2 class="section-title">编辑内容</h2>

          <!-- 基本信息 -->
          <div class="form-section">
            <h3 class="section-subtitle">基本信息</h3>
            <div class="form-group">
              <label for="name">姓名</label>
              <input
                id="name"
                v-model="resumeData.identity.name"
                placeholder="请输入姓名"
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label for="note">简介</label>
              <textarea
                id="note"
                v-model="resumeData.identity.note"
                placeholder="请输入个人简介"
                class="form-textarea"
              ></textarea>
            </div>

            <!-- 联系方式 -->
            <div class="form-group">
              <div class="form-label-row">
                <label>联系方式</label>
                <button class="add-button" @click="addContact">+ 添加联系方式</button>
              </div>
              <div
                v-for="(contact, idx) in resumeData.identity.contents"
                :key="idx"
                class="contact-item"
              >
                <select
                  v-model="contact.alt"
                  @input="setContact(idx, 'alt', ($event.target as HTMLSelectElement).value)"
                  class="form-input"
                >
                  <option value="电话">电话</option>
                  <option value="邮箱">邮箱</option>
                  <option value="地址">地址</option>
                  <option value="网站">网站</option>
                  <option value="LinkedIn">LinkedIn</option>
                  <option value="GitHub">GitHub</option>
                </select>
                <input
                  v-model="contact.text"
                  @input="setContact(idx, 'text', ($event.target as HTMLInputElement).value)"
                  placeholder="请输入联系方式"
                  class="form-input"
                />
                <input
                  v-model="contact.link"
                  @input="setContact(idx, 'link', ($event.target as HTMLInputElement).value)"
                  placeholder="链接（可选）"
                  class="form-input"
                />
                <button class="delete-button" @click="deleteContact(idx)">删除</button>
              </div>
            </div>
          </div>

          <!-- 章节列表 -->
          <div v-for="(sec, secIdx) in resumeData.sections" :key="secIdx" class="form-section">
            <!-- 章节标题 -->
            <div class="section-header">
              <select
                v-model="sec.title"
                @change="handleSectionTitleChange(secIdx, $event)"
                class="form-input section-title-select"
              >
                <option value="个人优势">个人优势</option>
                <option value="教育经历">教育经历</option>
                <option value="工作经历">工作经历</option>
                <option value="项目经历">项目经历</option>
                <option value="技能">技能</option>
                <option value="获奖经历">获奖经历</option>
                <option value="其他">其他</option>
              </select>
              <input
                v-if="sec.title === '其他'"
                v-model="customSectionTitles[secIdx]"
                @input="updateCustomSectionTitle(secIdx)"
                placeholder="请输入自定义标题"
                class="custom-title-input"
              />
              <button class="delete-button section-delete" @click="deleteSection(secIdx)">
                删除章节
              </button>
            </div>

            <!-- 项目列表 -->
            <div v-for="(item, itemIdx) in sec.items" :key="itemIdx" class="content-group">
              <!-- headers 输入 -->
              <div class="item-headers-container">
                <div class="item-subtitle">标题字段</div>
                <div v-for="(_, hIdx) in item.headers ?? []" :key="hIdx" class="header-input-group">
                  <input
                    v-model="item.headers![hIdx]"
                    placeholder="标题字段（如公司/职位/时间）"
                    class="form-input"
                  />
                  <button class="delete-button small" @click="deleteHeader(secIdx, itemIdx, hIdx)">
                    删除
                  </button>
                </div>
                <button class="add-button small" @click="addHeader(secIdx, itemIdx)">
                  + 添加标题字段
                </button>
              </div>

              <!-- 三维 contents：group -> row -> cell -->
              <div class="item-subtitle">内容</div>
              <div
                v-for="(group, gIdx) in item.contents"
                :key="gIdx"
                class="content-block content-group"
              >
                <div class="item-subtitle">组 {{ gIdx + 1 }}</div>
                <div v-for="(row, rIdx) in group" :key="rIdx" class="content-row">
                  <input
                    v-for="(_, cIdx) in row"
                    :key="cIdx"
                    v-model="row[cIdx]"
                    placeholder="内容"
                    class="form-input"
                    type="text"
                  />
                  <button
                    class="delete-button small"
                    @click="deleteContentRow(secIdx, itemIdx, gIdx, rIdx)"
                  >
                    删行
                  </button>
                </div>
                <button class="add-button small" @click="addContentRow(secIdx, itemIdx, gIdx)">
                  + 添加行
                </button>
              </div>

              <div style="margin-top: 8px">
                <button class="add-button small" @click="addGroup(secIdx, itemIdx)">
                  + 添加组
                </button>
                <button
                  class="delete-button small"
                  style="margin-left: 10px"
                  @click="deleteItem(secIdx, itemIdx)"
                >
                  删项目
                </button>
              </div>
            </div>

            <button class="add-button" @click="addItem(secIdx)">+ 添加项目</button>
          </div>

          <!-- 新增章节 -->
          <button class="add-button large" @click="addSection">+ 添加新章节</button>
        </aside>

        <!-- 右侧预览 -->
        <section class="template-preview">
          <div class="resume-preview-container">
            <div style="display: flex; flex-direction: row">
              <h2 class="section-title">实时预览</h2>
              <button @click="storeResume">保存</button>
            </div>

            <div class="resume-frame">
              <ResumeModule
                v-if="selectedTemplateId === 1"
                :info="resumeData"
                @default-config="handleDefaultConfig"
              />
              <ResumeModule2
                v-else-if="selectedTemplateId === 2"
                :info="resumeData"
                @default-config="handleDefaultConfig"
              />
              <ResumeModule3
                v-else-if="selectedTemplateId === 3"
                :info="resumeData"
                @default-config="handleDefaultConfig"
              />
              <ResumeModule4
                v-else-if="selectedTemplateId === 4"
                :info="resumeData"
                @default-config="handleDefaultConfig"
              />
              <ResumeModule5
                v-else-if="selectedTemplateId === 5"
                :info="resumeData"
                @default-config="handleDefaultConfig"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import { ElMessage } from "element-plus";
import { api } from "@/utils/user";
import type {
  ResumeInfo,
  Contact,
  Section,
  SectionItem,
} from "@/components/Resume/ResumeGenerater/types";
import ResumeModule from "@/components/Resume/ResumeGenerater/ResumeModule.vue";
import ResumeModule2 from "@/components/Resume/ResumeGenerater/ResumeModule2.vue";
import ResumeModule3 from "@/components/Resume/ResumeGenerater/ResumeModule3.vue";
import ResumeModule4 from "@/components/Resume/ResumeGenerater/ResumeModule4.vue";
import ResumeModule5 from "@/components/Resume/ResumeGenerater/ResumeModule5.vue";

/* ---------------- 模板列表 ---------------- */
const templates = ref([
  { id: 1, name: "现代简约", description: "简洁大方的现代风格", thumbnail: "" },
  { id: 2, name: "经典商务", description: "专业稳重的商务风格", thumbnail: "" },
  { id: 3, name: "创意设计", description: "富有创意的设计风格", thumbnail: "" },
  { id: 4, name: "极简主义", description: "极致简洁的极简风格", thumbnail: "" },
  { id: 5, name: "活力四射", description: "充满活力的彩色风格", thumbnail: "" },
]);
const selectedTemplateId = ref(1);

/* ---------------- 空对象工厂 ---------------- */
const EmptyContact = (): Contact => ({ alt: "电话", text: "", link: "" });
const EmptySection = (): Section => ({ title: "新章节", items: [] });
const EmptyItem = (): SectionItem => ({
  headers: ["项目标题"],
  contents: [[["主要内容"]]],
}); // 三维
// 自定义section标题存储
const customSectionTitles = ref<string[]>([]);

// 处理子组件发送的默认配置
const handleDefaultConfig = (config: { sections: Section[] }) => {
  // 检查是否有用户输入的内容
  const hasUserContent = resumeData.sections.some((section) =>
    section.items.some(
      (item) =>
        item.headers?.some((header) => header.trim() !== "") ||
        item.contents.some((group) =>
          group.some((row) =>
            row.some(
              (cell) =>
                cell.trim() !== "" &&
                cell !== "请输入内容" &&
                cell !== "请输入优势描述" &&
                cell !== "请输入主修课程" &&
                cell !== "请输入工作内容" &&
                cell !== "请输入项目描述" &&
                cell !== "请输入技能描述"
            )
          )
        )
    )
  );

  // 如果没有用户输入的内容，或者只有默认占位符，则更新为新模板的默认章节
  if (!hasUserContent) {
    // 保留identity部分的用户输入
    resumeData.sections = config.sections;

    // 重置自定义section标题存储
    customSectionTitles.value = [];
  }
};

/* ---------------- 表单数据 ---------------- */
// 初始化时使用一个简单的默认结构，具体配置将由子组件提供
const resumeData = reactive<ResumeInfo>({
  identity: {
    photoUrl: "",
    name: "",
    note: "",
    contents: [EmptyContact()],
  },
  sections: [], // 初始为空，将由子组件提供默认配置
});

// 当模板切换时，不需要自动更新，而是等待子组件发送新的默认配置
// 模板切换时会重新渲染子组件，子组件会在挂载时发送默认配置

console.log(resumeData.sections);
watch(
  () => resumeData.identity.contents,
  (newContents, oldContents) => {
    console.log("联系方式数据变化:");
    console.log("变化前:", oldContents);
    console.log("变化后:", newContents);
    console.log("变化数量:", newContents.length);
    // 深度监听每个联系方式的变化
  },
  { deep: true }
);

// 监听整个identity对象的变化
watch(
  () => resumeData.identity,
  (newIdentity, oldIdentity) => {
    console.log("Identity对象变化:");
    console.log("变化前:", oldIdentity);
    console.log("变化后:", newIdentity);
    console.log("联系方式数量:", newIdentity.contents.length);
  },
  { deep: true }
);

// 测试代码：添加模板切换日志
watch(selectedTemplateId, (newId, oldId) => {
  console.log(`模板切换：${oldId} → ${newId}`);
});

// 测试代码：监控sections变化
watch(
  () => resumeData.sections,
  (newSections, oldSections) => {
    console.log("sections数据变化:");
    console.log("变化前:", oldSections);
    console.log("变化后:", newSections);
  },
  { deep: true }
);

/* ---------------- 方法 ---------------- */

// 设置联系方式
const setContact = (idx: number, key: "alt" | "text" | "link", val: string) => {
  if (!resumeData.identity.contents[idx]) {
    resumeData.identity.contents[idx] = EmptyContact();
  }
  resumeData.identity.contents[idx][key] = val;
};
const selectTemplate = (id: number) => (selectedTemplateId.value = id);

/* 联系方式 */
const addContact = () => {
  console.log("添加联系方式前:", resumeData.identity.contents);
  const newContact = EmptyContact();
  resumeData.identity.contents.push(newContact);
  console.log("添加联系方式后:", resumeData.identity.contents);
  console.log("新联系方式:", newContact);
};

const deleteContact = (idx: number) => {
  console.log("删除联系方式前:", resumeData.identity.contents);
  console.log("删除索引:", idx);
  resumeData.identity.contents.splice(idx, 1);
  console.log("删除联系方式后:", resumeData.identity.contents);
};

/* 章节 */
const addSection = () => {
  resumeData.sections.push(EmptySection());
  customSectionTitles.value.push("");
};

const deleteSection = (idx: number) => {
  resumeData.sections.splice(idx, 1);
  customSectionTitles.value.splice(idx, 1);
};

const handleSectionTitleChange = (idx: number, event: any) => {
  const newTitle = event.target.value;
  if (newTitle === "其他") {
    // 如果切换到自定义标题，设置默认自定义标题
    customSectionTitles.value[idx] = "";
  } else {
    // 如果切换到预设标题，清除自定义标题
    customSectionTitles.value[idx] = "";
  }
};

const updateCustomSectionTitle = (idx: number) => {
  if (resumeData.sections[idx]?.title === "其他") {
    if (customSectionTitles.value[idx]) {
      resumeData.sections[idx].title = customSectionTitles.value[idx];
    } else {
      ElMessage.warning("请输入自定义标题");
    }
  }
};

/* 项目 */
const addItem = (secIdx: number) => {
  if (!resumeData?.sections[secIdx]?.items) {
    if (resumeData?.sections[secIdx]?.items) {
      resumeData.sections[secIdx].items = [];
      resumeData.sections[secIdx].items.push(EmptyItem());
    }
  }
};

const deleteItem = (secIdx: number, itemIdx: number) => {
  if (resumeData?.sections[secIdx]?.items) {
    resumeData.sections[secIdx].items.splice(itemIdx, 1);
  }
};

/* 标题字段 */
const addHeader = (secIdx: number, itemIdx: number) => {
  if (resumeData?.sections[secIdx]?.items) {
    const item = resumeData?.sections[secIdx]?.items[itemIdx];
    if (!item?.headers) {
      if (item?.headers) {
        item.headers = [];
        item?.headers.push("");
      }
    }
  }
};

const deleteHeader = (secIdx: number, itemIdx: number, hIdx: number) => {
  const headers = resumeData?.sections[secIdx]?.items[itemIdx]?.headers;
  if (headers && headers.length > 1) {
    headers.splice(hIdx, 1);
  } else {
    ElMessage.warning("至少需要保留一个标题字段");
  }
};

/* 内容 */
const addGroup = (secIdx: number, itemIdx: number) => {
  const item = resumeData?.sections[secIdx]?.items[itemIdx];
  if (!item?.contents) {
    if (item?.contents) item.contents = [];
  }
  item?.contents.push([[""]]);
};

const addContentRow = (secIdx: number, itemIdx: number, gIdx: number) => {
  const group = resumeData?.sections[secIdx]?.items[itemIdx]?.contents[gIdx];
  group?.push([""]);
};

const deleteContentRow = (secIdx: number, itemIdx: number, gIdx: number, rIdx: number) => {
  const group = resumeData?.sections[secIdx]?.items[itemIdx]?.contents[gIdx];
  if (group?.length && group?.length > 1) {
    group?.splice(rIdx, 1);
  } else {
    ElMessage.warning("至少需要保留一行内容");
  }
};

const storeResume = async () => {
  const res = await api.post(
    "/resumes/",
    { resume_name: "我的简历", template_id: 1, resume_data: JSON.stringify(resumeData) },
    {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    }
  );
  if (res.status === 200) {
    ElMessage.success("简历保存成功");
  }
};
</script>

<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
}

.resume-generator-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}

.page-title {
  font-size: 36px;
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

.section-title {
  font-size: 24px;
  margin: 0 0 20px 0;
  color: #333;
}

.section-subtitle {
  font-size: 20px;
  margin: 0 0 15px 0;
  color: #444;
}

.item-subtitle {
  font-size: 16px;
  font-weight: 600;
  margin: 15px 0 10px 0;
  color: #555;
}

/* 模板选择器 */
.template-selector {
  margin-bottom: 40px;
}

.templates {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  padding: 10px 0;
}

.template-card {
  flex: 0 0 250px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  padding: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: #fff;
}

.template-card:hover {
  border-color: #0070f3;
  box-shadow: 0 5px 15px rgba(0, 112, 243, 0.1);
}

.template-card.active {
  border-color: #0070f3;
  box-shadow: 0 5px 15px rgba(0, 112, 243, 0.2);
  background-color: #f0f8ff;
}

.template-thumbnail {
  height: 150px;
  background-color: #f0f0f0;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.template-name {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.template-description {
  font-size: 14px;
  color: #666;
  margin: 0;
}

/* 主内容 */
.main-content {
  display: flex;
  gap: 30px;
}

/* 表单容器 */
.form-container {
  flex: 0 0 400px;
  background-color: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  overflow-y: auto;
  max-height: calc(100vh - 200px);
}

.form-section {
  margin-bottom: 30px;
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 20px;
}

.form-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.form-input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  margin-bottom: 10px;
}

.form-textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  min-height: 100px;
  resize: vertical;
}

.contact-item {
  margin-bottom: 15px;
  padding: 15px;
  background-color: #f8f9fa;
  border-radius: 4px;
  border-left: 3px solid #0070f3;
}

.content-group {
  margin-bottom: 20px;
  padding: 15px;
  background-color: #f8f9fa;
  border-radius: 4px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.section-title-select {
  flex: 1;
  min-width: 200px;
}

.custom-title-input {
  flex: 1;
  min-width: 200px;
  margin-top: 10px;
}

.content-block {
  margin-bottom: 15px;
  padding: 10px;
  background-color: #fff;
  border-radius: 4px;
  border: 1px solid #eee;
}

.content-row {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
  align-items: center;
}

.content-row .form-input {
  flex: 1;
  margin-bottom: 0;
}

.header-input-group {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
  align-items: center;
}

.header-input-group .form-input {
  flex: 1;
  margin-bottom: 0;
}

/* 按钮 */
.add-button,
.delete-button {
  padding: 8px 15px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.add-button {
  background-color: #0070f3;
  color: #fff;
}

.add-button:hover {
  background-color: #0056b3;
}

.add-button.small {
  padding: 5px 10px;
  font-size: 12px;
}

.delete-button {
  background-color: #ff4d4f;
  color: #fff;
}

.delete-button:hover {
  background-color: #cf1322;
}

.delete-button.small {
  padding: 5px 10px;
  font-size: 12px;
}

.section-delete {
  margin-top: 10px;
  margin-left: 10px;
}

/* 预览容器 */
.template-preview {
  flex: 1;
}

.resume-preview-container {
  background-color: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.resume-frame {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  background-color: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .main-content {
    flex-direction: column;
  }

  .form-container {
    flex: none;
    max-height: none;
  }
}
</style>

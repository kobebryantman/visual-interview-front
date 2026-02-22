<template>
  <div class="page-wrapper">
    <div class="resume-generator-container">
      <h1 class="page-title">简历生成器</h1>

      <!-- 模板选择 -->
      <div class="template-selector">
        <div class="section-head">
          <h2 class="section-title">选择模板</h2>
          <div class="section-desc">挑选合适的样式后再开始编辑</div>
        </div>
        <div class="templates">
          <div
            v-for="template in templates"
            :key="template.id"
            class="template-card"
            :class="{ active: selectedTemplateId === template.id }"
            @click="selectTemplate(template.id)"
          >
            <div class="template-thumbnail">
              <img v-if="template.imgUrl" :src="template.imgUrl" alt="模板预览" class="template-img" />
              <div v-else class="template-name">{{ template.name }}</div>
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
                <input
                  v-model="contact.alt"
                  placeholder="类型"
                  class="form-input"
                  style="width: 80px; flex: none;"
                />
                <input
                  v-model="contact.text"
                  placeholder="请输入联系方式"
                  class="form-input"
                  style="flex: 1;"
                />
                <input
                  v-model="contact.link"
                  placeholder="链接（可选）"
                  class="form-input"
                  style="flex: 1;"
                />
                <button class="delete-button" @click="deleteContact(idx)">删除</button>
              </div>
              <button class="add-button small" @click="addContact" style="margin-top: 10px;">
                + 添加联系方式
              </button>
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
            <div class="preview-header">
              <div>
                <h2 class="section-title">实时预览</h2>
                <div class="section-desc">右侧同步展示简历效果</div>
              </div>
              <div class="header-actions">
                <button class="save-button secondary" @click="handlePrint" :disabled="isExporting">
                  {{ isExporting ? '导出中...' : '导出PDF' }}
                </button>
                <button class="save-button" @click="storeResume">保存简历</button>
              </div>
            </div>

            <div class="resume-frame" ref="resumePreviewRef">
              <RemoteTemplateLoader
                v-if="selectedTemplate?.url"
                :url="selectedTemplate.url"
                :info="resumeData"
                @default-config="handleDefaultConfig"
              />
              <div v-else class="empty-template-placeholder">
                请选择一个模板
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import { ElMessage } from "element-plus";
import { api } from "@/utils/user";
import { useResumeData } from "@/components/resume/ResumeGenerater/useResumeData";
import RemoteTemplateLoader from "@/components/resume/ResumeGenerater/RemoteTemplateLoader.vue";
import { exportToPDF } from "@/utils/print";

const route = useRoute();
const router = useRouter();
const resumePreviewRef = ref<HTMLElement | null>(null);
const isExporting = ref(false);

const {
  resumeData,
  customSectionTitles,
  // Identity
  addContact,
  removeContact,
  // Section
  addSection,
  removeSection,
  updateSectionTitle,
  // Item
  addItem,
  removeItem,
  // Content
  addHeader,
  removeHeader,
  addContentGroup,
  addContentRow,
  removeContentRow,
  // System
  applyTemplateConfig
} = useResumeData();

/* ---------------- 模板列表 ---------------- */
interface Template {
  id: number;
  name: string;
  description: string;
  url: string | null;
  imgUrl?: string;
}

const templates = ref<Template[]>([]);

const fetchTemplates = async () => {
  try {
    const res = await api.get("/resume-templates/");
    if (res.data) {
      templates.value = res.data.map((t: any) => ({
        id: t.id,
        name: t.template_name,
        description: t.template_name, // 暂用名称作为描述
        url: t.template_url,
        imgUrl: t.img_url
      }));
      
      // 如果没有模板，添加默认本地模板
      if (templates.value.length === 0) {
        templates.value = [
          { id: 1, name: "默认模板", description: "简洁清晰的默认模板", url: null },
        ];
      }
      
      // 优先使用路由参数中的 templateId，否则使用第一个模板
      const queryTemplateId = route.query.templateId ? Number(route.query.templateId) : null;
      if (queryTemplateId && templates.value.some(t => t.id === queryTemplateId)) {
        selectedTemplateId.value = queryTemplateId;
      } else if (templates.value.length > 0 && !selectedTemplateId.value) {
        selectedTemplateId.value = templates.value[0]?.id ?? selectedTemplateId.value;
      }
    }
  } catch (e) {
    console.error("Failed to fetch templates", e);
    ElMessage.error("获取模板列表失败");
    // 失败时回退到默认
    templates.value = [
      { id: 1, name: "默认模板", description: "简洁清晰的默认模板", url: null },
    ];
  }
};

onMounted(() => {
  fetchTemplates();
});

const selectedTemplateId = ref(1);
const selectedTemplate = computed(() => templates.value.find(t => t.id === selectedTemplateId.value));

/* ---------------- 方法 ---------------- */

const selectTemplate = (id: number) => {
  // Update the route query so the URL reflects the selection
  // This allows bookmarking/sharing and consistent navigation
  router.replace({
    query: {
      ...route.query,
      templateId: id
    }
  });
  // The watcher will update selectedTemplateId
};

// Watch for route query changes to update selected template
watch(
  () => route.query.templateId,
  (newId) => {
    if (newId) {
      const id = Number(newId);
      if (templates.value.some(t => t.id === id)) {
        selectedTemplateId.value = id;
      }
    }
  }
);

const deleteContact = removeContact;
const deleteSection = removeSection;
const deleteItem = (secIdx: number, itemIdx: number) => removeItem(secIdx, itemIdx);
const deleteHeader = (secIdx: number, itemIdx: number, hIdx: number) => removeHeader(secIdx, itemIdx, hIdx);
const addGroup = (secIdx: number, itemIdx: number) => addContentGroup(secIdx, itemIdx);
const deleteContentRow = (secIdx: number, itemIdx: number, gIdx: number, rIdx: number) => removeContentRow(secIdx, itemIdx, gIdx, rIdx);

const handleSectionTitleChange = (idx: number, event: any) => {
  const newTitle = event.target.value;
  updateSectionTitle(idx, newTitle);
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

const handleDefaultConfig = (config: any) => {
  applyTemplateConfig(config);
};

const handlePrint = async () => {
  if (!selectedTemplateId.value) {
    ElMessage.warning('请先选择一个模板');
    return;
  }
  
  if (!resumePreviewRef.value) {
    ElMessage.warning('预览区域尚未加载');
    return;
  }

  try {
    isExporting.value = true;
    ElMessage.info('正在生成 PDF，请稍候...');
    // 使用 resumeData.identity.name 作为文件名的一部分
    const filename = `${resumeData.identity.name || '我的简历'}.pdf`;
    await exportToPDF(resumePreviewRef.value, filename);
    ElMessage.success('PDF 导出成功');
  } catch (e) {
    console.error(e);
    ElMessage.error('PDF 导出失败');
  } finally {
    isExporting.value = false;
  }
};

const storeResume = async () => {
  const res = await api.post(
    "/resumes/",
    { 
      resume_name: "我的简历", 
      template_id: selectedTemplateId.value, 
      resume_data: JSON.stringify(resumeData) 
    },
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
  /* 移除高度和滚动，交给 Layout 处理 */
  box-sizing: border-box;
  background: transparent;
}

.resume-generator-container {
  width: 100%;
  max-width: none;
  margin: 0;
  /* 减少 padding，因为 Layout 已经有了 */
  padding: 0; 
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  box-sizing: border-box;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  text-align: left;
  margin-bottom: 24px;
  color: #18181b; /* Zinc-900 */
  letter-spacing: -0.02em;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 16px 0;
  color: #27272a; /* Zinc-800 */
  letter-spacing: -0.01em;
}

.section-subtitle {
  font-size: 14px;
  font-weight: 600;
  margin: 0 0 12px 0;
  color: #3f3f46; /* Zinc-700 */
}

.item-subtitle {
  font-size: 12px;
  font-weight: 600;
  margin: 16px 0 8px 0;
  color: #52525b; /* Zinc-600 */
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e4e4e7; /* Zinc-200 */
}

.section-desc {
  font-size: 13px;
  color: #71717a; /* Zinc-500 */
}

/* 模板选择器 */
.template-selector {
  margin-bottom: 24px;
  background: #ffffff;
  border-radius: 4px; /* 更工业风的小圆角 */
  padding: 20px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05); /* 极简阴影 */
  border: 1px solid #e4e4e7;
}

.templates {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.template-card {
  border: 1px solid #e4e4e7;
  border-radius: 4px;
  padding: 8px;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  background-color: #fff;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.template-card:hover {
  border-color: #71717a; /* Zinc-500 */
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.template-card.active {
  border-color: #18181b; /* 选中态用深色 */
  box-shadow: 0 0 0 1px #18181b; /* 模拟加粗边框 */
  background-color: #fafafa;
}

.template-thumbnail {
  height: 140px;
  background-color: #f4f4f5;
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border: 1px solid #f4f4f5;
}

.template-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.template-card:hover .template-img {
  transform: scale(1.02);
}

.template-name {
  font-size: 13px;
  font-weight: 600;
  color: #27272a;
}

.template-description {
  font-size: 12px;
  color: #71717a;
  margin: 0;
  line-height: 1.4;
}

/* 主内容布局 - 优化比例 */
.main-content {
  display: grid;
  /* 左侧固定宽度，右侧自适应 */
  grid-template-columns: 360px minmax(0, 1fr);
  gap: 24px;
  align-items: start;
}

/* 表单容器 */
.form-container {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 20px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  border: 1px solid #e4e4e7;
  overflow-y: auto;
  /* 调整高度以适应视口 */
  max-height: calc(100vh - 140px); /* 减去顶部导航和 padding */
  position: sticky;
  top: 24px;
}

.form-section {
  margin-bottom: 20px;
  background-color: #ffffff;
  padding: 0; /* 移除内边距，利用分割线 */
}

.form-section + .form-section {
  padding-top: 20px;
  border-top: 1px solid #e4e4e7;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #52525b;
  margin-bottom: 6px;
  text-transform: uppercase;
}

.form-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.form-label-row label {
  margin-bottom: 0;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d4d4d8; /* Zinc-300 */
  border-radius: 4px;
  font-size: 13px;
  line-height: 1.5;
  color: #18181b;
  background: #ffffff;
  transition: all 0.2s ease;
  box-sizing: border-box;
}

.form-input:hover,
.form-textarea:hover {
  border-color: #a1a1aa;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #18181b; /* 工业风聚焦黑 */
  box-shadow: 0 0 0 1px #18181b;
}

.form-textarea {
  min-height: 80px;
  resize: vertical;
}

.contact-item {
  margin-bottom: 8px;
  padding: 0;
  background-color: transparent;
  border: none;
  display: flex;
  gap: 8px;
  align-items: center;
}

.content-group {
  margin-bottom: 16px;
  padding: 12px;
  background-color: #fafafa; /* Zinc-50 */
  border-radius: 4px;
  border: 1px solid #e4e4e7;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.section-title-select {
  flex: 1;
  min-width: 120px;
  font-weight: 600;
}

.custom-title-input {
  flex: 1;
  min-width: 120px;
}

.content-block {
  margin-bottom: 12px;
  padding: 12px;
  background-color: #ffffff;
  border-radius: 4px;
  border: 1px solid #e4e4e7;
}

.content-row {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
  align-items: flex-start;
}

.content-row .form-input {
  flex: 1;
}

.header-input-group {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
  align-items: center;
}

.header-input-group .form-input {
  flex: 1;
}

/* 按钮体系 */
.add-button,
.delete-button,
.save-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;
}

.add-button {
  background-color: #f4f4f5;
  color: #18181b;
  border-color: #e4e4e7;
}

.add-button:hover {
  background-color: #e4e4e7;
  border-color: #d4d4d8;
}

.add-button.large {
  width: 100%;
  padding: 10px;
  border-style: dashed;
  margin-top: 12px;
}

.add-button.small {
  padding: 4px 8px;
  font-size: 11px;
}

.delete-button {
  background-color: transparent;
  color: #71717a;
  padding: 4px 8px;
}

.delete-button:hover {
  color: #ef4444; /* Red-500 */
  background-color: #fef2f2;
}

.save-button {
  padding: 8px 16px;
  background: #18181b;
  color: #ffffff;
  border: 1px solid #18181b;
}

.save-button:hover {
  background: #27272a;
  transform: translateY(-1px);
}

.header-actions {
  display: flex;
  gap: 12px;
}

.save-button.secondary {
  background: #ffffff;
  color: #18181b;
  border: 1px solid #e4e4e7;
}

.save-button.secondary:hover {
  background: #f4f4f5;
  color: #000;
  border-color: #d4d4d8;
}

/* 预览容器 */
.template-preview {
  flex: 1;
  /* 确保高度填满，并利用sticky */
  height: calc(100vh - 140px); /* 减去顶部导航和 padding */
  position: sticky;
  top: 24px;
  display: flex;
  flex-direction: column;
  min-width: 0; /* 防止 grid item 溢出 */
}

.resume-preview-container {
  background-color: #ffffff;
  border-radius: 4px;
  padding: 0; /* 移除 padding，由内部控制 */
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  border: 1px solid #e4e4e7;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden; /* 防止溢出 */
}

.preview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 0;
  padding: 16px;
  border-bottom: 1px solid #e4e4e7;
  background: #fff;
  z-index: 10;
}

.resume-frame {
  flex: 1;
  margin: 0 auto;
  width: 100%;
  max-width: 100%;
  padding: 40px;
  background-color: #f9fafb; /* 预览背景色 */
  overflow: auto; /* 允许内部滚动 */
  display: flex;
  justify-content: center; /* 居中显示简历 */
}

/* 模拟 A4 纸张效果的容器（假设内部有这个类，或者我们可以加上） */
:deep(.resume-paper),
:deep(.resume-content) {
  background: white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  min-width: 210mm; /* A4 宽度 */
  max-width: 210mm;
  min-height: 297mm; /* A4 高度 */
  margin: 0 auto;
}

.empty-template-placeholder {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #a1a1aa;
  font-size: 14px;
  gap: 12px;
  background: repeating-linear-gradient(
    45deg,
    #fafafa,
    #fafafa 10px,
    #ffffff 10px,
    #ffffff 20px
  );
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .main-content {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .form-container,
  .template-preview {
    position: static;
    height: auto;
    max-height: none;
  }

  .resume-frame {
    padding: 20px;
    min-height: 500px;
  }
}

@media (max-width: 768px) {
  .resume-generator-container {
    padding: 16px;
  }
  
  .section-head {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }

  .preview-header {
    flex-direction: column;
    align-items: stretch;
  }

  .save-button {
    width: 100%;
  }
}
</style>

import { reactive, ref } from 'vue';
import type { ResumeInfo, Contact, Section, SectionItem, Identity } from './types';

// 默认空对象工厂
const EmptyContact = (): Contact => ({ alt: '电话', text: '', link: '' });
const EmptySection = (): Section => ({ title: '新章节', items: [] });
const EmptyItem = (): SectionItem => ({
  headers: ['项目标题'],
  contents: [[['主要内容']]],
});

// 默认身份信息
const DEFAULT_IDENTITY: Identity = {
  name: '你的姓名',
  note: '这里是你的个人简介...',
  photoUrl: '',
  contents: [
    { alt: '电话', text: '13800138000', link: '' },
    { alt: '邮箱', text: 'example@email.com', link: '' },
  ],
};

// 默认章节结构
const DEFAULT_SECTIONS: Section[] = [
  {
    title: '个人优势',
    items: [{ headers: [], contents: [[['。。。。']]] }],
  },
  {
    title: '工作经历',
    items: [{ headers: ['公司名称', '职位', '时间'], contents: [[['']]] }],
  },
  {
    title: '项目经历',
    items: [{ headers: ['项目名称', '角色', '时间'], contents: [[['']]] }],
  },
  {
    title: '教育经历',
    items: [{ headers: ['学校', '专业', '时间'], contents: [[['']]] }],
  },
];

export function useResumeData() {
  // 核心数据状态
  const resumeData = reactive<ResumeInfo>({
    identity: JSON.parse(JSON.stringify(DEFAULT_IDENTITY)),
    sections: JSON.parse(JSON.stringify(DEFAULT_SECTIONS)),
  });

  // 自定义章节标题存储
  const customSectionTitles = ref<string[]>(resumeData.sections.map(() => ''));

  // --- Identity 操作 ---

  const updateIdentity = (key: keyof Identity, value: any) => {
    (resumeData.identity as any)[key] = value;
  };

  const addContact = () => {
    // 使用新数组赋值，确保触发 reactivity
    // 强制更新：先创建一个新引用，再赋值回去
    const currentContents = resumeData.identity.contents || [];
    resumeData.identity.contents = [...currentContents, EmptyContact()];
  };

  const removeContact = (index: number) => {
    if (
      Array.isArray(resumeData.identity.contents) &&
      index >= 0 &&
      index < resumeData.identity.contents.length
    ) {
       // 使用新数组赋值
       const newContents = [...resumeData.identity.contents];
       newContents.splice(index, 1);
       resumeData.identity.contents = newContents;
    }
  };

  // --- Section 操作 ---

  const addSection = () => {
    resumeData.sections.push(EmptySection());
    customSectionTitles.value.push('');
  };

  const removeSection = (index: number) => {
    if (index >= 0 && index < resumeData.sections.length) {
      resumeData.sections.splice(index, 1);
      customSectionTitles.value.splice(index, 1);
    }
  };

  const updateSectionTitle = (index: number, newTitle: string) => {
    if (resumeData.sections[index]) {
      resumeData.sections[index].title = newTitle;
    }
  };

  // --- Item 操作 ---

  const addItem = (sectionIndex: number) => {
    const section = resumeData.sections[sectionIndex];
    if (section) {
      if (!section.items) section.items = [];
      section.items.push(EmptyItem());
    }
  };

  const removeItem = (sectionIndex: number, itemIndex: number) => {
    const section = resumeData.sections[sectionIndex];
    if (section && section.items && itemIndex >= 0 && itemIndex < section.items.length) {
      section.items.splice(itemIndex, 1);
    }
  };

  // --- Content/Header 操作 (深层嵌套) ---

  const addHeader = (sectionIndex: number, itemIndex: number) => {
    const item = resumeData.sections[sectionIndex]?.items?.[itemIndex];
    if (item) {
      if (!item.headers) item.headers = [];
      item.headers.push('');
    }
  };

  const removeHeader = (sectionIndex: number, itemIndex: number, headerIndex: number) => {
    const headers = resumeData.sections[sectionIndex]?.items?.[itemIndex]?.headers;
    if (headers && headers.length > headerIndex) {
      headers.splice(headerIndex, 1);
    }
  };

  const addContentGroup = (sectionIndex: number, itemIndex: number) => {
    const item = resumeData.sections[sectionIndex]?.items?.[itemIndex];
    if (item) {
      if (!item.contents) item.contents = [];
      item.contents.push([['']]); // 新增一个组，包含一行一列
    }
  };

  const addContentRow = (sectionIndex: number, itemIndex: number, groupIndex: number) => {
    const group = resumeData.sections[sectionIndex]?.items?.[itemIndex]?.contents?.[groupIndex];
    if (group) {
      group.push(['']); // 新增一行
    }
  };

  const removeContentRow = (
    sectionIndex: number,
    itemIndex: number,
    groupIndex: number,
    rowIndex: number
  ) => {
    const group = resumeData.sections[sectionIndex]?.items?.[itemIndex]?.contents?.[groupIndex];
    if (group && group.length > rowIndex) {
      group.splice(rowIndex, 1);
    }
  };

  // --- 数据重置/加载 ---

  /**
   * 尝试应用模板的默认配置
   * 策略：仅当本地数据为空（或为默认占位符）时，才应用模板配置
   */
  const applyTemplateConfig = (config: { sections?: Section[]; identity?: Identity }) => {
    if (!config) return;

    // 1. 处理 Identity
    // 检查本地是否仅包含默认值或为空
    const isIdentityDefaultOrEmpty =
      (!resumeData.identity.name || resumeData.identity.name === DEFAULT_IDENTITY.name) &&
      (!resumeData.identity.contents || resumeData.identity.contents.length <= DEFAULT_IDENTITY.contents.length);

    if (isIdentityDefaultOrEmpty && config.identity) {
      // 深度合并或直接替换属性，保持 reactive 引用
      Object.assign(resumeData.identity, config.identity);
    }

    // 2. 处理 Sections
    // 如果本地没有章节，直接使用模板章节
    if (resumeData.sections.length === 0 && config.sections && config.sections.length > 0) {
      resumeData.sections.splice(0, resumeData.sections.length, ...config.sections);
      // 重置自定义标题数组
      customSectionTitles.value = resumeData.sections.map(() => '');
    }
  };

  /**
   * 强制重置为默认状态
   */
  const resetToDefault = () => {
    Object.assign(resumeData.identity, JSON.parse(JSON.stringify(DEFAULT_IDENTITY)));
    resumeData.sections.splice(0, resumeData.sections.length, ...JSON.parse(JSON.stringify(DEFAULT_SECTIONS)));
    customSectionTitles.value = resumeData.sections.map(() => '');
  };

  return {
    resumeData,
    customSectionTitles,
    // Identity
    updateIdentity,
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
    applyTemplateConfig,
    resetToDefault,
  };
}

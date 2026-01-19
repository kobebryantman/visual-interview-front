// 简历数据类型定义文件

export interface Contact {
  alt: string;
  text: string;
  link?: string;
}

export interface Identity {
  photoUrl?: string;
  name: string;
  note: string;
  contents: Contact[];
}

export interface SectionItem {
  headers?: string[];
  contents: string[][][];
}

export interface Section {
  title: string;
  items: SectionItem[];
}

export interface ResumeInfo {
  identity: Identity;
  sections: Section[];
}

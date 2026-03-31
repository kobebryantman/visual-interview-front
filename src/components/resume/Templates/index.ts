import type { Component } from 'vue'
import TemplateClassic from './TemplateClassic.vue'
import TemplateModern from './TemplateModern.vue'
import TemplateMinimal from './TemplateMinimal.vue'
import TemplateSidebar from './TemplateSidebar.vue'
import TemplateTimeline from './TemplateTimeline.vue'
import TemplateCard from './TemplateCard.vue'
import TemplateDark from './TemplateDark.vue'
import TemplateGradient from './TemplateGradient.vue'
import TemplateBold from './TemplateBold.vue'
import TemplateElegant from './TemplateElegant.vue'
import TemplateCreative from './TemplateCreative.vue'
import TemplateProfessional from './TemplateProfessional.vue'
import TemplateGeometric from './TemplateGeometric.vue'
import TemplateSplit from './TemplateSplit.vue'
import TemplateCircle from './TemplateCircle.vue'
import TemplateLine from './TemplateLine.vue'
import TemplateAccent from './TemplateAccent.vue'
import TemplateClean from './TemplateClean.vue'
import TemplateStylish from './TemplateStylish.vue'
import TemplateExecutive from './TemplateExecutive.vue'
import TemplateSoft from './TemplateSoft.vue'
import TemplateBlue from './TemplateBlue.vue'
import TemplateGreen from './TemplateGreen.vue'
import TemplatePurple from './TemplatePurple.vue'
import TemplateOrange from './TemplateOrange.vue'
import TemplateRed from './TemplateRed.vue'
import TemplateTeal from './TemplateTeal.vue'
import TemplatePink from './TemplatePink.vue'
import TemplateGold from './TemplateGold.vue'
import TemplateMonochrome from './TemplateMonochrome.vue'
import TemplateSimple from './TemplateSimple.vue'
import TemplateVibrant from './TemplateVibrant.vue'

export interface LocalTemplate {
  id: number
  name: string
  description: string
  component: Component
  /** 预览图 base64 或 url */
  thumbnail?: string
  /** 渐变字符串用于展示 */
  gradient?: string
}

export const localTemplates: LocalTemplate[] = [
  {
    id: 1,
    name: '经典模板',
    description: '简洁专业的经典排版',
    component: TemplateClassic,
    gradient: 'linear-gradient(135deg, #1a1a1a 0%, #333 100%)',
  },
  {
    id: 2,
    name: '现代模板',
    description: '渐变头部，现代风格',
    component: TemplateModern,
    gradient: 'linear-gradient(135deg, #2c3e50 0%, #3498db 100%)',
  },
  {
    id: 3,
    name: '极简模板',
    description: '极简风格，大量留白',
    component: TemplateMinimal,
    gradient: 'linear-gradient(135deg, #f5f5f5 0%, #fff 100%)',
  },
  {
    id: 4,
    name: '侧边栏模板',
    description: '左侧深色侧边栏设计',
    component: TemplateSidebar,
    gradient: 'linear-gradient(180deg, #2c3e50 0%, #1a252f 100%)',
  },
  {
    id: 5,
    name: '时间线模板',
    description: '时间线式布局',
    component: TemplateTimeline,
    gradient: 'linear-gradient(90deg, #e74c3c 0%, #f39c12 50%, #27ae60 100%)',
  },
  {
    id: 6,
    name: '卡片模板',
    description: '卡片网格布局',
    component: TemplateCard,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  {
    id: 7,
    name: '深色模板',
    description: '深色背景现代风格',
    component: TemplateDark,
    gradient: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
  },
  {
    id: 8,
    name: '渐变模板',
    description: '多彩渐变设计',
    component: TemplateGradient,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
  },
  {
    id: 9,
    name: '粗体模板',
    description: '粗体字标题设计',
    component: TemplateBold,
    gradient: 'linear-gradient(135deg, #111 0%, #2d2d2d 100%)',
  },
  {
    id: 10,
    name: '优雅模板',
    description: '优雅精致的排版',
    component: TemplateElegant,
    gradient: 'linear-gradient(180deg, #f9f9f9 0%, #fefefc 100%)',
  },
  {
    id: 11,
    name: '创意模板',
    description: '几何图形创意布局',
    component: TemplateCreative,
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  {
    id: 12,
    name: '专业模板',
    description: '专业商务风格',
    component: TemplateProfessional,
    gradient: 'linear-gradient(90deg, #0066cc 0%, #0052a3 100%)',
  },
  {
    id: 13,
    name: '几何模板',
    description: '几何图形装饰',
    component: TemplateGeometric,
    gradient: 'linear-gradient(135deg, #e8f4f8 0%, #f0e6ff 100%)',
  },
  {
    id: 14,
    name: '分栏模板',
    description: '双栏分栏布局',
    component: TemplateSplit,
    gradient: 'linear-gradient(90deg, #1a1a1a 0%, #2d2d2d 100%)',
  },
  {
    id: 15,
    name: '圆形模板',
    description: '圆形元素设计',
    component: TemplateCircle,
    gradient: 'linear-gradient(135deg, #2196f3 0%, #1976d2 100%)',
  },
  {
    id: 16,
    name: '线条模板',
    description: '线条分隔设计',
    component: TemplateLine,
    gradient: 'linear-gradient(180deg, #f5f5f5 0%, #fff 100%)',
  },
  {
    id: 17,
    name: '强调色块模板',
    description: '鲜艳强调色设计',
    component: TemplateAccent,
    gradient: 'linear-gradient(90deg, #ff5722 0%, #ff9800 50%, #ffc107 100%)',
  },
  {
    id: 18,
    name: '清新模板',
    description: '清新绿色调设计',
    component: TemplateClean,
    gradient: 'linear-gradient(180deg, #81c784 0%, #a5d6a7 100%)',
  },
  {
    id: 19,
    name: '时尚模板',
    description: '时尚多彩条纹',
    component: TemplateStylish,
    gradient: 'linear-gradient(90deg, #ff006e 0%, #8338ec 50%, #3a86ff 100%)',
  },
  {
    id: 20,
    name: 'Executive模板',
    description: '高管风格设计',
    component: TemplateExecutive,
    gradient: 'linear-gradient(180deg, #1a2e40 0%, #2d4a60 100%)',
  },
  {
    id: 21,
    name: '柔和模板',
    description: '柔和暖色调设计',
    component: TemplateSoft,
    gradient: 'linear-gradient(180deg, #fdf2e9 0%, #fefcf8 100%)',
  },
  {
    id: 22,
    name: '蓝色模板',
    description: '蓝色专业风格',
    component: TemplateBlue,
    gradient: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
  },
  {
    id: 23,
    name: '绿色模板',
    description: '绿色清新风格',
    component: TemplateGreen,
    gradient: 'linear-gradient(90deg, #2e7d32 0%, #4caf50 50%, #81c784 100%)',
  },
  {
    id: 24,
    name: '紫色模板',
    description: '紫色优雅风格',
    component: TemplatePurple,
    gradient: 'linear-gradient(135deg, #7b1fa2 0%, #9c27b0 50%, #ba68c8 100%)',
  },
  {
    id: 25,
    name: '橙色模板',
    description: '橙色活力风格',
    component: TemplateOrange,
    gradient: 'linear-gradient(135deg, #ff6f00 0%, #ff8f00 100%)',
  },
  {
    id: 26,
    name: '红色模板',
    description: '红色热烈风格',
    component: TemplateRed,
    gradient: 'linear-gradient(90deg, #c62828 0%, #e53935 50%, #ef5350 100%)',
  },
  {
    id: 27,
    name: '青色模板',
    description: '青色清爽风格',
    component: TemplateTeal,
    gradient: 'linear-gradient(135deg, #00897b 0%, #26a69a 100%)',
  },
  {
    id: 28,
    name: '粉色模板',
    description: '粉色温柔风格',
    component: TemplatePink,
    gradient: 'linear-gradient(90deg, #ec407a 0%, #f48fb1 100%)',
  },
  {
    id: 29,
    name: '金色模板',
    description: '金色高贵风格',
    component: TemplateGold,
    gradient: 'linear-gradient(90deg, #d4a017 0%, #ffd700 50%, #d4a017 100%)',
  },
  {
    id: 30,
    name: '黑白模板',
    description: '纯黑白经典风格',
    component: TemplateMonochrome,
    gradient: 'linear-gradient(180deg, #fff 0%, #f5f5f5 100%)',
  },
  {
    id: 31,
    name: '简约模板',
    description: '简约清晰排版',
    component: TemplateSimple,
    gradient: 'linear-gradient(180deg, #fafafa 0%, #fff 100%)',
  },
  {
    id: 32,
    name: '活力模板',
    description: '多彩活力风格',
    component: TemplateVibrant,
    gradient: 'linear-gradient(135deg, #ff6384 0%, #ff9f40 50%, #ffce56 100%)',
  },
]

export {
  TemplateClassic,
  TemplateModern,
  TemplateMinimal,
  TemplateSidebar,
  TemplateTimeline,
  TemplateCard,
  TemplateDark,
  TemplateGradient,
  TemplateBold,
  TemplateElegant,
  TemplateCreative,
  TemplateProfessional,
  TemplateGeometric,
  TemplateSplit,
  TemplateCircle,
  TemplateLine,
  TemplateAccent,
  TemplateClean,
  TemplateStylish,
  TemplateExecutive,
  TemplateSoft,
  TemplateBlue,
  TemplateGreen,
  TemplatePurple,
  TemplateOrange,
  TemplateRed,
  TemplateTeal,
  TemplatePink,
  TemplateGold,
  TemplateMonochrome,
  TemplateSimple,
  TemplateVibrant,
}

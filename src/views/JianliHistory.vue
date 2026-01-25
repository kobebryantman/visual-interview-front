<template>
  <div class="page-wrapper">
    <div class="resume-history-page">
      <div class="page-header">
        <h2 class="page-title">简历历史</h2>
        <p class="page-subtitle">查看和管理你创建的简历</p>
      </div>
      
      <div class="resume-container">
        <div v-if="loading" class="loading-container">
          <div class="loading-skeleton" v-for="i in 4" :key="i"></div>
        </div>
        <ResumeScrollerVue v-else-if="resumeList.length > 0" :list="resumeList" @click="handleClick" />
        <div v-else class="empty-state">
          <div class="empty-icon">📄</div>
          <h3>暂无简历</h3>
          <p>你还没有创建任何简历</p>
          <button class="create-button" @click="createResume">创建简历</button>
        </div>
      </div>
      <div class="pagination-container">
        <QuestionPagination :total="total" @page-change="onPageChange" />
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/api'
import QuestionPagination, { type PageRange } from '@/components/ShowQuestionsTitle.vue'
import { ResumeScrollerVue } from '@/components/index'
import { type ResumeItem } from '@/components/Resume/ResumePage/ResumeCard.vue'
import { api } from "@/utils/user"
const userStore = useUserStore()
const router = useRouter()
const info = ref<any>({})
const getJianliHistory = async () => {
  // const res = await api.get("/resumes/",{
  //   headers: {
  //     'Authorization': 'Bearer ' + localStorage.getItem('token')
  //   }
  // })
  // if (res.status === 200) {
  //   total.value = res.data.total
  // }
   info.value = {
  identity: {
    photoUrl: "",
    name: "zhd",
    note: "2025届",
    contents: [
      {
        alt: "意向",
        text: "人工智能工程师",
      },
      {
        alt: "本科",
        text: "安徽大学",
      },
      {
        alt: "专业",
        text: "计算机科学与技术",
      },
      {
        alt: "GitHub",
        text: "github.com/supine0703",
        link: "https://github.com/sne0703",
      },
      {
        alt: "WeChat",
        text: "zanelyn",
      },
      {
        alt: "Phone",
        text: "13759885",
      },
      {
        alt: "Email",
        text: "supine0703@outlook.com",
      },
    ],
    accessory:
      "<div style='display: flex; flex-direction: column; align-items: center;'><img src='/images/imlzl.cn.png' alt='QR:imlzl.cn' height='115px' /><b>主页：<a href='https://imlzl.cn' target='_blank'>imlzl.cn</a></b></div>",
  },
  sections: [
    {
      title: "个人优势",
      items: [
        {
          sentence: "；",
          colWeights: [0.18],
          contents: [
            [
              ["<b>项目经验</b>丰富"],
              [
                "累计代码量<b>160k+行</b>，其中对企业贡献代码量<b>80k+行</b>",
                "参与项目<b>约20个</b>",
                "大学期间主持过<b>2个省级大创</b>",
                "github<b>开源项目10余个</b>",
                "其中：<b>毕设</b>、<b>软件杯</b>、<b>实习和就业</b>期间的项目皆于<b>人工智能</b>相关",
                "毕设是<b>智慧教育</b>方向",
              ],
            ],
            [
              ["<b>学习能力</b>强"],
              [
                "<b>自学</b>并掌握了：<b>C++开发</b>、<b>Linux开发</b>、<b>人工智能应用开发</b>等",
                "通过项目<b>快速学习</b>并熟练掌握：<b>数据结构</b>、<b>设计模式</b>等",
                "在项目中反思并迭代和提升自己的能力",
              ],
            ],
            [
              ["<b>组织协作能力</b>强"],
              ["任职班长、<b>实验室负责人</b>，多次<b>带领团队</b>比赛获奖、<b>组织</b>开展项目等"],
            ],
          ],
        },
      ],
    },
    {
      title: "竞赛获奖",
      items: [
        {
          sentence: "",
          colWeights: [0.06, 0.15, 0.49, 0.13],
          contents: [
            [["2025 年"], ["'中国软件杯'大学生软件设计大赛"], ["国家级"], ["二等奖"]],
            [["2024 年"], ["安徽省机器人大赛单片机与嵌入式赛道"], ["省级"], ["一等奖"]],
            [["2024 年"], ["中国大学生计算机设计大赛省赛"], ["省级"], ["二等奖"]],
            [["2023 年"], ["安徽省大学生计算机博弈大赛"], ["省级"], ["二等奖"]],
            [["2023 年"], ["安徽省大数据与人工智能应用竞赛"], ["省级"], ["三等奖"]],
            [["2023 年"], ["第十四届蓝桥杯C/C++安徽赛区"], ["省级"], ["三等奖"]],
          ],
        },
      ],
    },
    {
      title: "技术栈",
      items: [
        {
          sentence: "",
          colWeights: [0.05, 0.12],
          contents: [
            [
              ["熟练掌握"],
              [
                "<b>Python 开发</b>：项目和工作中大量使用Python进行<b>深度学习</b>、<b>智能体</b>、<b>机器博弈</b>、<b>图像识别</b>、<b>数据清洗</b>、<b>服务后台</b>、<b>爬虫</b>等开发",
              ],
            ],
            [
              ["熟练掌握"],
              [
                "<b>人工智能应用开发</b>：工作中在<b>RK3588</b>上进行<b>边缘计算</b>（Python/C++）相关demo的开发；<b>竞赛</b>、<b>毕设</b>、<b>工作</b>中皆有<b>智能体</b>相关开发",
              ],
            ],
            [
              ["熟练掌握"],
              ["<b>C/C++、Qt、CMake</b>：在Windows/Linux开发十余个项目，累计代码<b>90k+行</b>"],
            ],
            [["熟悉"], ["<b>bash</b>、<b>SQL</b>、<b>前端开发</b>、<b>后台开发</b>等"]],
          ],
        },
      ],
    },
    {
      title: "就业经历",
      items: [
        {
          headers: ["江苏米物科技有限公司", "软件工程师", "2025.12 至今"],
          sentence: "<br />",
          colWeights: [0.04, 0.07],
          contents: [
            [["<b>方向</b>"], ["<b>企业级 AI 应用探索</b>；<b>知识管理平台</b>；<b>全栈研发</b>"]],
            [
              ["<b>职责</b>"],
              [
                "<b>1.</b> 作为公司新方向的主要成员，负责知识管理平台的<b>整体架构设计</b>与<b>全栈研发</b>",
                "<b>2.</b> 搭建文档处理、检索、问答等核心流程的<b>基础能力</b>，推动从 0 到 1 的工程化落地",
              ],
            ],
            [
              ["<b>成果</b>"],
              [
                "<b>1.</b> 主导公司首个<b>AI 知识库问答平台</b>的从零搭建，覆盖<b>文档解析 → 检索 → 问答</b>的完整链路",
                "<b>2.</b> 建立<b>统一的文档处理与知识管理基础设施</b>，支持后续多个业务方向的扩展与复用",
                "<b>3.</b> 作为核心研发成员，交付<b>可落地、可演示、可扩展</b>的 AI 应用原型，为公司新业务探索提供技术底座",
              ],
            ],
          ],
        },
      ],
    },
    {
      title: "实习经历",
      items: [
        {
          headers: ["科大讯飞（合肥总部）", "助理嵌入式软件开发工程师", "2024.10 - 2025.04"],
          sentence: "<br />",
          colWeights: [0.04, 0.07],
          contents: [
            [["$JSON.resources.svg.Rhombus"], ["<b>方向</b>"], ["<b>硬件AI</b>；<b>智慧教育</b>"]],
            [
              ["<b>职责</b>"],
              [
                "<b>1.</b> 整合<b>rknn_model_zoo</b>，封装<b>RK3588/RK3566</b>的边缘计算演示库，增强AI推理能力",
                "<b>2.</b> 设计并优化<b>AIoT</b>实验箱演示程序的架构，将项目从<b>QMake</b>重构为<b>CMake</b>优化依赖处理",
                "<b>3.</b> 开发<b>厂测</b>程序（基于<b>STM32</b>的<b>11个模块</b>），优化通信协议，提高<b>上位机</b>控制的稳定性",
              ],
            ],
            [
              ["<b>成果</b>"],
              [
                "<b>1.</b> 代码提交<b>170+次</b>，累计贡献<b>50k+行</b>，主导<b>27个</b>功能模块开发，实现架构优化",
                "<b>2.</b> 将原本20余个模块插件化，支持<b>增量开发</b>，优化系统<b>解耦</b>，并独立拆分<b>5个库</b>",
                "<b>3.</b> 设计并实现<b>插件热加载</b>、<b>串口热插拔</b>、<b>嵌入式软键盘</b>及<b>串口助手</b>等，横向丰富程序生态",
              ],
            ],
          ],
        },
        {
          headers: ["安徽农业大学研究生实验室", "成员→本科团队负责人", "2022.07 - 2024.12"],
          sentence: "<br />",
          colWeights: [0.04, 0.07],
          contents: [
            [
              ["<b>职责</b>"],
              [
                "<b>1.</b> 负责实验室“<b>AI</b>”方向的探索与开拓、“<b>C++开发</b>”相关项目的申报、开发、维护归档",
                "<b>2.</b> 负责本科团队的管理，负责<b>机器人大赛</b>和<b>计算机博弈大</b>赛的培训和带队",
              ],
            ],
            [
              ["<b>成果</b>"],
              [
                "<b>1.</b> 申报并结题<b>2个省级大创</b>项目；指导过<b>4个</b>大创项目；指导多个队伍在竞赛中获得省奖",
                "<b>2.</b> 开发完成并归档了<b>4个万行级</b>的项目，累计贡献<b>50k+行</b>代码",
              ],
            ],
          ],
        },
      ],
    },
    {
      title: "项目经历",
      items: [
        {
          headers: ["企业知识库问答平台", "2025.12 至今"],
          sentence: "<br />",
          colWeights: [0.04, 0.08, 0.88],
          contents: [
            [
              ["<b>介绍</b>"],
              [
                "系统基于<b>RAG（检索增强生成）</b>架构构建，采用<b>Vue</b>实现Web前端，<b>FastAPI</b>提供后台服务，通过<b>向量数据库</b>与<b>大模型</b>协同，实现企业知识库的智能检索与问答",
              ],
            ],
            [
              ["<b>技术</b>"],
              [
                "<b>RAG 检索增强生成</b>；<b>FastAPI</b>；<b>Vue</b>；<b>大模型应用</b>；<b>智能体</b>；<b>向量数据库</b>",
              ],
            ],
            [
              ["<b>难点</b>"],
              [
                "<b>1.</b> 将<b>PDF</b>文档解析为<b>Markdown</b>格式，处理复杂排版、表格、公式，并为文档中的<b>图片</b>设计多种处理策略（如多模态模型联合输入、图片先解释后嵌入）",
                "<b>2.</b> 设计并实现<b>Chunking 算法</b>，在语义完整性、检索粒度之间平衡，提升<b>RAG</b>检索效果",
                "<b>3.</b> 构建 <b>RAG Prompt</b> 流程，包含上下文注入、引用格式等，减少幻觉并提升回答质量",
                "<b>4.</b> 完成<b>前端</b>与<b>后端</b>开发，实现文档上传、解析、向量化、检索、问答的完整链路",
              ],
            ],
          ],
        },
        {
          headers: ["高校学生模拟面试智能体系统", "2025.03 - 2025.06"],
          sentence: "<br />",
          colWeights: [0.04, 0.08, 0.88],
          contents: [
            [
              ["<b>介绍</b>"],
              [
                "面向高校IT学生的<b>AI模拟面试系统</b>，基于<b>大模型智能体</b>实现多轮对话、岗位定制化提问、情绪与表情分析，构建真实面试场景的<b>多模态智能面试平台</b>",
              ],
            ],
            [
              ["<b>技术</b>"],
              [
                "<b>智能体</b>；<b>多模态分析（语音/表情）</b>；<b>个性化提问链路</b>；<b>Vue3</b>；<b>Flask</b>",
              ],
            ],
            [
              ["<b>难点</b>"],
              [
                "<b>1.</b> 基于<b>大模型智能体</b>实现岗位定制化提问链路，结合简历解析生成个性化追问",
                "<b>2.</b> 构建<b>多模态面试交互</b>，融合文本、语音、视频，实现实时语音转写与情绪/表情识别",
                "<b>3.</b> 设计<b>多维度智能评价体系</b>，从内容、表达、情绪等维度生成综合评分与改进建议",
                "<b>4.</b> 完成前端、后端与 AI 服务的<b>全链路集成</b>，实现面试流程、题库与评价模块的完整闭环",
              ],
            ],
          ],
        },
        {
          headers: ["基于大模型智能体的教学辅助系统", "2025.01 - 2025.05"],
          sentence: "<br />",
          colWeights: [0.04, 0.08, 0.88],
          contents: [
            [
              ["<b>介绍</b>"],
              [
                "设计并实现一个基于<b>多智能体</b>的大模型教学辅助系统，支持<b>语音交互</b>、<b>试卷生成</b>、<b>PPT生成</b>、<b>思维导图</b>与<b>Mermaid图</b>等教学内容自动化生产",
              ],
            ],
            [
              ["<b>技术</b>"],
              [
                "<b>多智能体协作</b>；<b>语音唤醒</b>；<b>流式对话</b>；<b>Web 前端</b>；<b>Flask 服务端</b>",
              ],
            ],
            [
              ["<b>难点</b>"],
              [
                "<b>1.</b> 构建以<b>语音导航智能体</b>为核心的多智能体协作机制，实现任务解析与自动调度",
                "<b>2.</b> 设计<b>语音对话流式三缓冲算法</b>，解决大模型实时对话中的并发与延迟问题",
                "<b>3.</b> 实现<b>多模态内容生成</b>（试卷、PPT、思维导图、Mermaid 图）的智能化工作流",
                "<b>4.</b> 完成语音唤醒、Web 前端与服务端的<b>全链路 AI 系统</b>开发",
              ],
            ],
          ],
        },
      ],
    },
  ],
};
}
getJianliHistory()
const resumeList = ref<ResumeItem[]>([])
const loading = ref<boolean>(false)

const handleClick = (item: ResumeItem) => {
  router.push({
    path: '/resume/control',
    query: {
      id: item.id,
    }
  })
}

const createResume = () => {
  // 导航到创建简历页面
  router.push('/resume/generater');
};
// 假总条数（后续换成真实接口返回）
const total = ref<number>(127)

// 当前区间
const range = ref<PageRange>({ start: 1, end: 20 })

// 翻页事件
function onPageChange(newRange: PageRange) {
  range.value = newRange
  console.log('[父组件] 需要拉取区间：', newRange)
  // TODO: 这里调用后端接口 /questions/range?start=xxx&end=xxx
}

const getResumeList = async () => {
  loading.value = true;
  try {
    const res = await api.get("/resumes/",{
      headers: { Authorization: "Bearer " + userStore.token },
      params: {
        page: range.value.start,
        limit: range.value.end - range.value.start + 1,
      }
    })
    if (res.status === 200) {
      resumeList.value = res.data
    } else {
      resumeList.value = []
    }
  } catch (error) {
    console.error('Failed to fetch resume list:', error);
    resumeList.value = []
  } finally {
    loading.value = false;
  }
  console.log(resumeList.value);
}
getResumeList()
</script>


<style scoped>
.page-wrapper {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  box-sizing: border-box;
  background: linear-gradient(180deg, #fafbfc 0%, #f0f2f5 100%);
}

.resume-history-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 32px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.page-header {
  text-align: center;
  margin-bottom: 40px;
}

.page-title {
  font-size: 32px;
  font-weight: 700;
  color: #000000;
  margin: 0 0 12px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.page-subtitle {
  font-size: 15px;
  color: #6b7280;
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.resume-container {
  flex: 1;
  overflow: auto;
  margin-bottom: 32px;
}

.loading-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px 0;
}

.loading-skeleton {
  height: 200px;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 12px;
  animation: pulse 1.5s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}

.empty-state {
  min-height: 400px;
  background: rgba(0, 0, 0, 0.02);
  border: 2px dashed rgba(0, 0, 0, 0.06);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px;
  text-align: center;
  transition: all 0.3s ease;
}

.empty-state:hover {
  background: rgba(0, 0, 0, 0.03);
  border-color: rgba(0, 0, 0, 0.1);
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 24px;
  opacity: 0.5;
}

.empty-state h3 {
  font-size: 20px;
  font-weight: 600;
  color: #374151;
  margin: 0 0 12px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.empty-state p {
  font-size: 15px;
  color: #6b7280;
  margin: 0 0 24px 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.create-button {
  padding: 12px 24px;
  background: rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
}

.create-button:hover {
  background: rgba(0, 0, 0, 0.12);
  border-color: rgba(0, 0, 0, 0.2);
}

.pagination-container {
  height: 60px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: rgba(255, 255, 255, 0.8);
  border-top: 1px solid rgba(0, 0, 0, 0.04);
  padding-top: 16px;
}

/* 浮动网格 */
.float-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.float-card {
  width: 180px;
  background: #fff;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,.1);
}
.cover {
  width: 100%;
  height: 101px;
  object-fit: cover;
}
.title {
  padding: 6px 8px;
  font-size: 13px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

@media (max-width: 768px) {
  .resume-history-page {
    padding: 32px 16px;
  }

  .page-title {
    font-size: 28px;
  }

  .empty-state {
    min-height: 300px;
    padding: 32px;
  }

  .empty-icon {
    font-size: 48px;
  }

  .empty-state h3 {
    font-size: 18px;
  }

  .loading-skeleton {
    height: 160px;
  }
}
</style>
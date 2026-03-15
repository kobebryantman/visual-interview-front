<template>
  <div class="info-push-wrapper">
    <el-carousel trigger="click" height="300px" indicator-position="none" :interval="5000" arrow="hover">
      <el-carousel-item v-for="(info, index) in infos" :key="index">
        <div class="info-push-card" @click="goToLink(info)">
          <div class="image-container">
            <img :src="info.image" :alt="info.title" class="info-image" />
            <div class="overlay">
              <span class="read-more">阅读全文 →</span>
            </div>
          </div>
          <div class="info-content">
            <div class="info-tag" :class="getTagClass(info.tag)">{{ info.tag }}</div>
            <h4 class="info-title">{{ info.title }}</h4>
            <p class="info-desc">{{ info.desc }}</p>
          </div>
        </div>
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

interface InfoItem {
  image: string
  title: string
  desc: string
  link: string
  tag: string
}

const infos = ref<InfoItem[]>([
  {
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: '2025年大厂面试趋势深度解析',
    desc: '掌握最新AI辅助面试技巧，提升Offer成功率',
    link: 'https://github.com/Yidadaa/ChatGPT-Next-Web',
    tag: '推荐'
  },
  {
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'AI模拟面试实战演练',
    desc: '沉浸式模拟真实面试场景，实时反馈表现，提升你的面试自信心',
    link: '/ai-interview/deepmock',
    tag: '新功能'
  },
  {
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: '简历优化黄金法则',
    desc: '让你的简历在海量投递中脱颖而出的秘籍，HR看了都说好',
    link: '/resume/generator',
    tag: '热门'
  },
  {
    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: '2025春招提前批启动，大厂缩招背景下的突围策略',
    desc: '各大互联网公司春招提前批陆续开启，HC紧缩，如何抓住黄金窗口期？',
    link: 'https://www.nowcoder.com/', // 示例链接
    tag: '资讯'
  },
  {
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: 'AI面试官上岗率超70%，求职者如何应对？',
    desc: '数据显示，超过七成企业在初筛阶段引入AI面试，解析AI评分逻辑与高分技巧。',
    link: '/ai-interview/deepmock',
    tag: '趋势'
  },
  {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    title: '2024年后端开发薪资报告出炉',
    desc: '最新薪资数据显示，Golang与Rust开发薪资涨幅明显，Java稳中有降。',
    link: 'https://juejin.cn/', // 示例链接
    tag: '报告'
  }
])

const goToLink = (info: InfoItem) => {
  if (info.link.startsWith('http')) {
    window.open(info.link, '_blank')
  } else {
    router.push(info.link)
  }
}

const getTagClass = (tag: string) => {
  switch (tag) {
    case '推荐': return 'tag-recommend'
    case '新功能': return 'tag-new'
    case '热门': return 'tag-hot'
    case '资讯': return 'tag-news'
    case '趋势': return 'tag-trend'
    case '报告': return 'tag-report'
    default: return 'tag-default'
  }
}
</script>

<style scoped>
.info-push-wrapper {
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
  border: 1px solid #f4f4f5;
  background: #fff;
}

/* Override Element Plus Carousel styles if needed */
:deep(.el-carousel__container) {
  height: 300px;
}

.info-push-card {
  height: 100%;
  background: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.image-container {
  position: relative;
  width: 100%;
  height: 160px;
  flex-shrink: 0;
  overflow: hidden;
}

.info-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.info-push-card:hover .info-image {
  transform: scale(1.05);
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.info-push-card:hover .overlay {
  opacity: 1;
}

.read-more {
  color: white;
  font-weight: 600;
  font-size: 14px;
  padding: 8px 16px;
  border: 1px solid rgba(255,255,255,0.8);
  border-radius: 20px;
  backdrop-filter: blur(4px);
}

.info-content {
  padding: 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.info-tag {
  display: inline-block;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 4px;
  margin-bottom: 8px;
  font-weight: 500;
  align-self: flex-start;
}

.tag-recommend {
  color: #ef4444;
  background: #fef2f2;
}

.tag-new {
  color: #3b82f6;
  background: #eff6ff;
}

.tag-hot {
  color: #f59e0b;
  background: #fffbeb;
}

.tag-news {
  color: #10b981;
  background: #ecfdf5;
}

.tag-trend {
  color: #8b5cf6;
  background: #f5f3ff;
}

.tag-report {
  color: #0ea5e9;
  background: #f0f9ff;
}

.tag-default {
  color: #71717a;
  background: #f4f4f5;
}

.info-title {
  font-size: 16px;
  font-weight: 600;
  color: #18181b;
  margin: 0 0 8px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.info-desc {
  font-size: 13px;
  color: #71717a;
  margin: 0;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

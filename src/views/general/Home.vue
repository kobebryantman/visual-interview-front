<template>
  <div class="landing" ref="landingRef">
    <NavigationBarVue />

    <!-- Scroll Progress Indicator -->
    <div class="scroll-progress" :style="{ width: scrollProgress + '%' }"></div>

    <!-- Hero Section -->
    <section class="hero" ref="heroRef">
      <!-- Particle Canvas -->
      <canvas ref="particleCanvas" class="particle-canvas"></canvas>

      <!-- Background Gradient Mesh -->
      <div class="hero-bg">
        <div class="mesh-gradient"></div>
        <div class="hero-glow hero-glow-1"></div>
        <div class="hero-glow hero-glow-2"></div>
      </div>

      <div class="hero-content">
        <h1 class="headline">
          <span class="headline-gradient">掌握面试主动权</span>
        </h1>

        <p class="subhead">
          AI 驱动的面试准备平台 · 沉浸式模拟面试 · 智能简历生成 · 真实面试预约<br>
          一站式解决你的求职面试需求
        </p>

        <div class="actions">
          <button class="btn-primary" @click="router.push('/ai-interview/deepmock')">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            开始面试
          </button>
          <button class="btn-secondary" @click="router.push('/resume/templates')">
            浏览简历模板
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        <!-- Stats -->
        <div class="stats">
          <div class="stat-item" v-for="(s, i) in stats" :key="i">
            <div class="stat-num">{{ s.value }}</div>
            <div class="stat-label">{{ s.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Grid Background for other sections -->
    <div class="section-grid-bg" ref="gridBgRef"></div>

    <!-- Social Proof Bar -->
    <section class="social-proof" data-animate="fade-up">
      <div class="proof-track">
        <div class="proof-item" v-for="item in socialProofItems" :key="item">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 6L9 17l-5-5"/>
          </svg>
          {{ item }}
        </div>
      </div>
    </section>

    <!-- Workflow Section: 左右分栏 + 标签切换 (参考 Dify) -->
    <section class="workflow" id="workflow" ref="workflowRef">
      <div class="workflow-grid">
        <!-- 左侧：标签导航 -->
        <div class="workflow-nav">
          <div class="section-badge" data-animate="fade-in">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
            快速上手
          </div>
          <h2 class="section-title" data-animate="fade-up">
            简单三步，<br>
            <span class="gradient-text">完成面试准备</span>
          </h2>
          <p class="section-desc" data-animate="fade-up" data-delay="0.1">选择模板生成简历，选择面试类型开始模拟，轻松备战。</p>

          <div class="tabs">
            <div
              v-for="(tab, i) in workflowTabs"
              :key="i"
              class="tab-item"
              :class="{ active: activeTab === i }"
              @click="activeTab = i"
            >
              <div class="tab-icon" :class="tab.color">
                <component :is="tab.icon" />
              </div>
              <div class="tab-content">
                <h4>{{ tab.title }}</h4>
                <p>{{ tab.desc }}</p>
              </div>
            </div>
          </div>

          <button class="btn-large magnetic" @click="router.push('/ai-interview/deepmock')" data-animate="fade-up" data-delay="0.3">
            开始使用
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        <!-- 右侧：可视化展示 -->
        <div class="workflow-preview" data-animate="fade-in" data-delay="0.2">
          <div
            ref="previewCardRef"
            class="preview-card"
          >
            <div class="card-header">
              <div class="dots">
                <span></span><span></span><span></span>
              </div>
              <span class="title">{{ workflowTabs[activeTab]?.title }}</span>
              <div class="card-actions">
                <div class="action-dot"></div>
              </div>
            </div>
            <div class="card-body">
              <!-- 动态内容根据 activeTab 变化 -->
              <div class="flow-visual" v-if="activeTab === 0">
                <div class="flow-connector">
                  <svg viewBox="0 0 400 100" class="connector-svg">
                    <path d="M0,50 Q100,20 200,50 T400,50" fill="none" stroke="var(--blue)" stroke-width="2" stroke-dasharray="5,5">
                      <animate attributeName="stroke-dashoffset" from="0" to="-20" dur="1s" repeatCount="indefinite"/>
                    </path>
                  </svg>
                </div>
                <div class="flow-nodes">
                  <div class="flow-node" v-for="(node, n) in flowNodes" :key="n" :style="{ '--delay': n * 0.15 + 's' }" :class="'node-' + n">
                    <div class="node-icon-wrapper">
                      <span class="node-emoji">{{ node.emoji }}</span>
                    </div>
                    <div class="node-label">{{ node.label }}</div>
                    <div class="node-connector" v-if="n < flowNodes.length - 1">
                      <svg width="40" height="20" viewBox="0 0 40 20">
                        <path d="M0,10 L30,10 L35,5 M30,10 L35,15" stroke="var(--border)" stroke-width="2" fill="none"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              <div class="code-preview" v-else-if="activeTab === 1">
                <div class="code-window">
                  <div class="code-header">
                    <div class="ch-dot red"></div>
                    <div class="ch-dot yellow"></div>
                    <div class="ch-dot green"></div>
                    <span class="ch-title">ai_analyzer.js</span>
                  </div>
                  <div class="code-content">
                    <div class="code-line" v-for="(line, i) in codeSnippet" :key="i">
                      <span class="line-num">{{ i + 1 }}</span>
                      <span class="line-content" :class="line.type">{{ line.text }}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="chart-preview" v-else>
                <div class="chart-container">
                  <div class="chart-bars">
                    <div class="bar-item" v-for="(bar, n) in chartData" :key="n" :style="{ '--delay': n * 0.1 + 's' }">
                      <div class="bar-fill" :style="{ height: bar.value + '%', '--color': bar.color }">
                        <span class="bar-tooltip">{{ bar.label }}</span>
                      </div>
                      <span class="bar-label">{{ bar.label }}</span>
                    </div>
                  </div>
                  <div class="chart-trend">
                    <svg viewBox="0 0 200 60" class="trend-line">
                      <path :d="trendPath" fill="none" stroke="var(--blue)" stroke-width="2"/>
                      <circle cx="180" cy="15" r="4" fill="var(--blue)"/>
                    </svg>
                    <span class="trend-label">+23% 提升</span>
                  </div>
                </div>
              </div>

              <!-- Tab Status Bar -->
              <div class="tab-status-bar">
                <div class="status-item" :class="{ active: activeTab === 0 }">
                  <div class="pulse-dot"></div>
                  <span>AI 分析中...</span>
                </div>
                <div class="status-item" :class="{ active: activeTab === 1 }">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                  <span>代码已优化</span>
                </div>
                <div class="status-item" :class="{ active: activeTab === 2 }">
                  <span>📈</span>
                  <span>数据已更新</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Grid: 6 宫格特性展示 -->
    <section class="features-grid" id="features" ref="featuresRef">
      <div class="section-header">
        <div class="section-badge" data-animate="fade-in">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          核心功能
        </div>
        <h2 data-animate="fade-up">核心功能<span class="gradient-text">一站式服务</span></h2>
        <p data-animate="fade-up" data-delay="0.1">从简历准备到面试实战，全方位提升求职竞争力</p>
      </div>

      <div class="grid">
        <div
          class="feature-item"
          v-for="(feature, i) in features"
          :key="i"
          :class="{ 'in-view': visibleFeatures.has(i) }"
          :style="{ '--delay': i * 0.1 + 's' }"
          @mouseenter="handleFeatureHover"
          @click="openFeatureModal(feature)"
          data-animate="card-in"
        >
          <div class="feature-inner">
            <div class="feature-icon" :class="feature.color">
              <component :is="feature.icon" />
            </div>
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.desc }}</p>
            <div class="feature-tags">
              <span class="tag" v-for="tag in feature.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
          <div class="feature-hover-bg"></div>
          <div class="feature-border"></div>
        </div>
      </div>

      <!-- Feature highlight banner -->
      <div class="feature-banner" data-animate="fade-up">
        <div class="banner-content">
          <div class="banner-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div class="banner-text">
            <h3>立即开始体验</h3>
            <p>免费使用所有功能，开启面试准备</p>
          </div>
          <button class="banner-btn magnetic" @click="router.push('/ai-interview/deepmock')">
            立即体验
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
        <div class="banner-glow"></div>
      </div>
    </section>

    <section class="product-matrix" id="pricing">
      <div class="matrix-header">
        <div class="section-badge" data-animate="fade-in">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <line x1="3" y1="9" x2="21" y2="9"/>
            <line x1="9" y1="21" x2="9" y2="9"/>
          </svg>
          功能矩阵
        </div>
        <h2 data-animate="fade-up">平台功能总览：<span class="gradient-text">从简历到面试全覆盖</span></h2>
        <p data-animate="fade-up" data-delay="0.1">提供完整的面试准备工具，覆盖求职全流程。</p>
      </div>
      <div class="matrix-grid">
        <article
          v-for="(item, i) in productModules"
          :key="item.title"
          class="module-card"
          :class="{ 'in-view': visibleModules.has(i), 'expanded': expandedModule === i }"
          :style="{ '--delay': i * 0.08 + 's' }"
          data-animate="card-in"
        >
          <!-- 常规卡片模式 -->
          <template v-if="expandedModule !== i">
            <div class="module-icon-wrapper">
              <span class="module-icon">{{ item.icon || '📦' }}</span>
            </div>
            <span class="module-tag">{{ item.tag }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <div class="module-footer" @click.stop="toggleModuleExpand(i, item.route)">
              <span class="module-arrow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
              <span class="module-hint">点击{{ item.route === '/interview/room-manager' ? '体验' : '访问' }}</span>
            </div>
            <div class="module-shine"></div>
          </template>

          <!-- 面试预约展开模式 -->
          <template v-else-if="item.route === '/interview/room-manager'">
            <div class="module-expanded-header">
              <h3>面试预约</h3>
              <button class="close-btn" @click.stop="expandedModule = -1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div class="room-preview">
              <div class="preview-tabs">
                <span class="preview-tab active">创建房间</span>
                <span class="preview-tab">加入房间</span>
              </div>
              <div class="preview-form">
                <div class="preview-input">
                  <span class="preview-label">房间号</span>
                  <span class="preview-field">请输入房间号</span>
                </div>
                <div class="preview-input">
                  <span class="preview-label">密码</span>
                  <span class="preview-field">可选</span>
                </div>
                <div class="preview-btn">创建 / 加入</div>
              </div>
            </div>
          </template>
        </article>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="stats-section" data-animate="fade-up">
      <div class="stats-grid">
        <div class="big-stat" v-for="(stat, i) in bigStats" :key="i">
          <div class="big-stat-num">
            <span class="counter" :data-target="stat.value" :data-suffix="stat.suffix">0</span>
          </div>
          <div class="big-stat-label">{{ stat.label }}</div>
          <div class="big-stat-desc">{{ stat.desc }}</div>
        </div>
      </div>
    </section>

    <section class="learning-path">
      <div class="path-header">
        <div class="section-badge" data-animate="fade-in">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          学习路径
        </div>
        <h2 data-animate="fade-up">推荐学习路径</h2>
        <p data-animate="fade-up" data-delay="0.1">按"诊断 → 训练 → 优化 → 冲刺"逐步提升面试通过率。</p>
      </div>
      <div class="path-track">
        <div class="path-progress">
          <div class="progress-line">
            <div class="progress-fill" :style="{ width: ((activeRoadmap + 1) / learningRoadmap.length * 100) + '%' }"></div>
          </div>
        </div>
        <div
          class="path-step"
          v-for="(step, i) in learningRoadmap"
          :key="step.phase"
          :class="{ active: activeRoadmap === i, completed: activeRoadmap > i }"
          @mouseenter="activeRoadmap = i"
        >
          <div class="step-number">{{ i + 1 }}</div>
          <div class="phase">{{ step.phase }}</div>
          <h4>{{ step.title }}</h4>
          <p>{{ step.desc }}</p>
          <div class="step-connector" v-if="i < learningRoadmap.length - 1">
            <svg class="arrow-svg" width="70" height="24" viewBox="0 0 70 24" :style="{ '--arrow-delay': i * 0.8 + 's' }">
              <defs>
                <linearGradient :id="'arrow-grad-' + i" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#2563eb" stop-opacity="0.3"/>
                  <stop offset="50%" stop-color="#2563eb" stop-opacity="1"/>
                  <stop offset="100%" stop-color="#7c3aed" stop-opacity="0.3"/>
                </linearGradient>
              </defs>
              <!-- Arrow tail line -->
              <line class="arrow-line" x1="0" y1="12" x2="48" y2="12" :stroke="'url(#arrow-grad-' + i + ')'" stroke-width="4" stroke-linecap="round"/>
              <!-- Solid arrow head -->
              <polygon class="arrow-head" :points="'48,4 68,12 48,20'" :fill="'url(#arrow-grad-' + i + ')'"/>
            </svg>
          </div>
        </div>
      </div>
    </section>

    <!-- Integration: Logo 墙 + 连接动画 -->
    <section class="integration">
      <div class="integration-content">
        <h2>支持<span class="text-blue">多种格式</span></h2>
        <p>简历支持 PDF、Word 等主流格式导出</p>
      </div>
      <div class="logo-wall">
        <div class="logo-track" v-for="n in 3" :key="n" :class="'track-' + n">
          <div class="tech-logo" v-for="tech in technologies" :key="tech">
            {{ tech }}
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials: 用户评价轮播 -->
    <section class="testimonials" @mouseenter="testimonialPaused = true" @mouseleave="testimonialPaused = false">
      <div class="testimonial-header">
        <div class="section-badge" data-animate="fade-in">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          用户评价
        </div>
        <h2 data-animate="fade-up">用户<span class="gradient-text">真实评价</span></h2>
        <div class="nav-arrows">
          <button class="arrow magnetic" @click="prevTestimonial">←</button>
          <button class="arrow magnetic" @click="nextTestimonial">→</button>
        </div>
      </div>
      <div class="testimonial-container">
        <div class="testimonial-track" :style="{ transform: `translateX(-${activeTestimonial * 100}%)` }">
          <div class="testimonial-card" v-for="(t, i) in testimonials" :key="i" data-animate="fade-in">
            <div class="quote-mark">"</div>
            <div class="quote">{{ t.quote }}</div>
            <div class="quote-mark closing">"</div>
            <div class="author">
              <img :src="t.avatar" alt="" class="author-avatar">
              <div class="author-info">
                <div class="name">{{ t.name }}</div>
                <div class="role">{{ t.role }}</div>
              </div>
              <div class="author-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                  <polyline points="22 4 12 14.01 9 11.01"/>
                </svg>
                已验证
              </div>
            </div>
            <div class="testimonial-stats">
              <div class="t-stat">
                <span class="t-stat-num">{{ t.stats.offers }}</span>
                <span class="t-stat-label">Offer</span>
              </div>
              <div class="t-stat">
                <span class="t-stat-num">{{ t.stats.rating }}</span>
                <span class="t-stat-label">评分</span>
              </div>
            </div>
          </div>
        </div>
        <div class="testimonial-dots">
          <button
            v-for="(_, i) in testimonials"
            :key="i"
            :class="{ active: activeTestimonial === i }"
            @click="activeTestimonial = i"
          ></button>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="faq-section" data-animate="fade-up">
      <div class="faq-container">
        <div class="faq-header">
          <div class="section-badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            常见问题
          </div>
          <h2>常见问题<span class="gradient-text">快速解答</span></h2>
        </div>
        <div class="faq-list">
          <div
            class="faq-item"
            v-for="(item, i) in faqs"
            :key="i"
            :class="{ open: openFaq === i }"
            @click="openFaq = openFaq === i ? -1 : i"
          >
            <div class="faq-question">
              <span>{{ item.q }}</span>
              <svg class="faq-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </div>
            <div class="faq-answer">
              <p>{{ item.a }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-final">
      <div class="cta-content">
        <h2>准备好开始<br><span class="text-blue">面试准备</span>了吗？</h2>
        <p>免费开始使用，体验专业面试服务</p>
        <button class="btn-cta magnetic" @click="openModal('final')">
          免费开始使用
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </button>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-grid">
        <div class="footer-brand">
          <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#000"/>
            <path d="M10 16h12M16 10v12" stroke="#dbeafe" stroke-width="2"/>
          </svg>
          <div>
            <div class="brand-name">Virtual Interview</div>
            <div class="brand-desc">专业面试准备平台</div>
          </div>
        </div>
        <div class="footer-links">
          <div class="link-col">
            <h4>产品</h4>
            <a href="#">模拟面试</a>
            <a href="#">简历工具</a>
            <a href="#">题库</a>
          </div>
          <div class="link-col">
            <h4>资源</h4>
            <a href="#">文档</a>
            <a href="#">博客</a>
            <a href="#">更新日志</a>
          </div>
        </div>
      </div>
    </footer>

    <!-- Unique Modal System: 全屏毛玻璃弹窗 -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="modalOpen" class="modal-overlay" @click="closeModal">
          <div class="modal-backdrop"></div>
          <div class="modal-container" @click.stop>
            <!-- 关闭按钮 -->
            <button class="modal-close magnetic" @click="closeModal">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>

            <!-- 弹窗内容 -->
            <div class="modal-content">
              <!-- 左侧：插图/动画 -->
              <div class="modal-visual">
                <div class="visual-placeholder" :class="modalType">
                  <div class="floating-shapes">
                    <div class="shape s1"></div>
                    <div class="shape s2"></div>
                    <div class="shape s3"></div>
                  </div>
                </div>
              </div>

              <!-- 右侧：内容 -->
              <div class="modal-info">
                <div class="modal-badge" v-if="modalType === 'update'">最新更新</div>
                <h2 class="modal-title">{{ modalTitle }}</h2>
                <p class="modal-desc">{{ modalDesc }}</p>
                
                <!-- 动态表单 -->
                <div class="modal-form" v-if="modalType === 'interview' || modalType === 'demo'">
                  <div class="form-group">
                    <label>选择岗位方向</label>
                    <div class="role-selector">
                      <button 
                        v-for="role in ['前端', '后端', '算法', '产品']" 
                        :key="role"
                        class="role-btn"
                        :class="{ active: selectedRole === role }"
                        @click="selectedRole = role"
                      >
                        {{ role }}
                      </button>
                    </div>
                  </div>
                  <button class="btn-submit magnetic" @click="submitModal">
                    立即开始
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </button>
                </div>

                <!-- 功能列表 -->
                <div class="modal-features" v-else>
                  <div class="feature-row" v-for="n in 3" :key="n">
                    <div class="check-icon">✓</div>
                    <span>特性功能展示 {{ n }}</span>
                  </div>
                  <button class="btn-submit magnetic" @click="closeModal">
                    开始使用
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed, h, watch } from 'vue'
import { useRouter } from 'vue-router'
import NavigationBarVue from '@/components/layout/NavigationBar.vue'

// Icons
const WorkflowIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' })
])
const AIIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('path', { d: 'M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z' }),
  h('path', { d: 'M19 10v2a7 7 0 0 1-14 0v-2' })
])
const ChartIcon = () => h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2 }, [
  h('line', { x1: '18', y1: '20', x2: '18', y2: '10' }),
  h('line', { x1: '12', y1: '20', x2: '12', y2: '4' }),
  h('line', { x1: '6', y1: '20', x2: '6', y2: '14' })
])

// State
const activeTab = ref(0)
const modalOpen = ref(false)
const modalType = ref('demo')
const selectedRole = ref('前端')
const activeTestimonial = ref(0)
const testimonialPaused = ref(false)
const previewCardRef = ref<HTMLElement | null>(null)
const heroRef = ref<HTMLElement | null>(null)
const gridBgRef = ref<HTMLElement | null>(null)
const scrollProgress = ref(0)
const scrollY = ref(0)
const router = useRouter()
const openFaq = ref(-1)

const stats = [
  { value: '5+', label: '面试类型' },
  { value: '30+', label: '简历模板' },
  { value: '实时', label: '视频面试' }
]

// Watch scroll to move grid background
watch(scrollY, (newVal) => {
  if (gridBgRef.value) {
    gridBgRef.value.style.transform = `translateY(${newVal * 0.3}px)`
  }
})

// Scroll handler
const handleScroll = () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = (scrollTop / docHeight) * 100

  // Move grid background based on scroll position
  if (gridBgRef.value) {
    gridBgRef.value.style.transform = `translateY(${scrollTop * 0.3}px)`
  }
}

const socialProofItems = [
  '多类型沉浸式面试模拟',
  '专业简历模板库',
  '一键生成房间码',
  '支持视频实时通话'
]

const workflowTabs = [
  { title: '简历生成', desc: '选择模板快速生成', icon: WorkflowIcon, color: 'blue' },
  { title: 'AI 面试模拟', desc: '多类型沉浸式面试', icon: AIIcon, color: 'purple' },
  { title: '房间预约', desc: '生成房间码开始面试', icon: ChartIcon, color: 'green' }
]

const flowNodes = [
  { label: '选择模板', emoji: '📄' },
  { label: '填写信息', emoji: '✏️' },
  { label: '实时预览', emoji: '👁️' },
  { label: '导出使用', emoji: '✅' }
]

const codeSnippet = [
  { text: 'const resume = await generateResume({', type: 'normal' },
  { text: '  template: "modern",', type: 'string' },
  { text: '  name: "张三",', type: 'string' },
  { text: '  experience: [...]', type: 'string' },
  { text: '});', type: 'normal' },
  { text: 'return resume.exportPDF();', type: 'keyword' }
]

const chartData = [
  { label: '简历', value: 90, color: 'var(--blue)' },
  { label: '技术面', value: 75, color: 'var(--purple)' },
  { label: 'HR面', value: 85, color: 'var(--green)' },
  { label: '综合', value: 80, color: 'var(--orange)' }
]

const trendPath = 'M0,50 Q50,30 100,40 T200,20'

const features = [
  { title: '多类型沉浸面试', desc: '技术/HR/管理/压力/行为面试，还原真实面试场景', icon: WorkflowIcon, color: 'blue', tags: ['AI 生成', '多类型'] },
  { title: '智能简历生成', desc: '30+ 专业模板，支持自定义编辑，一键导出 PDF', icon: AIIcon, color: 'purple', tags: ['模板库', '导出'] },
  { title: '房间码预约', desc: '生成面试房间码，支持 WebRTC 视频通话，随时随地面试', icon: ChartIcon, color: 'green', tags: ['视频', '实时'] },
  { title: '面试记录复盘', desc: '完整保存面试过程，查看评分与反馈，持续改进', icon: WorkflowIcon, color: 'orange', tags: ['记录', '复盘'] },
  { title: '题库专项训练', desc: '按技术方向分类练习，巩固知识点，查漏补缺', icon: AIIcon, color: 'blue', tags: ['题库', '练习'] },
  { title: '社区经验交流', desc: '分享面试经验，讨论求职心得，互相学习进步', icon: ChartIcon, color: 'purple', tags: ['社区', '交流'] }
]

const productModules = [
  { title: '沉浸式面试', desc: 'AI 生成个性化问题，多类型面试模拟', route: '/ai-interview/deepmock', tag: '核心', icon: '🎯' },
  { title: '面试复盘', desc: '完整记录面试过程，查看评分反馈', route: '/record', tag: '复盘', icon: '📝' },
  { title: '简历生成', desc: '30+ 专业模板，一键导出 PDF', route: '/resume/generator', tag: '简历', icon: '✨' },
  { title: '简历模板库', desc: '多种风格模板，浏览选择', route: '/resume/templates', tag: '模板', icon: '🖊️' },
  { title: '题库练习', desc: '按方向分类练习，巩固知识', route: '/learning/questions', tag: '练习', icon: '📚' },
  { title: '面试预约', desc: '生成房间码，实时视频面试', route: '/interview/room-manager', tag: '预约', icon: '📅' },
  { title: '收藏错题', desc: '重点题目集中复习', route: '/learning/shoucang', tag: '效率', icon: '⭐' },
  { title: '社区交流', desc: '经验分享，求职讨论', route: '/community/posts', tag: '社区', icon: '💬' }
]

const bigStats = [
  { value: 30, suffix: '+', label: '专业模板', desc: '涵盖各行业简历风格' },
  { value: 5, suffix: '', label: '面试类型', desc: '技术/HR/管理/压力/行为' },
  { value: 100, suffix: '%', label: '真实模拟', desc: '还原真实面试场景' },
  { value: 0, suffix: '', label: '随时开始', desc: '打破时间地点限制' }
]

const learningRoadmap = [
  { phase: '阶段 01', title: '生成简历', desc: '选择模板，填写信息，生成专业简历。' },
  { phase: '阶段 02', title: '沉浸面试', desc: '选择面试类型，AI 生成个性化问题。' },
  { phase: '阶段 03', title: '实战预约', desc: '预约面试房间，生成房间码开始真实面试。' },
  { phase: '阶段 04', title: '复盘提升', desc: '查看面试记录，分析不足，持续改进。' }
]

const faqs = [
  { q: '沉浸式面试和普通面试有什么区别？', a: '沉浸式面试提供多种面试类型（技术/HR/管理/压力/行为），通过 AI 生成个性化问题，还原真实面试场景，支持实时视频和语音交流。' },
  { q: '如何生成我的专属简历？', a: '从简历模板库选择喜欢的风格，填写或导入你的个人信息和工作经历，系统会自动排版生成专业的简历，支持导出 PDF。' },
  { q: '支持哪些面试类型？', a: '目前支持技术面试、HR 面试、管理面试、压力面试、行为面试五种类型，覆盖求职全流程。' },
  { q: '可以预约真实面试吗？', a: '支持预约面试房间，生成房间码分享给面试官或求职者，到时间直接进入房间开始面试，免去安装额外软件的麻烦。' }
]

const technologies = ['PDF', 'Word', 'HTML', 'Vue', 'React', 'WebRTC', 'AI', '视频']

const testimonials = [
  { quote: '沉浸式面试帮我提前适应了真实面试环境，正式面试时一点都不紧张。', name: '张同学', role: '求职者', avatar: 'https://i.pravatar.cc/100?img=1', stats: { offers: '1', rating: '4.5' } },
  { quote: '简历模板非常专业，生成速度快，导出的 PDF 格式完美。', name: '李同学', role: '应届毕业生', avatar: 'https://i.pravatar.cc/100?img=2', stats: { offers: '0', rating: '4.8' } },
  { quote: '预约面试功能太方便了，直接生成房间码发给面试官，省时省力。', name: '王同学', role: '职场新人', avatar: 'https://i.pravatar.cc/100?img=3', stats: { offers: '0', rating: '4.6' } }
]

const visibleFeatures = ref(new Set())
const visibleModules = ref(new Set())
const activeRoadmap = ref(0)
const expandedModule = ref(-1)

const toggleModuleExpand = (index: number, route: string) => {
  if (route === '/interview/room-manager') {
    expandedModule.value = expandedModule.value === index ? -1 : index
  } else {
    router.push(route)
  }
}

// Modal content
const modalTitle = computed(() => ({
  demo: '预约产品演示',
  interview: '开始模拟面试',
  workflow: '查看工作流详情',
  update: 'DeepMock 2.0 更新',
  final: '开始你的面试之旅'
}[modalType.value]))

const modalDesc = computed(() => ({
  demo: '填写下方信息，我们的专家将为你展示完整功能',
  interview: '选择你的目标岗位，AI 将为你生成专属面试题',
  workflow: '深入了解我们的智能工作流系统',
  update: '全新升级的 DeepMock 2.0 带来更强大的能力',
  final: '加入 10,000+ 开发者，开启面试准备新篇章'
}[modalType.value]))

// Methods
const openModal = (type: string) => {
  modalType.value = type
  modalOpen.value = true
  document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  modalOpen.value = false
  document.body.style.overflow = ''
}

const submitModal = () => {
  closeModal()
  // 处理提交逻辑
}

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const nextTestimonial = () => {
  activeTestimonial.value = (activeTestimonial.value + 1) % testimonials.length
}

const prevTestimonial = () => {
  activeTestimonial.value = (activeTestimonial.value - 1 + testimonials.length) % testimonials.length
}

const openFeatureModal = (feature: any) => {
  modalType.value = 'workflow'
  modalOpen.value = true
}

const openModuleRoute = (route: string) => {
  router.push(route)
}

const handleModuleMove = (e: MouseEvent) => {
  const card = e.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  card.style.setProperty('--mx', `${x}px`)
  card.style.setProperty('--my', `${y}px`)
}

const handleModuleLeave = (e: MouseEvent) => {
  const card = e.currentTarget as HTMLElement
  card.style.setProperty('--mx', '50%')
  card.style.setProperty('--my', '50%')
}

const handlePreviewMove = (e: MouseEvent) => {
  if (!previewCardRef.value) return
  const rect = previewCardRef.value.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const rotateX = ((y / rect.height) - 0.5) * -10
  const rotateY = ((x / rect.width) - 0.5) * 10
  previewCardRef.value.style.setProperty('--tilt-x', `${rotateX}deg`)
  previewCardRef.value.style.setProperty('--tilt-y', `${rotateY}deg`)
}

const handlePreviewLeave = () => {
  if (!previewCardRef.value) return
  previewCardRef.value.style.setProperty('--tilt-x', '0deg')
  previewCardRef.value.style.setProperty('--tilt-y', '0deg')
}


const handleFeatureHover = (e: MouseEvent) => {
  const card = e.currentTarget as HTMLElement
  if (!card) return
  
  const updateGlow = (ev: MouseEvent) => {
    const rect = card.getBoundingClientRect()
    const x = ev.clientX - rect.left
    const y = ev.clientY - rect.top
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }
  
  card.addEventListener('mousemove', updateGlow)
  
  card.addEventListener('mouseleave', () => {
    card.removeEventListener('mousemove', updateGlow)
    card.style.setProperty('--mouse-x', '50%')
    card.style.setProperty('--mouse-y', '50%')
  }, { once: true })
}

// Canvas animation
const particleCanvas = ref<HTMLCanvasElement>()
let ctx: CanvasRenderingContext2D | null = null
let animationId: number
let testimonialIntervalId: number | undefined
let featureObserver: IntersectionObserver | null = null
let resizeHandler: (() => void) | null = null
const magneticCleanup: Array<() => void> = []

// Particle network
interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
  attractTime?: number
  scattered?: boolean
}
let ps: Particle[] = []
let mouseX = 0
let mouseY = 0
let mouseInHero = false

// Hero mouse handler for particles
const handleHeroMouse = (e: MouseEvent) => {
  if (!heroRef.value) return
  const rect = heroRef.value.getBoundingClientRect()
  mouseX = e.clientX - rect.left
  mouseY = e.clientY - rect.top
  mouseInHero = true
}

const handleHeroLeave = () => {
  mouseInHero = false
}

// Counter animation
const animateCounters = () => {
  document.querySelectorAll('.counter').forEach(el => {
    const target = parseInt(el.getAttribute('data-target') || '0')
    const suffix = el.getAttribute('data-suffix') || ''
    const duration = 2000
    const step = target / (duration / 16)
    let current = 0

    const update = () => {
      current += step
      if (current < target) {
        el.textContent = Math.floor(current).toLocaleString() + suffix
        requestAnimationFrame(update)
      } else {
        el.textContent = target.toLocaleString() + suffix
      }
    }
    update()
  })
}

// Intersection Observer for scroll animations
const initScrollAnimations = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Force reflow to restart animation
        const el = entry.target
        if (el.classList.contains('animated')) {
          el.classList.remove('animated')
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              el.classList.add('animated')
            })
          })
        } else {
          el.classList.add('animated')
        }
        // Trigger counter animation
        const counters = entry.target.querySelectorAll('.counter')
        if (counters.length) {
          animateCounters()
        }
      } else {
        // Remove animation class when element leaves viewport
        // so it can re-animate when scrolling back into view
        entry.target.classList.remove('animated')
      }
    })
  }, { threshold: 0.1 })

  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el)
  })
}

onMounted(() => {
  // Scroll listener
  window.addEventListener('scroll', handleScroll)

  // Intersection Observer for features
  featureObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const index = parseInt(entry.target.getAttribute('data-index') || '0')
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('module-card')) {
          visibleModules.value.add(index)
        } else {
          visibleFeatures.value.add(index)
        }
      }
    })
  }, { threshold: 0.2 })

  document.querySelectorAll('.feature-item').forEach((el, i) => {
    el.setAttribute('data-index', String(i))
    featureObserver?.observe(el)
  })

  document.querySelectorAll('.module-card').forEach((el, i) => {
    el.setAttribute('data-index', String(i))
    featureObserver?.observe(el)
  })

  // Initialize scroll animations
  initScrollAnimations()

  // Particle network animation
  if (particleCanvas.value) {
    ctx = particleCanvas.value.getContext('2d')

    const initParticles = () => {
      if (!particleCanvas.value) return
      ps = []
      const numParticles = Math.min(80, Math.floor((particleCanvas.value.width * particleCanvas.value.height) / 15000))
      for (let i = 0; i < numParticles; i++) {
        ps.push({
          x: Math.random() * particleCanvas.value!.width,
          y: Math.random() * particleCanvas.value!.height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          radius: Math.random() * 2 + 1.5,
          color: `rgba(102, 126, 234, ${Math.random() * 0.4 + 0.3})`
        })
      }
    }

    resizeHandler = () => {
      if (!particleCanvas.value || !particleCanvas.value.parentElement) return
      particleCanvas.value.width = particleCanvas.value.parentElement.clientWidth
      particleCanvas.value.height = particleCanvas.value.parentElement.clientHeight
      initParticles()
    }
    resizeHandler()
    window.addEventListener('resize', resizeHandler)

    // Add mouse events to hero section
    heroRef.value?.addEventListener('mousemove', handleHeroMouse)
    heroRef.value?.addEventListener('mouseleave', handleHeroLeave)

    const connectParticles = (p1: Particle, p2: Particle, dist: number) => {
      if (!ctx || !particleCanvas.value) return
      const maxDist = Math.min(150, particleCanvas.value.width / 8)
      if (dist < maxDist) {
        const alpha = (1 - dist / maxDist) * 0.4
        ctx.beginPath()
        ctx.moveTo(p1.x, p1.y)
        ctx.lineTo(p2.x, p2.y)
        ctx.strokeStyle = `rgba(102, 126, 234, ${alpha})`
        ctx.lineWidth = 0.8
        ctx.stroke()
      }
    }

    const animate = () => {
      if (!ctx || !particleCanvas.value) return
      ctx.clearRect(0, 0, particleCanvas.value.width, particleCanvas.value.height)

      const now = Date.now()

      ps.forEach((p, i) => {
        // Mouse attraction
        if (mouseInHero) {
          const dx = mouseX - p.x
          const dy = mouseY - p.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 60 && dist > 0) {
            const force = (200 - dist) / 200 * 0.03
            p.vx += dx * force
            p.vy += dy * force

            // Record attraction start time
            if (!p.attractTime) {
              p.attractTime = now
              p.scattered = false
            }

            // Scatter after 3 seconds
            if (p.attractTime && now - p.attractTime > 3000 && !p.scattered) {
              p.scattered = true
              // Explode outward with strong force
              const angle = Math.random() * Math.PI * 2
              const speed = 15 + Math.random() * 15
              p.vx = Math.cos(angle) * speed
              p.vy = Math.sin(angle) * speed
            }
          }
        } else {
          // Reset attraction state when mouse leaves
          p.attractTime = undefined
          p.scattered = false
        }

        // Keep particles moving with constant drift
        p.vx += (Math.random() - 0.5) * 0.02
        p.vy += (Math.random() - 0.5) * 0.02

        // Apply velocity with light damping
        p.x += p.vx
        p.y += p.vy
        p.vx *= 0.995
        p.vy *= 0.995

        // Speed limit to prevent too fast movement (higher when scattered)
        const maxSpeed = p.scattered ? 20 : 2
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > maxSpeed) {
          p.vx = (p.vx / speed) * maxSpeed
          p.vy = (p.vy / speed) * maxSpeed
        }

        // Bounce off edges
        if (p.x < 0 || p.x > particleCanvas.value!.width) p.vx *= -1
        if (p.y < 0 || p.y > particleCanvas.value!.height) p.vy *= -1
        p.x = Math.max(0, Math.min(particleCanvas.value!.width, p.x))
        p.y = Math.max(0, Math.min(particleCanvas.value!.height, p.y))

        // Draw particle
        if (ctx) {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
          ctx.fillStyle = p.color
          ctx.fill()
        }

        // Connect to nearby particles
        for (let j = i + 1; j < ps.length; j++) {
          const p2 = ps[j]
          if (!p2) continue
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            connectParticles(p, p2, dist)
          }
        }
      })

      animationId = requestAnimationFrame(animate)
    }
    animate()
  }

  // Magnetic buttons
  document.querySelectorAll('.magnetic').forEach(el => {
    const handleMove = (e: Event) => {
      const evt = e as MouseEvent
      const rect = (el as HTMLElement).getBoundingClientRect()
      const x = evt.clientX - rect.left - rect.width / 2
      const y = evt.clientY - rect.top - rect.height / 2
      ;(el as HTMLElement).style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`
    }
    const handleLeave = () => {
      ;(el as HTMLElement).style.transform = 'translate(0, 0)'
    }
    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    magneticCleanup.push(() => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    })
  })

  testimonialIntervalId = window.setInterval(() => {
    if (!modalOpen.value && !testimonialPaused.value) {
      nextTestimonial()
    }
  }, 5000)
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler)
  }
  window.removeEventListener('scroll', handleScroll)
  featureObserver?.disconnect()
  magneticCleanup.forEach(fn => fn())
  if (testimonialIntervalId) {
    window.clearInterval(testimonialIntervalId)
  }
})
</script>

<style scoped>
/* Design System */
:root {
  --blue: #2563eb;
  --purple: #7c3aed;
  --green: #059669;
  --orange: #ea580c;
  --bg: #ffffff;
  --bg-elevated: #f8fafc;
  --text: #0f172a;
  --text-secondary: #64748b;
  --border: #e2e8f0;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.landing {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  overflow-x: hidden;
}

/* Scroll Progress Indicator */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--blue), var(--purple));
  z-index: 9999;
  transition: width 0.1s ease-out;
}

/* Section Badge */
.section-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(124, 58, 237, 0.1));
  border: 1px solid rgba(37, 99, 235, 0.2);
  border-radius: 100px;
  font-size: 13px;
  font-weight: 600;
  color: var(--blue);
  margin-bottom: 20px;
}

/* Gradient Text */
.gradient-text {
  background: linear-gradient(135deg, var(--blue), var(--purple));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Scroll Animations */
[data-animate] {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

[data-animate].animated {
  opacity: 1;
  transform: translateY(0);
}

[data-animate="fade-in"] {
  opacity: 0;
  transform: translateY(20px);
}

[data-animate="fade-up"] {
  opacity: 0;
  transform: translateY(30px);
}

[data-animate="slide-in"] {
  opacity: 0;
  transform: translateX(-20px);
}

[data-animate="float"] {
  animation: floatIn 0.8s ease-out forwards;
  animation-delay: var(--delay, 0s);
  opacity: 0;
}

@keyframes floatIn {
  0% { opacity: 0; transform: translateY(20px) scale(0.95); }
  100% { opacity: 1; transform: translateY(0) scale(1); }
}

/* Navigation */
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 20px 40px;
  transition: all 0.3s;
}

.nav.scrolled {
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
}

.nav-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 700;
  font-size: 18px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 32px;
}

.nav-links a {
  color: var(--text-secondary);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.nav-links a:hover {
  color: var(--text);
}

.btn-small {
  padding: 10px 20px;
  background: var(--text);
  color: #93c5fd;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.btn-small:hover {
  transform: scale(1.05);
}

/* Hero */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 0 80px;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.mesh-gradient {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(37, 99, 235, 0.08), transparent),
    radial-gradient(ellipse 60% 40% at 80% 60%, rgba(99, 102, 241, 0.06), transparent),
    radial-gradient(ellipse 50% 30% at 20% 80%, rgba(16, 185, 129, 0.05), transparent);
}

.hero-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(100px);
  opacity: 0.5;
  transition: transform 0.15s ease-out;
}

.hero-glow-1 {
  width: 600px;
  height: 600px;
  top: -200px;
  right: -100px;
  background: radial-gradient(circle, rgba(102, 126, 234, 0.2), transparent 70%);
}

.hero-glow-2 {
  width: 400px;
  height: 400px;
  bottom: -100px;
  left: -50px;
  background: radial-gradient(circle, rgba(118, 75, 162, 0.15), transparent 70%);
}

/* Particle Canvas */
.particle-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 1;
  flex: 1;
  max-width: 600px;
}

.headline {
  font-size: clamp(42px, 6vw, 72px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 24px;
}

.headline-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subhead {
  font-size: 18px;
  color: var(--text-secondary);
  line-height: 1.7;
  margin-bottom: 40px;
}

.actions {
  display: flex;
  gap: 16px;
  margin-bottom: 48px;
}

.btn-primary {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 28px;
  background: var(--text);
  color: #93c5fd;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.btn-secondary {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-secondary:hover {
  background: var(--bg-elevated);
  border-color: var(--text);
}

.stats {
  display: flex;
  gap: 48px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-num {
  font-size: 28px;
  font-weight: 800;
  color: var(--text);
}

.stat-label {
  font-size: 13px;
  color: var(--text-secondary);
}

/* Grid Background for sections */
.section-grid-bg {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image:
    linear-gradient(rgba(102, 126, 234, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(102, 126, 234, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  pointer-events: none;
  z-index: 0;
}

/* Social Proof */
.social-proof {
  padding: 24px 40px;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.05), rgba(124, 58, 237, 0.05));
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  overflow: hidden;
}

.proof-track {
  display: flex;
  justify-content: center;
  gap: 48px;
  flex-wrap: wrap;
}

.proof-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.proof-item svg {
  color: var(--green);
}

/* Workflow Section - Dify Style */
.workflow {
  padding: 120px 40px;
  background: var(--bg-elevated);
}

.workflow-grid {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 80px;
  align-items: center;
}

.section-title {
  font-size: 42px;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 16px;
}

.text-blue {
  color: var(--blue);
}

.section-desc {
  font-size: 18px;
  color: var(--text-secondary);
  margin-bottom: 40px;
}

.tabs {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 32px;
}

.tab-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.25s ease;
  border: 1px solid transparent;
  background: transparent;
}

.tab-item:hover {
  background: rgba(255, 255, 255, 0.6);
  border-color: var(--border);
}

.tab-item.active {
  background: white;
  border-color: var(--blue);
  box-shadow: 0 4px 16px rgba(37, 99, 235, 0.12);
}

.tab-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-elevated);
  transition: all 0.25s ease;
}

.tab-item:hover .tab-icon {
  transform: scale(1.05);
}

.tab-item.active .tab-icon {
  transform: scale(1.1);
}

.tab-icon.blue { color: var(--blue); background: rgba(37,99,235,0.1); }
.tab-icon.purple { color: var(--purple); background: rgba(124,58,237,0.1); }
.tab-icon.green { color: var(--green); background: rgba(5,150,105,0.1); }

.tab-content h4 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 2px;
  transition: color 0.25s ease;
}

.tab-item:hover .tab-content h4,
.tab-item.active .tab-content h4 {
  color: var(--blue);
}

.tab-content p {
  font-size: 13px;
  color: var(--text-secondary);
}

/* Preview Card Enhanced */
.preview-card {
  background: white;
  border: 1px solid var(--border);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.1);
}

.card-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-dot {
  width: 8px;
  height: 8px;
  background: var(--green);
  border-radius: 50%;
  animation: pulse 1.5s infinite;
}

/* Code Preview */
.code-preview {
  width: 100%;
}

.code-window {
  width: 100%;
  background: #1e1e1e;
  border-radius: 12px;
  overflow: hidden;
}

.code-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #2d2d2d;
}

.ch-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.ch-dot.red { background: #ff5f57; }
.ch-dot.yellow { background: #febc2e; }
.ch-dot.green { background: #28c840; }

.ch-title {
  margin-left: 12px;
  font-size: 12px;
  color: #888;
  font-family: monospace;
}

.code-content {
  padding: 16px;
}

.code-line {
  display: flex;
  gap: 16px;
  font-family: 'Fira Code', 'Monaco', monospace;
  font-size: 13px;
  line-height: 1.8;
}

.line-num {
  color: #555;
  user-select: none;
  min-width: 20px;
}

.line-content {
  color: #d4d4d4;
}

.line-content.keyword { color: #569cd6; }
.line-content.string { color: #ce9178; }

/* Flow Nodes Enhanced */
.flow-visual {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
}

.flow-connector {
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  transform: translateY(-50%);
  pointer-events: none;
}

.connector-svg {
  width: 100%;
  height: 100px;
}

.flow-nodes {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  z-index: 1;
}

.flow-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  animation: fadeInUp 0.5s backwards;
  animation-delay: var(--delay);
}

.node-icon-wrapper {
  width: 70px;
  height: 70px;
  border-radius: 20px;
  background: linear-gradient(135deg, var(--blue), var(--purple));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.3);
  transition: transform 0.3s;
}

.flow-node:hover .node-icon-wrapper {
  transform: scale(1.1);
}

.node-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text);
}

.node-connector {
  position: absolute;
  right: -30px;
  top: 50%;
  transform: translateY(-50%);
}

.node-connector svg {
  opacity: 0.3;
}

/* Chart Preview Enhanced */
.chart-preview {
  width: 100%;
}

.chart-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.chart-bars {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  height: 200px;
  padding: 0 20px;
}

.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex: 1;
}

.bar-fill {
  width: 40px;
  background: var(--color);
  border-radius: 8px 8px 0 0;
  animation: growUp 0.6s backwards;
  animation-delay: var(--delay);
  position: relative;
  transition: height 0.3s ease;
}

.bar-tooltip {
  position: absolute;
  top: -24px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 11px;
  font-weight: 600;
  color: var(--text);
  opacity: 0;
  transition: opacity 0.2s;
}

.bar-item:hover .bar-tooltip {
  opacity: 1;
}

.bar-label {
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
}

.chart-trend {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: var(--bg-elevated);
  border-radius: 10px;
}

.trend-line {
  flex: 1;
  height: 60px;
}

.trend-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--green);
}

/* Tab Status Bar */
.tab-status-bar {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 16px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  padding: 10px 20px;
  border-radius: 100px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
}

.status-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--text-secondary);
  opacity: 0.4;
  transition: opacity 0.3s ease, color 0.3s ease;
}

.status-item.active {
  opacity: 1;
  color: var(--text);
}

.btn-large {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  background: var(--blue);
  color: #93c5fd;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-large:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.3);
}

/* Preview Card */
.workflow-preview {
  position: relative;
}

.preview-card {
  --tilt-x: 0deg;
  --tilt-y: 0deg;
  background: white;
  border: 1px solid var(--border);
  border-radius: 20px;
  overflow: visible;
  box-shadow: 0 20px 60px rgba(0,0,0,0.1);
  transform: perspective(1200px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y));
  transition: transform 0.25s ease, box-shadow 0.3s ease, opacity 0.3s ease;
  will-change: transform;
  position: relative;
}

.preview-card:hover {
  box-shadow: 0 26px 70px rgba(37, 99, 235, 0.18);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border);
  background: var(--bg-elevated);
}

.dots {
  display: flex;
  gap: 6px;
}

.dots span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.dots span:nth-child(1) { background: #ff5f57; }
.dots span:nth-child(2) { background: #febc2e; }
.dots span:nth-child(3) { background: #28c840; }

.card-body {
  padding: 40px;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  background: var(--green);
  border-radius: 50%;
  animation: pulse 1.5s infinite;
}

/* Features Grid */
.features-grid {
  padding: 120px 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.features-grid .section-header {
  text-align: center;
  margin-bottom: 60px;
}

.features-grid h2 {
  font-size: 42px;
  font-weight: 800;
  margin-bottom: 16px;
}

.features-grid > p {
  color: var(--text-secondary);
  font-size: 18px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.feature-item {
  padding: 32px;
  background: var(--bg-elevated);
  border: 1px solid var(--border);
  border-radius: 16px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.4s;
}

.feature-item.in-view {
  opacity: 1;
  transform: translateY(0);
  transition-delay: var(--delay);
}

.feature-item:hover {
  transform: translateY(-4px);
  border-color: var(--blue);
  box-shadow: 0 12px 40px rgba(37, 99, 235, 0.1);
}

.feature-inner {
  position: relative;
  z-index: 1;
}

.feature-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  transition: all 0.3s;
}

.feature-icon.blue { background: rgba(37,99,235,0.1); color: var(--blue); }
.feature-icon.purple { background: rgba(124,58,237,0.1); color: var(--purple); }
.feature-icon.green { background: rgba(5,150,105,0.1); color: var(--green); }
.feature-icon.orange { background: rgba(234,88,12,0.1); color: var(--orange); }

.feature-item:hover .feature-icon {
  transform: scale(1.1) rotate(5deg);
}

.feature-item h3 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 8px;
}

.feature-item p {
  color: var(--text-secondary);
  font-size: 15px;
  line-height: 1.5;
}

.feature-tags {
  display: flex;
  gap: 8px;
  margin-top: 16px;
  flex-wrap: wrap;
}

.tag {
  padding: 4px 10px;
  background: var(--bg);
  border-radius: 6px;
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 500;
}

.feature-border {
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: linear-gradient(135deg, var(--blue), var(--purple));
  opacity: 0;
  transition: opacity 0.3s;
  z-index: 0;
}

.feature-item:hover .feature-border {
  opacity: 0.05;
}

/* Feature Banner */
.feature-banner {
  position: relative;
  margin-top: 60px;
  padding: 40px;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(124, 58, 237, 0.1));
  border: 1px solid rgba(37, 99, 235, 0.2);
  border-radius: 20px;
  overflow: hidden;
}

.banner-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.banner-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: var(--blue);
  color: #93c5fd;
  display: flex;
  align-items: center;
  justify-content: center;
}

.banner-text h3 {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 4px;
}

.banner-text p {
  color: var(--text-secondary);
  font-size: 14px;
}

.banner-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 28px;
  background: var(--blue);
  color: #93c5fd;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.banner-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 30px rgba(37, 99, 235, 0.3);
}

.banner-glow {
  position: absolute;
  top: -50%;
  right: -20%;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(37, 99, 235, 0.3), transparent 70%);
  filter: blur(60px);
}

/* Product Matrix */
.product-matrix {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 40px 120px;
}

.matrix-header {
  margin-bottom: 28px;
}

.matrix-header h2 {
  font-size: 34px;
  font-weight: 800;
  margin-bottom: 10px;
}

.matrix-header p {
  color: var(--text-secondary);
  font-size: 16px;
}

.matrix-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.module-card {
  --mx: 50%;
  --my: 50%;
  position: relative;
  padding: 22px;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: white;
  cursor: pointer;
  overflow: hidden;
  opacity: 0;
  transform: translateY(20px);
  transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease, opacity 0.5s ease;
}

.module-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at var(--mx) var(--my), rgba(37, 99, 235, 0.14), transparent 55%);
  opacity: 0;
  transition: opacity 0.25s ease;
}

.module-card.in-view {
  opacity: 1;
  transform: translateY(0);
  transition-delay: var(--delay);
}

.module-card:hover {
  transform: translateY(-4px);
  border-color: rgba(37, 99, 235, 0.35);
  box-shadow: 0 14px 30px rgba(37, 99, 235, 0.14);
}

.module-card:hover::before {
  opacity: 1;
}

.module-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(124, 58, 237, 0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  margin-bottom: 16px;
}

.module-tag {
  display: inline-block;
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 100px;
  background: rgba(37, 99, 235, 0.1);
  color: var(--blue);
  margin-bottom: 12px;
  font-weight: 600;
}

.module-card h3 {
  font-size: 18px;
  margin-bottom: 8px;
}

.module-card p {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.module-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 16px;
}

.module-arrow {
  color: var(--blue);
  transition: transform 0.25s ease;
}

.module-card:hover .module-arrow {
  transform: translateX(6px);
}

.module-hint {
  font-size: 12px;
  color: var(--text-secondary);
  opacity: 0;
  transition: opacity 0.2s;
}

.module-card:hover .module-hint {
  opacity: 1;
}

.module-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
  transition: left 0.5s;
}

.module-card:hover .module-shine {
  left: 100%;
}

/* 展开的面试预约卡片 */
.module-card.expanded {
  grid-column: span 2;
  min-height: 280px;
}

.module-expanded-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.module-expanded-header h3 {
  font-size: 16px;
  font-weight: 600;
  color: #111;
  margin: 0;
}

.close-btn {
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #666;
}

.close-btn:hover {
  color: #333;
}

/* 房间预约预览 */
.room-preview {
  background: #fafafa;
  border-radius: 8px;
  padding: 16px;
  border: 1px solid #e5e7eb;
}

.preview-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.preview-tab {
  padding: 6px 12px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
}

.preview-tab.active {
  color: #111;
  font-weight: 600;
  border-bottom: 2px solid #111;
}

.preview-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.preview-input {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
}

.preview-label {
  font-size: 12px;
  color: #666;
  min-width: 40px;
}

.preview-field {
  font-size: 13px;
  color: #999;
}

.preview-btn {
  padding: 10px;
  background: #111;
  color: #fff;
  border-radius: 6px;
  text-align: center;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

.preview-btn:hover {
  background: #333;
}

/* Stats Section */
.stats-section {
  padding: 80px 40px;
  background: linear-gradient(135deg, var(--text) 0%, #1e293b 100%);
  position: relative;
  overflow: hidden;
}

.stats-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

.stats-grid {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 40px;
  position: relative;
  z-index: 1;
}

.big-stat {
  text-align: center;
  padding: 32px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.3s, background 0.3s;
}

.big-stat:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.1);
}

.big-stat-num {
  font-size: 48px;
  font-weight: 800;
  color: #93c5fd;
  margin-bottom: 8px;
}

.big-stat-label {
  font-size: 18px;
  font-weight: 600;
  color: #93c5fd;
  margin-bottom: 8px;
}

.big-stat-desc {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
}

.learning-path {
  background: var(--bg-elevated);
  padding: 90px 40px 110px;
}

.path-header {
  max-width: 1200px;
  margin: 0 auto 24px;
}

.path-header h2 {
  font-size: 34px;
  font-weight: 800;
  margin-bottom: 8px;
}

.path-header p {
  color: var(--text-secondary);
}

.path-track {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 70px;
  position: relative;
}

.path-progress {
  position: absolute;
  top: 40px;
  left: 0;
  right: 0;
  padding: 0 10%;
}

.progress-line {
  height: 4px;
  background: var(--border);
  border-radius: 2px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--blue), var(--purple));
  border-radius: 2px;
  transition: width 0.5s ease;
}

.path-step {
  padding: 20px;
  border-radius: 14px;
  border: 1px solid var(--border);
  background: white;
  transition: all 0.25s ease;
  position: relative;
}

.path-step:hover {
  transform: translateY(-3px);
  border-color: rgba(37, 99, 235, 0.3);
  box-shadow: 0 8px 20px rgba(37, 99, 235, 0.1);
}

.path-step.active {
  border-color: var(--blue);
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.15);
  transform: translateY(-4px);
}

.path-step.completed {
  border-color: var(--green);
}

.path-step.completed::after {
  content: '';
  position: absolute;
  top: 12px;
  right: 12px;
  width: 20px;
  height: 20px;
  background: var(--green);
  border-radius: 50%;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3'%3E%3Cpath d='M20 6L9 17l-5-5'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
}

.step-number {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--bg-elevated);
  border: 2px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  margin-bottom: 16px;
  transition: all 0.3s;
}

.path-step.active .step-number {
  background: var(--blue);
  border-color: var(--blue);
  color: #93c5fd;
}

.path-step.completed .step-number {
  background: var(--green);
  border-color: var(--green);
  color: #93c5fd;
}

.phase {
  font-size: 12px;
  color: var(--blue);
  font-weight: 700;
  margin-bottom: 10px;
}

.path-step h4 {
  font-size: 17px;
  margin-bottom: 8px;
}

.path-step p {
  color: var(--text-secondary);
  font-size: 14px;
  line-height: 1.5;
}

.step-connector {
  position: absolute;
  right: -42px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 2;
}

.arrow-svg {
  display: block;
}

.arrow-line {
  stroke-dasharray: 48;
  stroke-dashoffset: 48;
  animation: flowLine 1.5s linear infinite;
  animation-delay: var(--arrow-delay, 0s);
}

.arrow-svg polygon {
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
  animation: flowArrow 1.5s linear infinite;
  animation-delay: var(--arrow-delay, 0s);
}

@keyframes flowLine {
  0% {
    stroke-dashoffset: 48;
  }
  100% {
    stroke-dashoffset: 0;
  }
}

@keyframes flowArrow {
  0% {
    stroke-dashoffset: 20;
    opacity: 0.4;
  }
  50% {
    opacity: 1;
  }
  100% {
    stroke-dashoffset: 0;
    opacity: 0.4;
  }
}

/* Integration */
.integration {
  padding: 100px 40px;
  background: var(--bg-elevated);
  overflow: hidden;
}

.integration-content {
  text-align: center;
  margin-bottom: 60px;
}

.integration-content h2 {
  font-size: 36px;
  font-weight: 800;
  margin-bottom: 12px;
}

.integration-content p {
  color: var(--text-secondary);
}

.logo-wall {
  display: flex;
  flex-direction: column;
  gap: 20px;
  mask-image: linear-gradient(90deg, transparent, black 20%, black 80%, transparent);
}

.logo-track {
  display: flex;
  gap: 24px;
  animation: scroll 30s linear infinite;
}

.logo-track:nth-child(2) {
  animation-direction: reverse;
  animation-duration: 25s;
}

@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.tech-logo {
  flex-shrink: 0;
  padding: 16px 32px;
  background: white;
  border: 1px solid var(--border);
  border-radius: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  font-size: 18px;
}

/* Testimonials */
.testimonials {
  padding: 120px 40px;
  max-width: 1200px;
  margin: 0 auto;
  overflow: hidden;
}

.testimonial-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
}

.testimonial-header h2 {
  font-size: 36px;
  font-weight: 800;
}

.testimonial-container {
  position: relative;
}

.nav-arrows {
  display: flex;
  gap: 12px;
}

.arrow {
  width: 48px;
  height: 48px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  transition: all 0.3s;
}

.arrow:hover {
  background: var(--text);
  color: #93c5fd;
  border-color: var(--text);
}

.testimonial-track {
  display: flex;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.testimonial-card {
  flex-shrink: 0;
  width: 100%;
  padding: 48px;
  background: var(--bg-elevated);
  border-radius: 20px;
  border: 1px solid var(--border);
  position: relative;
}

.quote-mark {
  font-size: 80px;
  font-family: Georgia, serif;
  color: var(--blue);
  opacity: 0.2;
  line-height: 0;
  position: absolute;
}

.quote-mark:first-child {
  top: 40px;
  left: 40px;
}

.quote-mark.closing {
  bottom: 80px;
  right: 40px;
  transform: rotate(180deg);
}

.quote {
  font-size: 22px;
  line-height: 1.7;
  margin-bottom: 32px;
  margin-top: 32px;
  color: var(--text);
  font-weight: 500;
}

.author {
  display: flex;
  align-items: center;
  gap: 16px;
}

.author-avatar {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.author-info {
  flex: 1;
}

.author-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  background: rgba(5, 150, 105, 0.1);
  color: var(--green);
  border-radius: 100px;
  font-size: 12px;
  font-weight: 600;
}

.testimonial-stats {
  display: flex;
  gap: 24px;
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
}

.t-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.t-stat-num {
  font-size: 28px;
  font-weight: 800;
  color: var(--text);
}

.t-stat-label {
  font-size: 12px;
  color: var(--text-secondary);
}

.testimonial-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 24px;
}

.testimonial-dots button {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--border);
  border: none;
  cursor: pointer;
  transition: all 0.3s;
}

.testimonial-dots button.active {
  background: var(--blue);
  width: 24px;
  border-radius: 4px;
}

/* FAQ Section */
.faq-section {
  padding: 100px 40px;
  background: var(--bg-elevated);
}

.faq-container {
  max-width: 800px;
  margin: 0 auto;
}

.faq-header {
  text-align: center;
  margin-bottom: 48px;
}

.faq-header h2 {
  font-size: 36px;
  font-weight: 800;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.faq-item {
  background: white;
  border: 1px solid var(--border);
  border-radius: 16px;
  overflow: hidden;
  transition: border-color 0.3s;
}

.faq-item:hover {
  border-color: rgba(37, 99, 235, 0.3);
}

.faq-item.open {
  border-color: var(--blue);
  box-shadow: 0 4px 20px rgba(37, 99, 235, 0.1);
}

.faq-question {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  cursor: pointer;
  font-weight: 600;
  font-size: 16px;
}

.faq-icon {
  transition: transform 0.3s;
  flex-shrink: 0;
}

.faq-item.open .faq-icon {
  transform: rotate(180deg);
}

.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.faq-item.open .faq-answer {
  max-height: 200px;
}

.faq-answer p {
  padding: 0 24px 24px;
  color: var(--text-secondary);
  line-height: 1.7;
}

.name {
  font-weight: 700;
  font-size: 16px;
}

.role {
  color: var(--text-secondary);
  font-size: 14px;
}

/* CTA Final */
.cta-final {
  padding: 160px 40px;
  text-align: center;
  background: var(--bg-elevated);
  position: relative;
  overflow: hidden;
}

.cta-final::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at 50% 50%, rgba(37,99,235,0.05), transparent 70%);
}

.cta-content {
  position: relative;
  z-index: 1;
  max-width: 600px;
  margin: 0 auto;
}

.cta-final h2 {
  font-size: 48px;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 20px;
}

.cta-final p {
  color: var(--text-secondary);
  font-size: 18px;
  margin-bottom: 40px;
}

.btn-cta {
  padding: 18px 36px;
  background: var(--blue);
  color: #93c5fd;
  border: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  transition: all 0.3s;
}

.btn-cta:hover {
  transform: scale(1.05);
  box-shadow: 0 20px 40px rgba(37, 99, 235, 0.3);
}

/* Modal System - Unique Design */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.6);
  backdrop-filter: blur(8px);
}

.modal-container {
  position: relative;
  width: 100%;
  max-width: 900px;
  max-height: 90vh;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  border: 1px solid rgba(255,255,255,0.2);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  animation: modalIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalIn {
  from {
    opacity: 0;
    transform: scale(0.95) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.modal-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  border: none;
  background: var(--bg-elevated);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-secondary);
  z-index: 10;
  transition: all 0.3s;
}

.modal-close:hover {
  background: var(--text);
  color: #93c5fd;
  transform: rotate(90deg);
}

.modal-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 500px;
}

.modal-visual {
  background: linear-gradient(135deg, rgba(37,99,235,0.1), rgba(124,58,237,0.1));
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.visual-placeholder {
  width: 200px;
  height: 200px;
  background: white;
  border-radius: 24px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 64px;
  position: relative;
}

.floating-shapes {
  position: absolute;
  inset: 0;
}

.shape {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  opacity: 0.5;
  animation: float 6s ease-in-out infinite;
}

.shape.s1 {
  width: 150px;
  height: 150px;
  background: var(--blue);
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}

.shape.s2 {
  width: 100px;
  height: 100px;
  background: var(--purple);
  bottom: 20%;
  right: 10%;
  animation-delay: 2s;
}

.shape.s3 {
  width: 80px;
  height: 80px;
  background: var(--green);
  top: 50%;
  left: 50%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(20px, -20px) scale(1.1); }
}

.modal-info {
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.modal-badge {
  display: inline-block;
  padding: 6px 12px;
  background: rgba(37,99,235,0.1);
  color: var(--blue);
  border-radius: 100px;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 20px;
  width: fit-content;
}

.modal-title {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 16px;
  line-height: 1.2;
}

.modal-desc {
  color: var(--text-secondary);
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 32px;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.form-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 12px;
  font-size: 14px;
}

.role-selector {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.role-btn {
  padding: 10px 20px;
  border: 1px solid var(--border);
  background: white;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}

.role-btn.active {
  background: var(--blue);
  color: #93c5fd;
  border-color: var(--blue);
}

.btn-submit {
  padding: 14px 28px;
  background: var(--text);
  color: #93c5fd;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 8px;
  transition: all 0.3s;
}

.btn-submit:hover {
  transform: scale(1.02);
  box-shadow: 0 10px 30px rgba(0,0,0,0.2);
}

.modal-features {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feature-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: var(--bg-elevated);
  border-radius: 10px;
}

.check-icon {
  width: 24px;
  height: 24px;
  background: var(--green);
  color: #93c5fd;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
}

/* Transitions */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

/* Footer */
.footer {
  padding: 60px 40px;
  border-top: 1px solid var(--border);
  max-width: 1200px;
  margin: 0 auto;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 40px;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-name {
  font-weight: 700;
}

.brand-desc {
  font-size: 14px;
  color: var(--text-secondary);
}

.link-col h4 {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 16px;
  color: var(--text-secondary);
}

.link-col a {
  display: block;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 6px 0;
  font-size: 14px;
  transition: color 0.2s;
}

.link-col a:hover {
  color: var(--blue);
}

/* Responsive */
@media (max-width: 1024px) {
  .workflow-grid {
    grid-template-columns: 1fr;
  }
  
  .workflow-preview {
    display: none;
  }
  
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .modal-content {
    grid-template-columns: 1fr;
  }
  
  .modal-visual {
    min-height: 200px;
  }
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }
  
  .nav-links {
    display: none;
  }
  
  .headline {
    font-size: 40px;
  }
}
</style>

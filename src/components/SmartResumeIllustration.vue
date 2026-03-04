<template>
  <div class="smart-resume-illustration">
    <!-- 背景渐变 -->
    <div class="illustration-background"></div>
    
    <!-- 左上角标题 -->
    <div class="illustration-title">智能简历定制</div>
    
    <!-- 中心主体：笔记本电脑 -->
    <div class="laptop-container">
      <!-- 笔记本电脑外壳 -->
      <div class="laptop">
        <!-- 屏幕 -->
        <div class="laptop-screen">
          <!-- Web应用界面 -->
          <div class="app-interface">
            <!-- 左侧导航栏 -->
            <div class="sidebar">
              <div class="sidebar-item active">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                </svg>
              </div>
              <div class="sidebar-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>
                </svg>
              </div>
              <div class="sidebar-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
                </svg>
              </div>
            </div>
            
            <!-- 主内容区 -->
            <div class="main-content">
              <!-- 顶部蓝色横幅 -->
              <div class="top-banner">
                <div class="banner-content">
                  <div class="user-info">
                    <div class="avatar">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                    <div class="user-details">
                      <div class="user-name">张三</div>
                      <div class="user-position">后端开发</div>
                    </div>
                  </div>
                  <div class="banner-buttons">
                    <button class="btn-primary">重新生成</button>
                    <button class="btn-secondary">教育背景</button>
                  </div>
                </div>
              </div>
              
              <!-- 下方卡片区域 -->
              <div class="cards-container">
                <!-- 基本信息表单 -->
                <div class="card">
                  <div class="card-header">基本信息</div>
                  <div class="card-body">
                    <div class="form-row">
                      <div class="form-field">
                        <div class="field-label">姓名</div>
                        <div class="field-value">张三</div>
                      </div>
                      <div class="form-field">
                        <div class="field-label">邮箱</div>
                        <div class="field-value">zhangsan@email.com</div>
                      </div>
                    </div>
                    <div class="form-row">
                      <div class="form-field">
                        <div class="field-label">电话</div>
                        <div class="field-value">188****8888</div>
                      </div>
                      <div class="form-field">
                        <div class="field-label">地址</div>
                        <div class="field-value">安徽省</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- 教育背景进度条 -->
                <div class="card">
                  <div class="card-header">教育背景</div>
                  <div class="card-body">
                    <div class="progress-item">
                      <div class="progress-label">安徽农业大学</div>
                      <div class="progress-bar">
                        <div class="progress-fill" style="width: 100%"></div>
                      </div>
                    </div>
                    <div class="progress-item">
                      <div class="progress-label">安徽大学</div>
                      <div class="progress-bar">
                        <div class="progress-fill" style="width: 85%"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- 工作经历柱状图 -->
                <div class="card">
                  <div class="card-header">工作经历</div>
                  <div class="card-body">
                    <div class="bar-chart">
                      <div class="bar-item">
                        <div class="bar" style="height: 80%"></div>
                        <div class="bar-label">2020</div>
                      </div>
                      <div class="bar-item">
                        <div class="bar" style="height: 60%"></div>
                        <div class="bar-label">2021</div>
                      </div>
                      <div class="bar-item">
                        <div class="bar" style="height: 90%"></div>
                        <div class="bar-label">2022</div>
                      </div>
                      <div class="bar-item">
                        <div class="bar" style="height: 70%"></div>
                        <div class="bar-label">2023</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- 环形数据统计 -->
                <div class="card">
                  <div class="card-header">技能评估</div>
                  <div class="card-body">
                    <div class="donut-chart">
                      <svg width="80" height="80" viewBox="0 0 80 80">
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#e0e0e0" stroke-width="8"/>
                        <circle cx="40" cy="40" r="32" fill="none" stroke="#3b82f6" stroke-width="8" 
                                stroke-dasharray="201" stroke-dashoffset="40" stroke-linecap="round"
                                transform="rotate(-90 40 40)"/>
                        <text x="40" y="45" text-anchor="middle" font-size="16" fill="#333" font-weight="bold">80%</text>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 键盘底座 -->
        <div class="laptop-base"></div>
      </div>
    </div>
    
    <!-- 右上角AI机器人助手 -->
    <div class="ai-robot">
      <div class="robot-body">
        <!-- 机器人头部 -->
        <div class="robot-head">
          <!-- 眼睛 -->
          <div class="robot-eyes">
            <div class="eye left"></div>
            <div class="eye right"></div>
          </div>
          <!-- 嘴巴 -->
          <div class="robot-mouth"></div>
        </div>
        <!-- 机器人天线 -->
        <div class="robot-antenna">
          <div class="antenna-ball"></div>
        </div>
      </div>
    </div>
    
    <!-- 右侧悬浮简历文档 -->
    <div class="floating-documents">
      <!-- 白色简历卡片 -->
      <div class="doc-card doc-white">
        <div class="doc-header">
          <div class="doc-title">AI</div>
        </div>
        <div class="doc-lines">
          <div class="doc-line"></div>
          <div class="doc-line short"></div>
          <div class="doc-line"></div>
          <div class="doc-line short"></div>
        </div>
      </div>
      
      <!-- 蓝色半透明模板卡片 -->
      <div class="doc-card doc-blue">
        <div class="doc-header">
          <div class="doc-title">Template</div>
        </div>
        <div class="doc-lines">
          <div class="doc-line"></div>
          <div class="doc-line short"></div>
          <div class="doc-line"></div>
          <div class="doc-line short"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.smart-resume-illustration {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* 背景渐变 */
.illustration-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #7dd3fc 100%);
  z-index: 0;
}

/* 左上角标题 */
.illustration-title {
  position: absolute;
  top: 20px;
  left: 20px;
  font-size: 28px;
  font-weight: 800;
  color: #1e293b;
  z-index: 10;
  letter-spacing: 1px;
}

/* 笔记本电脑容器 */
.laptop-container {
  position: relative;
  z-index: 5;
  transform: scale(1);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

/* 笔记本电脑 */
.laptop {
  position: relative;
  width: 500px;
}

/* 屏幕 */
.laptop-screen {
  position: relative;
  width: 100%;
  height: 320px;
  background: #1e293b;
  border-radius: 12px 12px 0 0;
  padding: 8px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

/* 键盘底座 */
.laptop-base {
  width: 540px;
  height: 16px;
  background: linear-gradient(180deg, #64748b 0%, #475569 100%);
  border-radius: 0 0 8px 8px;
  margin-left: -20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

/* Web应用界面 */
.app-interface {
  width: 100%;
  height: 100%;
  background: #ffffff;
  border-radius: 8px;
  display: flex;
  overflow: hidden;
}

/* 左侧导航栏 */
.sidebar {
  width: 60px;
  background: #f1f5f9;
  border-right: 1px solid #e2e8f0;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.sidebar-item {
  width: 44px;
  height: 44px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s ease;
}

.sidebar-item:hover {
  background: #e2e8f0;
  color: #3b82f6;
}

.sidebar-item.active {
  background: #3b82f6;
  color: #ffffff;
}

/* 主内容区 */
.main-content {
  flex: 1;
  padding: 12px;
  overflow-y: auto;
}

/* 顶部蓝色横幅 */
.top-banner {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}

.banner-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-name {
  color: #ffffff;
  font-size: 14px;
  font-weight: 600;
}

.user-position {
  color: rgba(255, 255, 255, 0.8);
  font-size: 12px;
}

.banner-buttons {
  display: flex;
  gap: 8px;
}

.btn-primary, .btn-secondary {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.btn-primary {
  background: #ffffff;
  color: #3b82f6;
}

.btn-primary:hover {
  background: #f0f9ff;
  transform: translateY(-1px);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.2);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* 卡片容器 */
.cards-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.card-header {
  background: #f8fafc;
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 600;
  color: #334155;
  border-bottom: 1px solid #e2e8f0;
}

.card-body {
  padding: 10px;
}

/* 表单字段 */
.form-row {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.form-row:last-child {
  margin-bottom: 0;
}

.form-field {
  flex: 1;
}

.field-label {
  font-size: 10px;
  color: #64748b;
  margin-bottom: 4px;
}

.field-value {
  font-size: 11px;
  color: #334155;
  background: #f8fafc;
  padding: 4px 8px;
  border-radius: 4px;
}

/* 进度条 */
.progress-item {
  margin-bottom: 8px;
}

.progress-item:last-child {
  margin-bottom: 0;
}

.progress-label {
  font-size: 10px;
  color: #334155;
  margin-bottom: 4px;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: #e2e8f0;
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
  border-radius: 3px;
  transition: width 0.3s ease;
}

/* 柱状图 */
.bar-chart {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  height: 60px;
  padding-top: 10px;
}

.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.bar {
  width: 24px;
  background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%);
  border-radius: 4px 4px 0 0;
  transition: height 0.3s ease;
}

.bar-label {
  font-size: 10px;
  color: #64748b;
}

/* 环形图 */
.donut-chart {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* AI机器人 */
.ai-robot {
  position: absolute;
  top: 40px;
  right: 60px;
  z-index: 10;
  animation: robotFloat 4s ease-in-out infinite;
}

@keyframes robotFloat {
  0%, 100% { transform: translateY(0) rotate(-5deg); }
  50% { transform: translateY(-15px) rotate(5deg); }
}

.robot-body {
  position: relative;
}

.robot-head {
  width: 80px;
  height: 70px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px;
  position: relative;
}

.robot-eyes {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
}

.eye {
  width: 18px;
  height: 18px;
  background: #3b82f6;
  border-radius: 50%;
  animation: blink 3s ease-in-out infinite;
}

@keyframes blink {
  0%, 45%, 55%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(0.1); }
}

.robot-mouth {
  width: 24px;
  height: 8px;
  background: #e2e8f0;
  border-radius: 0 0 12px 12px;
}

.robot-antenna {
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 20px;
  background: #94a3b8;
  border-radius: 2px;
}

.antenna-ball {
  position: absolute;
  top: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 12px;
  height: 12px;
  background: #3b82f6;
  border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: translateX(-50%) scale(1); opacity: 1; }
  50% { transform: translateX(-50%) scale(1.2); opacity: 0.8; }
}

/* 悬浮文档 */
.floating-documents {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 8;
}

.doc-card {
  width: 120px;
  height: 150px;
  background: #ffffff;
  border-radius: 8px;
  padding: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  margin-bottom: 16px;
  position: relative;
}

.doc-white {
  animation: docFloat1 3s ease-in-out infinite;
}

.doc-blue {
  animation: docFloat2 3s ease-in-out infinite 0.5s;
  background: rgba(59, 130, 246, 0.1);
  backdrop-filter: blur(4px);
}

@keyframes docFloat1 {
  0%, 100% { transform: translateY(0) rotate(-3deg); }
  50% { transform: translateY(-8px) rotate(3deg); }
}

@keyframes docFloat2 {
  0%, 100% { transform: translateY(0) rotate(2deg); }
  50% { transform: translateY(-6px) rotate(-2deg); }
}

.doc-header {
  margin-bottom: 12px;
}

.doc-title {
  font-size: 14px;
  font-weight: 700;
  color: #3b82f6;
}

.doc-lines {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.doc-line {
  width: 100%;
  height: 6px;
  background: #e2e8f0;
  border-radius: 3px;
}

.doc-line.short {
  width: 70%;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .laptop {
    width: 350px;
  }
  
  .laptop-screen {
    height: 240px;
  }
  
  .laptop-base {
    width: 380px;
  }
  
  .cards-container {
    grid-template-columns: 1fr;
  }
  
  .ai-robot {
    right: 20px;
    top: 20px;
    transform: scale(0.8);
  }
  
  .floating-documents {
    right: 10px;
    transform: translateY(-50%) scale(0.8);
  }
  
  .illustration-title {
    font-size: 20px;
    top: 10px;
    left: 10px;
  }
}
</style>
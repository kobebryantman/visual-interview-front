<template>
  <div class="ai-interviewer-illustration">
    <!-- 背景渐变 -->
    <div class="illustration-background"></div>
    
    <!-- 中心主体：电脑显示器 -->
    <div class="monitor-container">
      <div class="monitor">
        <!-- 显示器边框 -->
        <div class="monitor-frame">
          <!-- 屏幕 -->
          <div class="monitor-screen">
            <!-- AI机器人面试官 -->
            <div class="ai-interviewer">
              <!-- 机器人头部 -->
              <div class="robot-head">
                <!-- 眼睛 -->
                <div class="robot-eyes">
                  <div class="eye left"></div>
                  <div class="eye right"></div>
                </div>
                <!-- 嘴巴 -->
                <div class="robot-mouth"></div>
                <!-- 装饰灯 -->
                <div class="robot-lights">
                  <div class="light light-1"></div>
                  <div class="light light-2"></div>
                  <div class="light light-3"></div>
                </div>
              </div>
              <!-- 机器人身体 -->
              <div class="robot-body">
                <div class="robot-chest"></div>
              </div>
            </div>
            
            <!-- 笔记本电脑 -->
            <div class="laptop-on-desk">
              <div class="laptop-screen-small"></div>
              <div class="laptop-base-small"></div>
            </div>
          </div>
        </div>
        
        <!-- 显示器底座 -->
        <div class="monitor-stand"></div>
        <div class="monitor-base"></div>
      </div>
    </div>
    
    <!-- 前景人物：亚洲女性 -->
    <div class="interviewee">
      <!-- 办公椅 -->
      <div class="office-chair">
        <div class="chair-back"></div>
        <div class="chair-seat"></div>
        <div class="chair-base"></div>
      </div>
      
      <!-- 人物 -->
      <div class="person">
        <!-- 头部 -->
        <div class="person-head">
          <!-- 脸部 -->
          <div class="face">
            <!-- 眼睛 -->
            <div class="eyes">
              <div class="eye left"></div>
              <div class="eye right"></div>
            </div>
            <!-- 眉毛 -->
            <div class="eyebrows">
              <div class="eyebrow left"></div>
              <div class="eyebrow right"></div>
            </div>
            <!-- 鼻子 -->
            <div class="nose"></div>
            <!-- 嘴巴 -->
            <div class="mouth"></div>
          </div>
          <!-- 头发（低马尾）-->
          <div class="hair"></div>
          <div class="hair-bun"></div>
        </div>
        <!-- 身体（黑色西装套裙）-->
        <div class="person-body">
          <!-- 颈部 -->
          <div class="neck"></div>
          <!-- 西装外套 -->
          <div class="jacket">
            <!-- 领子 -->
            <div class="jacket-collar"></div>
            <!-- 纽扣 -->
            <div class="jacket-buttons">
              <div class="button"></div>
              <div class="button"></div>
              <div class="button"></div>
            </div>
          </div>
          <!-- 西装裙 -->
          <div class="skirt"></div>
        </div>
      </div>
    </div>
    
    <!-- 交互气泡 -->
    <div class="speech-bubbles">
      <!-- 左上方气泡 -->
      <div class="bubble bubble-left-top">
        <div class="bubble-content">
          <div class="bubble-text">请介绍你的项目经验</div>
        </div>
        <div class="bubble-arrow"></div>
      </div>
      
      <!-- 右上方气泡 -->
      <div class="bubble bubble-right-top">
        <div class="bubble-content">
          <div class="bubble-text">回答结构清晰，建议补充数据支撑</div>
        </div>
        <div class="bubble-arrow"></div>
      </div>
    </div>
    
    <!-- 代码片段装饰 -->
    <div class="code-decorations">
      <!-- 左下方代码 -->
      <div class="code-block code-left">
        <div class="code-line line-1"></div>
        <div class="code-line line-2"></div>
        <div class="code-line line-3"></div>
        <div class="code-line line-4"></div>
      </div>
      
      <!-- 右下方代码 -->
      <div class="code-block code-right">
        <div class="code-line line-5"></div>
        <div class="code-line line-6"></div>
        <div class="code-line line-7"></div>
        <div class="code-line line-8"></div>
      </div>
    </div>
    
    <!-- 功能标签 -->
    <div class="feature-labels">
      <!-- 左下角标签 -->
      <div class="label-main">
        基于大语言模型
      </div>
      
      <!-- 右下角标签组 -->
      <div class="label-group">
        <div class="label-item">模拟真实面试场景</div>
        <div class="label-item">专业提问</div>
        <div class="label-item">及时反馈</div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ai-interviewer-illustration {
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

/* 显示器容器 */
.monitor-container {
  position: relative;
  z-index: 5;
  transform: scale(1);
  animation: monitorFloat 4s ease-in-out infinite;
}

@keyframes monitorFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

/* 显示器 */
.monitor {
  position: relative;
  width: 400px;
}

/* 显示器边框 */
.monitor-frame {
  width: 100%;
  height: 280px;
  background: linear-gradient(145deg, #1e40af, #3b82f6);
  border-radius: 16px;
  padding: 12px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
}

/* 屏幕 */
.monitor-screen {
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, #f0f9ff 0%, #e0f2fe 100%);
  border-radius: 12px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
}

/* AI机器人面试官 */
.ai-interviewer {
  position: relative;
  z-index: 2;
}

/* 机器人头部 */
.robot-head {
  width: 100px;
  height: 90px;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.3);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px;
  position: relative;
}

/* 机器人眼睛 */
.robot-eyes {
  display: flex;
  gap: 20px;
  margin-bottom: 12px;
}

.eye {
  width: 24px;
  height: 24px;
  background: #3b82f6;
  border-radius: 50%;
  animation: blink 4s ease-in-out infinite;
  box-shadow: 0 0 12px rgba(59, 130, 246, 0.6);
}

@keyframes blink {
  0%, 45%, 55%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(0.1); }
}

/* 机器人嘴巴 */
.robot-mouth {
  width: 32px;
  height: 10px;
  background: #e2e8f0;
  border-radius: 0 0 16px 16px;
}

/* 机器人装饰灯 */
.robot-lights {
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
}

.light {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  animation: lightPulse 2s ease-in-out infinite;
}

.light-1 {
  background: #3b82f6;
  animation-delay: 0s;
}

.light-2 {
  background: #60a5fa;
  animation-delay: 0.3s;
}

.light-3 {
  background: #93c5fd;
  animation-delay: 0.6s;
}

@keyframes lightPulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(0.9); }
}

/* 机器人身体 */
.robot-body {
  margin-top: -8px;
}

.robot-chest {
  width: 80px;
  height: 60px;
  background: linear-gradient(180deg, #ffffff 0%, #f1f5f9 100%);
  border-radius: 0 0 16px 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: relative;
}

/* 笔记本电脑 */
.laptop-on-desk {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
}

.laptop-screen-small {
  width: 80px;
  height: 50px;
  background: #1e293b;
  border-radius: 6px 6px 0 0;
  border: 2px solid #334155;
}

.laptop-base-small {
  width: 100px;
  height: 6px;
  background: #475569;
  border-radius: 0 0 4px 4px;
  margin-left: -10px;
}

/* 显示器底座 */
.monitor-stand {
  width: 60px;
  height: 40px;
  background: linear-gradient(180deg, #3b82f6 0%, #1e40af 100%);
  margin: 0 auto;
  clip-path: polygon(10% 0%, 90% 0%, 100% 100%, 0% 100%);
}

.monitor-base {
  width: 140px;
  height: 12px;
  background: linear-gradient(180deg, #3b82f6 0%, #1e40af 100%);
  border-radius: 6px;
  margin: 0 auto;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

/* 前景人物 */
.interviewee {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  animation: personFloat 5s ease-in-out infinite;
}

@keyframes personFloat {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(-5px); }
}

/* 办公椅 */
.office-chair {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1;
}

.chair-back {
  width: 80px;
  height: 120px;
  background: linear-gradient(180deg, #3b82f6 0%, #2563eb 100%);
  border-radius: 12px 12px 0 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.chair-seat {
  width: 90px;
  height: 20px;
  background: linear-gradient(180deg, #3b82f6 0%, #1e40af 100%);
  border-radius: 8px;
  margin-left: -5px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.chair-base {
  width: 100px;
  height: 8px;
  background: #64748b;
  border-radius: 4px;
  margin-left: -10px;
  margin-top: 4px;
}

/* 人物 */
.person {
  position: relative;
  z-index: 3;
}

/* 头部 */
.person-head {
  width: 60px;
  height: 70px;
  position: relative;
  margin-left: 10px;
}

/* 脸部 */
.face {
  position: absolute;
  width: 50px;
  height: 55px;
  background: #fde2d0;
  border-radius: 25px 25px 20px 20px;
  top: 8px;
  left: 5px;
  z-index: 2;
}

/* 眼睛 */
.eyes {
  position: absolute;
  top: 18px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 14px;
}

.eye {
  width: 8px;
  height: 8px;
  background: #1a1a1a;
  border-radius: 50%;
  animation: blink 4s ease-in-out infinite;
}

@keyframes blink {
  0%, 45%, 55%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(0.1); }
}

/* 眉毛 */
.eyebrows {
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 14px;
}

.eyebrow {
  width: 10px;
  height: 3px;
  background: #1a1a1a;
  border-radius: 2px;
}

/* 鼻子 */
.nose {
  position: absolute;
  top: 28px;
  left: 50%;
  transform: translateX(-50%);
  width: 6px;
  height: 8px;
  background: #f5c4b0;
  border-radius: 3px;
}

/* 嘴巴 */
.mouth {
  position: absolute;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  width: 12px;
  height: 6px;
  background: #e8a090;
  border-radius: 0 0 6px 6px;
}

/* 头发 */
.hair {
  position: absolute;
  width: 58px;
  height: 50px;
  background: #1a1a1a;
  border-radius: 29px 29px 0 0;
  top: 0;
  left: 1px;
  z-index: 3;
}

.hair-bun {
  position: absolute;
  width: 35px;
  height: 30px;
  background: #1a1a1a;
  border-radius: 50%;
  bottom: -15px;
  left: 12px;
  z-index: 1;
}

/* 身体 */
.person-body {
  position: relative;
  margin-top: -5px;
}

/* 颈部 */
.neck {
  width: 20px;
  height: 15px;
  background: #fde2d0;
  margin: 0 auto;
  margin-top: -8px;
  z-index: 1;
  position: relative;
}

/* 西装外套 */
.jacket {
  width: 90px;
  height: 100px;
  background: linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%);
  border-radius: 10px 10px 0 0;
  margin-left: -15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;
}

/* 西装领子 */
.jacket-collar {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 30px;
  height: 20px;
  display: flex;
  justify-content: center;
  gap: 2px;
}

.jacket-collar::before,
.jacket-collar::after {
  content: '';
  width: 14px;
  height: 18px;
  background: #2a2a2a;
  clip-path: polygon(0 0, 100% 0, 85% 100%, 15% 100%);
}

/* 西装纽扣 */
.jacket-buttons {
  position: absolute;
  top: 30px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.button {
  width: 6px;
  height: 6px;
  background: #3a3a3a;
  border-radius: 50%;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}

/* 西装裙 */
.skirt {
  width: 85px;
  height: 80px;
  background: linear-gradient(180deg, #1a1a1a 0%, #0a0a0a 100%);
  margin-left: -12px;
  clip-path: polygon(0 0, 100% 0, 90% 100%, 10% 100%);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;
}

/* 交互气泡 */
.speech-bubbles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 15;
}

.bubble {
  position: absolute;
  animation: bubbleFloat 3s ease-in-out infinite;
}

.bubble-left-top {
  top: 40px;
  left: 40px;
  animation-delay: 0s;
}

.bubble-right-top {
  top: 60px;
  right: 40px;
  animation-delay: 1.5s;
}

@keyframes bubbleFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

.bubble-content {
  background: #ffffff;
  padding: 12px 16px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  position: relative;
  min-width: 140px;
}

.bubble-text {
  font-size: 13px;
  color: #1e293b;
  font-weight: 500;
  line-height: 1.4;
}

.bubble-arrow {
  position: absolute;
  bottom: -8px;
  left: 20px;
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 8px solid #ffffff;
}

.bubble-right-top .bubble-arrow {
  left: auto;
  right: 20px;
}

/* 代码片段装饰 */
.code-decorations {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 3;
}

.code-block {
  position: absolute;
  bottom: 40px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  animation: codeFloat 4s ease-in-out infinite;
}

.code-left {
  left: 30px;
  animation-delay: 0s;
}

.code-right {
  right: 30px;
  animation-delay: 2s;
}

@keyframes codeFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.code-line {
  height: 8px;
  border-radius: 4px;
  animation: codePulse 2s ease-in-out infinite;
}

.line-1 { width: 120px; background: #3b82f6; animation-delay: 0s; }
.line-2 { width: 90px; background: #60a5fa; animation-delay: 0.2s; }
.line-3 { width: 110px; background: #93c5fd; animation-delay: 0.4s; }
.line-4 { width: 80px; background: #bfdbfe; animation-delay: 0.6s; }

.line-5 { width: 100px; background: #3b82f6; animation-delay: 1s; }
.line-6 { width: 130px; background: #60a5fa; animation-delay: 1.2s; }
.line-7 { width: 85px; background: #93c5fd; animation-delay: 1.4s; }
.line-8 { width: 95px; background: #bfdbfe; animation-delay: 1.6s; }

@keyframes codePulse {
  0%, 100% { opacity: 0.8; }
  50% { opacity: 1; }
}

/* 功能标签 */
.feature-labels {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 20;
}

.label-main {
  position: absolute;
  bottom: 30px;
  left: 30px;
  font-size: 16px;
  font-weight: 800;
  color: #1e293b;
  background: rgba(255, 255, 255, 0.95);
  padding: 10px 16px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  animation: labelFloat 3s ease-in-out infinite;
}

.label-group {
  position: absolute;
  bottom: 30px;
  right: 30px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  animation: labelFloat 3s ease-in-out infinite 1.5s;
}

@keyframes labelFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

.label-item {
  font-size: 13px;
  font-weight: 600;
  color: #3b82f6;
  background: rgba(255, 255, 255, 0.95);
  padding: 8px 14px;
  border-radius: 6px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border-left: 3px solid #3b82f6;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .monitor {
    width: 300px;
  }
  
  .monitor-frame {
    height: 220px;
  }
  
  .monitor-stand {
    width: 50px;
    height: 35px;
  }
  
  .monitor-base {
    width: 120px;
  }
  
  .interviewee {
    left: 50%;
    transform: translateX(-50%) scale(0.8);
  }
  
  .bubble {
    transform: scale(0.8);
  }
  
  .bubble-left-top {
    top: 20px;
    left: 20px;
  }
  
  .bubble-right-top {
    top: 30px;
    right: 20px;
  }
  
  .code-block {
    transform: scale(0.8);
  }
  
  .code-left {
    left: 10px;
    bottom: 20px;
  }
  
  .code-right {
    right: 10px;
    bottom: 20px;
  }
  
  .label-main {
    font-size: 14px;
    bottom: 20px;
    left: 10px;
    padding: 8px 12px;
  }
  
  .label-group {
    right: 10px;
    bottom: 20px;
    transform: scale(0.9);
  }
  
  .label-item {
    font-size: 11px;
    padding: 6px 10px;
  }
}
</style>
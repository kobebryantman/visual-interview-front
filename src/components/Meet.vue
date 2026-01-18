<!-- TencentMeet.vue -->
<template>
  <div class="tm-wrap">
    <!-- 顶部栏 -->
    <header class="tm-header">
      <div class="left">会议 123-456-789</div>
      <div class="center">09:41</div>
      <div class="right">
        <span class="net">网络良好</span>
        <i class="i-record" />
        <i class="i-users" />
      </div>
    </header>

    <!-- 主区域：大画面 + 右侧悬浮 -->
    <main class="tm-main">
      <!-- 左侧大画面 -->
      <div class="stage">
        <slot name="stage" /><!-- 插你的摄像头 -->
      </div>

      <!-- 右侧悬浮列表 -->
      <aside class="side">
        <div class="side-item" v-for="i in 3" :key="i">
          <slot name="side" :index="i" /><!-- 插小摄像头 -->
          <span class="name">用户{{ i }}</span>
        </div>
      </aside>
    </main>

    <!-- 底部控制条 -->
    <footer class="tm-footer">
      <div class="ctrl-left">
        <TmBtn icon="i-mic" />
        <TmBtn icon="i-cam" />
      </div>

      <div class="ctrl-center">
        <TmBtn icon="i-share" text="共享屏幕" />
        <TmBtn icon="i-record" text="录制" />
        <TmBtn icon="i-invite" text="邀请" />
      </div>

      <div class="ctrl-right">
        <TmBtn icon="i-more" />
        <TmBtn icon="i-end" text="结束会议" danger />
      </div>
    </footer>
  </div>
</template>


<!-- 子组件：按钮 -->
<script lang="ts"  name="TmBtn" setup>
defineProps<{
  icon: string
  text?: string
  danger?: boolean
}>()
</script>

<style scoped>
/* 变量 */
:root {
  --bg: #181818;
  --header: #242424;
  --footer: #242424;
  --primary: #06b881;
  --danger: #f45d5d;
  --text: #ffffffe0;
  --radius: 6px;
  --gap: 8px;
}

.tm-wrap {
  height: 100vh;
  background: var(--bg);
  color: var(--text);
  display: flex;
  flex-direction: column;
}

/* 顶部栏 */
.tm-header {
  height: 48px;
  background: var(--header);
  display: flex;
  align-items: center;
  padding: 0 16px;
  font-size: 14px;
}
.tm-header .left,
.tm-header .right {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
}
.tm-header .center {
  flex: 1;
  text-align: center;
  font-weight: 500;
}
.net {
  font-size: 12px;
  color: #06b881;
}
.i-record::before {
  content: "🔴";
  font-size: 12px;
}
.i-users::before {
  content: "👥";
}

/* 主区域 */
.tm-main {
  flex: 1;
  display: flex;
  padding: var(--gap);
  gap: var(--gap);
}
.stage {
  flex: 1;
  background: #000;
  border-radius: var(--radius);
  position: relative;
  overflow: hidden;
}
.side {
  width: 200px;
  display: flex;
  flex-direction: column;
  gap: var(--gap);
}
.side-item {
  position: relative;
  background: #000;
  border-radius: var(--radius);
  overflow: hidden;
  aspect-ratio: 16 / 9;
}
.name {
  position: absolute;
  left: 6px;
  bottom: 6px;
  font-size: 12px;
  background: rgba(0, 0, 0, 0.6);
  padding: 2px 6px;
  border-radius: 2px;
}

/* 底部控制条 */
.tm-footer {
  height: 64px;
  background: var(--footer);
  display: flex;
  align-items: center;
  padding: 0 24px;
}
.tm-footer > div {
  display: flex;
  align-items: center;
  gap: 12px;
}
.tm-footer .ctrl-center {
  flex: 1;
  justify-content: center;
}

/* 按钮 */
.tm-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border: none;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.1);
  color: var(--text);
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;
}
.tm-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}
.tm-btn.danger {
  background: var(--danger);
}
/* 简易 icon（emoji 占位，可换 svg） */
.i-mic::before   { content: "🎤"; }
.i-cam::before   { content: "📹"; }
.i-share::before { content: "🖥️"; }
.i-record::before{ content: "⏺️"; }
.i-invite::before{ content: "🔗"; }
.i-more::before  { content: "⋮"; }
.i-end::before   { content: "📞"; }
</style>
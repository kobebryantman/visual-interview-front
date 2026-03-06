# 视频背景导入说明

## 📁 文件结构

```
src/
├── assets/
│   └── videos/
│       └── background.mp4  # 视频文件（需要添加）
└── views/
    └── general/
        └── Home.vue  # 已更新
```

## 📋 导入步骤

### 1. 创建视频文件夹
在 `src/assets/` 下创建 `videos` 文件夹

### 2. 放置视频文件
将你的视频文件命名为 `background.mp4`，并复制到 `src/assets/videos/` 文件夹中

### 3. 代码已配置完成
Home.vue 已完成以下配置：
- ✅ 视频路径：`@/assets/videos/background.mp4`
- ✅ 自动播放：`autoplay`
- ✅ 静音：`muted`
- ✅ 不循环：无 `loop` 属性
- ✅ 停在最后一帧：`@ended` 事件处理
- ✅ 底层显示：`z-index: -1`
- ✅ 内容可覆盖：所有内容 `z-index: 100+`

## 🎬 视频属性说明

| 属性 | 值 | 说明 |
|------|-----|------|
| `autoplay` | 无 | 自动播放 |
| `muted` | 无 | 静音（必需，否则浏览器阻止自动播放） |
| `playsinline` | 无 | iOS 内联播放 |
| `preload` | `auto` | 预加载视频 |
| `@ended` | `handleVideoEnded` | 视频结束时停在最后一帧 |

## 🎨 层级结构

```
z-index: -1  → 视频背景（最底层）
z-index: 0    → 视频遮罩层
z-index: 1    → 粒子效果
z-index: 100  → 导航栏
z-index: 101  → 页面内容（可覆盖视频）
```

## 📝 推荐视频规格

- **格式**: MP4 (H.264 编码)
- **分辨率**: 1920x1080 或更高
- **时长**: 10-30 秒（循环播放建议更短）
- **文件大小**: 建议 < 10MB
- **帧率**: 30fps 或 60fps

## 🔧 自定义配置

### 调整视频遮罩亮度
修改 `.video-overlay` 的透明度：
```css
.video-overlay {
  background: rgba(0, 0, 0, 0.3);  /* 0.3 = 30% 透明度 */
}
```

### 调整视频覆盖模式
修改 `.background-video` 的 `object-fit`：
```css
.background-video {
  object-fit: cover;  /* 覆盖整个容器 */
  /* 或 */
  object-fit: contain;  /* 保持比例，可能留白边 */
  /* 或 */
  object-fit: fill;    /* 拉伸填满 */
}
```

## 🚀 使用方法

1. 将视频文件复制到 `src/assets/videos/background.mp4`
2. 启动开发服务器：`npm run dev`
3. 视频将自动播放并停在最后一帧

## ⚠️ 注意事项

1. **浏览器策略**：现代浏览器要求用户与页面交互后才能播放带声音的视频
2. **静音播放**：当前配置为静音，确保自动播放成功
3. **文件路径**：确保视频文件名和路径完全匹配
4. **视频格式**：使用 H.264 编码的 MP4 格式，兼容性最好

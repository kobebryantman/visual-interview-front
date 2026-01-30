# Mediasoup 音频/视频模式使用指南

## 概述

Mediasoup 已支持音频和视频的独立控制，可以根据场景需求选择不同的模式。

## 配置选项

### 1. 完整模式（音频 + 视频）
```typescript
import { DEFAULT_CONFIG } from '@/utils/mediasoupConfig';
import MediasoupMediaManager from '@/utils/mediasoupMediaManager';

const mediaManager = new MediasoupMediaManager(DEFAULT_CONFIG);
await mediaManager.getLocalStream();  // 获取音频和视频流
```

### 2. 仅音频模式
```typescript
import { AUDIO_ONLY_CONFIG } from '@/utils/mediasoupConfig';
import MediasoupMediaManager from '@/utils/mediasoupMediaManager';

const mediaManager = new MediasoupMediaManager(AUDIO_ONLY_CONFIG);
await mediaManager.getLocalStream();  // 仅获取音频流
```

### 3. 仅视频模式
```typescript
import { VIDEO_ONLY_CONFIG } from '@/utils/mediasoupMediaManager';
import MediasoupMediaManager from '@/utils/mediasoupMediaManager';

const mediaManager = new MediasoupMediaManager(VIDEO_ONLY_CONFIG);
await mediaManager.getLocalStream();  // 仅获取视频流
```

## 使用场景

### 场景 1：语音面试（仅音频）

```typescript
import { AUDIO_ONLY_CONFIG } from '@/utils/mediasoupConfig';
import MediasoupMediaManager from '@/utils/mediasoupMediaManager';

class VoiceInterviewManager {
  private mediaManager: MediasoupMediaManager;
  private sendTransport: any;

  constructor() {
    // 使用仅音频配置
    this.mediaManager = new MediasoupMediaManager(AUDIO_ONLY_CONFIG);
  }

  async init() {
    // 1. 获取本地音频流
    const stream = await this.mediaManager.getLocalStream();

    // 2. 创建发送 Transport
    const sendTransportData = await axios.post('/api/mediasoup/create-transport', {
      transportType: 'webRtc',
      direction: 'send',
      roomId: 'room-123',
      peerId: 'peer-456',
    });

    this.sendTransport = device.createSendTransport(sendTransportData.data);
    await this.sendTransport.connect({
      dtlsParameters: sendTransportData.data.dtlsParameters,
    });

    // 3. 创建音频 Producer
    const producers = await this.mediaManager.createProducers(
      this.sendTransport,
      (kind, producerId) => {
        console.log(`${kind} producer created: ${producerId}`);
        // 通知服务器
        socketClient.emit('producer-created', {
          roomId: 'room-123',
          peerId: 'peer-456',
          producerId,
          kind,
        });
      },
    );

    console.log('Voice interview started');
  }

  async cleanup() {
    this.mediaManager.stopLocalStream();
  }
}

// 使用
const voiceInterview = new VoiceInterviewManager();
await voiceInterview.init();
```

### 场景 2：视频面试（音频 + 视频）

```typescript
import { DEFAULT_CONFIG } from '@/utils/mediasoupConfig';
import MediasoupMediaManager from '@/utils/mediasoupMediaManager';

class VideoInterviewManager {
  private mediaManager: MediasoupMediaManager;
  private sendTransport: any;

  constructor() {
    // 使用完整配置
    this.mediaManager = new MediasoupMediaManager(DEFAULT_CONFIG);
  }

  async init() {
    // 1. 获取本地音视频流
    const stream = await this.mediaManager.getLocalStream();

    // 2. 创建发送 Transport
    const sendTransportData = await axios.post('/api/mediasoup/create-transport', {
      transportType: 'webRtc',
      direction: 'send',
      roomId: 'room-123',
      peerId: 'peer-456',
    });

    this.sendTransport = device.createSendTransport(sendTransportData.data);
    await this.sendTransport.connect({
      dtlsParameters: sendTransportData.data.dtlsParameters,
    });

    // 3. 创建音频和视频 Producer
    const producers = await this.mediaManager.createProducers(
      this.sendTransport,
      (kind, producerId) => {
        console.log(`${kind} producer created: ${producerId}`);
        // 通知服务器
        socketClient.emit('producer-created', {
          roomId: 'room-123',
          peerId: 'peer-456',
          producerId,
          kind,
        });
      },
    );

    console.log('Video interview started');
  }

  async cleanup() {
    this.mediaManager.stopLocalStream();
  }
}

// 使用
const videoInterview = new VideoInterviewManager();
await videoInterview.init();
```

### 场景 3：动态切换模式

```typescript
import MediasoupMediaManager from '@/utils/mediasoupMediaManager';

class DynamicModeManager {
  private mediaManager: MediasoupMediaManager;
  private sendTransport: any;
  private audioProducer: any;
  private videoProducer: any;

  constructor() {
    this.mediaManager = new MediasoupMediaManager();
  }

  async init() {
    // 默认完整模式
    await this.switchToFullMode();
  }

  async switchToAudioOnly() {
    console.log('Switching to audio-only mode...');

    // 1. 停止当前视频 Producer
    if (this.videoProducer) {
      this.videoProducer.close();
      this.videoProducer = null;
    }

    // 2. 切换到仅音频模式
    await this.mediaManager.switchToAudioOnly();

    // 3. 重新创建音频 Producer
    if (this.sendTransport) {
      const producers = await this.mediaManager.createProducers(
        this.sendTransport,
        (kind, producerId) => {
          if (kind === 'audio') {
            this.audioProducer = { id: producerId };
            console.log('Audio producer recreated:', producerId);
          }
        },
      );
    }
  }

  async switchToVideoOnly() {
    console.log('Switching to video-only mode...');

    // 1. 停止当前音频 Producer
    if (this.audioProducer) {
      this.audioProducer.close();
      this.audioProducer = null;
    }

    // 2. 切换到仅视频模式
    await this.mediaManager.switchToVideoOnly();

    // 3. 重新创建视频 Producer
    if (this.sendTransport) {
      const producers = await this.mediaManager.createProducers(
        this.sendTransport,
        (kind, producerId) => {
          if (kind === 'video') {
            this.videoProducer = { id: producerId };
            console.log('Video producer recreated:', producerId);
          }
        },
      );
    }
  }

  async switchToFullMode() {
    console.log('Switching to full mode...');

    // 1. 停止当前 Producer
    if (this.audioProducer) {
      this.audioProducer.close();
      this.audioProducer = null;
    }
    if (this.videoProducer) {
      this.videoProducer.close();
      this.videoProducer = null;
    }

    // 2. 切换到完整模式
    await this.mediaManager.switchToFull();

    // 3. 重新创建音频和视频 Producer
    if (this.sendTransport) {
      const producers = await this.mediaManager.createProducers(
        this.sendTransport,
        (kind, producerId) => {
          if (kind === 'audio') {
            this.audioProducer = { id: producerId };
            console.log('Audio producer recreated:', producerId);
          } else if (kind === 'video') {
            this.videoProducer = { id: producerId };
            console.log('Video producer recreated:', producerId);
          }
        },
      );
    }
  }

  async toggleVideo() {
    if (this.mediaManager.hasVideo()) {
      await this.switchToAudioOnly();
    } else {
      await this.switchToFullMode();
    }
  }

  async toggleAudio() {
    if (this.mediaManager.hasAudio()) {
      await this.switchToVideoOnly();
    } else {
      await this.switchToFullMode();
    }
  }

  cleanup() {
    if (this.audioProducer) {
      this.audioProducer.close();
    }
    if (this.videoProducer) {
      this.videoProducer.close();
    }
    this.mediaManager.cleanup();
  }
}

// 使用示例
const manager = new DynamicModeManager();
await manager.init();

// 切换到仅音频
await manager.switchToAudioOnly();

// 切换回完整模式
await manager.switchToFullMode();

// 切换视频
await manager.toggleVideo();
```

### 场景 4：Vue 组件集成

```vue
<template>
  <div class="interview-controls">
    <div class="mode-selector">
      <button @click="switchToAudioOnly" :class="{ active: mode === 'audio' }">
        🎤 仅音频
      </button>
      <button @click="switchToFull" :class="{ active: mode === 'full' }">
        📹 完整模式
      </button>
    </div>

    <div class="media-preview">
      <video v-if="mediaManager.hasVideo()" ref="localVideo" autoplay muted></video>
      <div v-else class="audio-indicator">
        🎤 正在录音...
      </div>
    </div>

    <div class="toggle-controls">
      <button @click="toggleVideo">
        {{ mediaManager.hasVideo() ? '关闭视频' : '开启视频' }}
      </button>
      <button @click="toggleAudio">
        {{ mediaManager.hasAudio() ? '关闭音频' : '开启音频' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import MediasoupMediaManager from '@/utils/mediasoupMediaManager';
import { DEFAULT_CONFIG } from '@/utils/mediasoupConfig';

const mediaManager = ref(new MediasoupMediaManager(DEFAULT_CONFIG));
const mode = ref<'audio' | 'full'>('full');
const localVideo = ref<HTMLVideoElement>();

onMounted(async () => {
  const stream = await mediaManager.value.getLocalStream();

  if (localVideo.value) {
    localVideo.value.srcObject = stream;
  }
});

const switchToAudioOnly = async () => {
  await mediaManager.value.switchToAudioOnly();
  mode.value = 'audio';
};

const switchToFull = async () => {
  await mediaManager.value.switchToFull();
  mode.value = 'full';
};

const toggleVideo = async () => {
  await mediaManager.value.toggleVideo();
  mode.value = mediaManager.value.hasVideo() ? 'full' : 'audio';
};

const toggleAudio = async () => {
  await mediaManager.value.toggleAudio();
};

onUnmounted(() => {
  mediaManager.value.cleanup();
});
</script>

<style scoped>
.interview-controls {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
}

.mode-selector {
  display: flex;
  gap: 8px;
}

.mode-selector button {
  padding: 8px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.mode-selector button.active {
  background: #3b82f6;
  color: white;
  border-color: #3b82f6;
}

.media-preview {
  width: 100%;
  max-width: 640px;
  aspect-ratio: 16 / 9;
  background: #f1f5f9;
  border-radius: 12px;
  overflow: hidden;
}

.media-preview video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.audio-indicator {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  font-size: 24px;
  color: #64748b;
}

.toggle-controls {
  display: flex;
  gap: 8px;
}

.toggle-controls button {
  padding: 8px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.toggle-controls button:hover {
  background: #f1f5f9;
}
</style>
```

## API 参数说明

### 创建 Producer

```typescript
// 音频 Producer
await axios.post('/api/mediasoup/create-producer', {
  transportId: 'transport-id',
  rtpParameters: { /* RTP 参数 */ },
  kind: 'audio',  // ✅ 指定为音频
  roomId: 'room-123',
  peerId: 'peer-456',
});

// 视频 Producer
await axios.post('/api/mediasoup/create-producer', {
  transportId: 'transport-id',
  rtpParameters: { /* RTP 参数 */ },
  kind: 'video',  // ✅ 指定为视频
  roomId: 'room-123',
  peerId: 'peer-456',
});
```

### 创建 Consumer

```typescript
// 音频 Consumer
await axios.post('/api/mediasoup/create-consumer', {
  transportId: 'transport-id',
  producerId: 'audio-producer-id',
  rtpCapabilities: { /* RTP 能力 */ },
  roomId: 'room-123',
  peerId: 'peer-456',
});

// 视频 Consumer
await axios.post('/api/mediasoup/create-consumer', {
  transportId: 'transport-id',
  producerId: 'video-producer-id',
  rtpCapabilities: { /* RTP 能力 */ },
  roomId: 'room-123',
  peerId: 'peer-456',
});
```

## 注意事项

1. **权限管理**
   - 仅音频模式：需要麦克风权限
   - 仅视频模式：需要摄像头权限
   - 完整模式：需要麦克风和摄像头权限

2. **性能优化**
   - 仅音频模式：带宽消耗低，适合网络较差的环境
   - 仅视频模式：适合演示、教学场景
   - 完整模式：带宽消耗最高，需要稳定的网络

3. **用户体验**
   - 建议提供模式切换按钮，让用户自主选择
   - 切换模式时需要重新获取媒体流
   - 切换前应提示用户，避免意外中断

4. **错误处理**
   - 检查浏览器是否支持所需的媒体类型
   - 处理权限被拒绝的情况
   - 提供降级方案（如仅音频模式失败，提示用户检查设备）

## 总结

✅ **后端已支持**：`kind: 'audio' | 'video'` 参数
✅ **前端工具类**：`MediasoupMediaManager` 支持模式切换
✅ **配置预设**：`AUDIO_ONLY_CONFIG`、`VIDEO_ONLY_CONFIG`、`DEFAULT_CONFIG`
✅ **动态切换**：支持运行时切换音频/视频模式

根据你的场景选择合适的配置即可！

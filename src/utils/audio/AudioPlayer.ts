import { AudioDecoder } from './AudioDecoder';
import { type AudioConfig, type AudioPlayerState } from './types';

export class AudioPlayer {
  private state: AudioPlayerState;
  private volume: number = 1.0;
  // 简单的顺序播放队列，避免多个音频块同时播放
  private queue: AudioBuffer[] = [];

  constructor() {
    this.state = {
      isPlaying: false,
      audioContext: null,
      currentSource: null,
    };
  }

  getState(): AudioPlayerState {
    return { ...this.state };
  }

  isPlaying(): boolean {
    return this.state.isPlaying;
  }

  private initAudioContext(): AudioContext {
    if (!this.state.audioContext) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.state.audioContext = new AudioContextClass();
      console.log('[AudioPlayer] 创建 AudioContext');
    }

    const audioContext = this.state.audioContext;
    if (audioContext.state === 'suspended') {
      audioContext.resume();
      console.log('[AudioPlayer] 恢复 AudioContext');
    }

    return audioContext;
  }

  async play(audioBase64: string, config: AudioConfig): Promise<void> {
    console.log('[AudioPlayer] ========== 开始播放音频 ==========');
    console.log('[AudioPlayer] 音频格式:', config.format);
    console.log('[AudioPlayer] 采样率(config):', config.sampleRate);
    console.log('[AudioPlayer] Base64 数据长度:', audioBase64?.length);

    try {
      const audioContext = this.initAudioContext();

      const audioData = AudioDecoder.base64ToArrayBuffer(audioBase64);
      console.log('[AudioPlayer] base64 已转换为 ArrayBuffer, byteLength=', audioData.byteLength);

      let audioBuffer: AudioBuffer;
      if (config.format === 'pcm') {
        console.log('[AudioPlayer] 以 PCM 模式解码');
        const float32 = this.pcm16ToFloat32(audioData);
        const numChannels = 1;
        const buffer = audioContext.createBuffer(numChannels, float32.length, config.sampleRate);
        const channelData = buffer.getChannelData(0);
        channelData.set(float32);
        // 对每个块做一个非常短的淡入淡出，避免块边界出现“炸麦”点击
        this.applyFadeInOut(channelData, config.sampleRate);
        audioBuffer = buffer;
      } else {
        console.log('[AudioPlayer] 以通用解码(decodeAudioData)模式解码');
        audioBuffer = await AudioDecoder.decodeAudioData(audioContext, audioData);
      }

      // 如果当前正在播放，则排队，按顺序依次播放，避免并发播放叠在一起
      if (this.state.isPlaying && this.state.currentSource) {
        this.queue.push(audioBuffer);
        console.log('[AudioPlayer] 当前正在播放，将音频块加入队列，队列长度=', this.queue.length);
      } else {
        this.startSource(audioBuffer);
      }
    } catch (error) {
      console.error('[AudioPlayer] 播放音频失败:', error);
      this.state.isPlaying = false;
      throw error;
    }
  }

  private startSource(buffer: AudioBuffer): void {
    const audioContext = this.initAudioContext();
    const source = audioContext.createBufferSource();
    source.buffer = buffer;

    const gainNode = audioContext.createGain();
    gainNode.gain.value = this.volume;

    source.connect(gainNode);
    gainNode.connect(audioContext.destination);

    source.start(0);

    this.state.currentSource = source;
    this.state.isPlaying = true;
    console.log('[AudioPlayer] 音频开始播放');

    source.onended = () => {
      console.log('[AudioPlayer] 音频播放结束');
      // 播放结束后，如果队列中还有后续音频块，则自动播放下一个
      const next = this.queue.shift();
      if (next) {
        console.log('[AudioPlayer] 队列中存在后续音频块，继续播放，剩余队列长度=', this.queue.length);
        this.startSource(next);
      } else {
        this.state.isPlaying = false;
        this.state.currentSource = null;
      }
    };
  }

  /**
   * 将 16bit PCM (Little Endian) ArrayBuffer 转成 [-1.0, 1.0] 的 Float32Array
   */
  private pcm16ToFloat32(pcmData: ArrayBuffer): Float32Array {
    const dataView = new DataView(pcmData);
    const numSamples = pcmData.byteLength / 2;
    const float32 = new Float32Array(numSamples);

    for (let i = 0; i < numSamples; i++) {
      const s = dataView.getInt16(i * 2, true); // little-endian
      float32[i] = s / 0x8000;
    }

    console.log('[AudioPlayer] PCM16 已转换为 Float32, samples=', numSamples);
    return float32;
  }

  /**
   * 对单声道缓冲做极短淡入/淡出，平滑块的开头和结尾，减少点击/炸麦声。
   */
  private applyFadeInOut(samples: Float32Array, sampleRate: number): void {
    // 5ms 左右的淡入/淡出
    const fadeDurationSec = 0.005;
    const fadeSamples = Math.min(Math.floor(sampleRate * fadeDurationSec), Math.floor(samples.length / 2));
    if (fadeSamples <= 0) return;

        // 淡入
    for (let i = 0; i < fadeSamples; i++) {
      const gain = i / fadeSamples;
      const sample = samples[i];
      if (sample !== undefined) {
        samples[i] = sample * gain;
      }
    }

    // 淡出
    for (let i = 0; i < fadeSamples; i++) {
      const idx = samples.length - 1 - i;
      const gain = i / fadeSamples;
      const sample = samples[idx];
      if (sample !== undefined) {
        samples[idx] = sample * gain;
      }
    }
  }

  stop(): void {
    if (this.state.currentSource) {
      try {
        this.state.currentSource.stop();
        this.state.currentSource = null;
        this.state.isPlaying = false;
        this.queue = [];
        console.log('[AudioPlayer] 停止音频播放');
      } catch (error) {
        console.error('[AudioPlayer] 停止音频失败:', error);
      }
    }
  }

  pause(): void {
    if (this.state.audioContext) {
      this.state.audioContext.suspend();
      this.state.isPlaying = false;
      console.log('[AudioPlayer] 暂停音频播放');
    }
  }

  resume(): void {
    if (this.state.audioContext) {
      this.state.audioContext.resume();
      this.state.isPlaying = true;
      console.log('[AudioPlayer] 恢复音频播放');
    }
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    console.log('[AudioPlayer] 设置音量:', this.volume);
  }

  getVolume(): number {
    return this.volume;
  }

  cleanup(): void {
    this.stop();
    if (this.state.audioContext) {
      this.state.audioContext.close();
      this.state.audioContext = null;
      console.log('[AudioPlayer] 清理 AudioContext');
    }
  }
}

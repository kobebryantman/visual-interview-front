import type { MediasoupConfig } from './mediasoupConfig';
import { DEFAULT_CONFIG, AUDIO_ONLY_CONFIG, VIDEO_ONLY_CONFIG } from './mediasoupConfig';

export interface ScreenShareState {
  isSharing: boolean;
  stream: MediaStream | null;
  track: MediaStreamTrack | null;
}

export class MediasoupMediaManager {
  private config: MediasoupConfig;
  private localStream: MediaStream | null = null;
  private audioTrack: MediaStreamTrack | null = null;
  private videoTrack: MediaStreamTrack | null = null;
  
  // 屏幕共享状态
  private screenShareState: ScreenShareState = {
    isSharing: false,
    stream: null,
    track: null,
  };

  constructor(config: MediasoupConfig = DEFAULT_CONFIG) {
    this.config = config;
  }

  // ==================== 本地媒体流 ====================

  async getLocalStream(): Promise<MediaStream> {
    const constraints: MediaStreamConstraints = {};

    if (this.config.enableAudio) {
      constraints.audio = this.config.audioConstraints || {};
    }

    if (this.config.enableVideo) {
      constraints.video = this.config.videoConstraints || {};
    }

    try {
      this.localStream = await navigator.mediaDevices.getUserMedia(constraints);

      if (this.config.enableAudio) {
        this.audioTrack = this.localStream.getAudioTracks()[0] || null;
      }

      if (this.config.enableVideo) {
        this.videoTrack = this.localStream.getVideoTracks()[0] || null;
      }

      return this.localStream;
    } catch (error) {
      console.error('Failed to get local stream:', error);
      throw error;
    }
  }

  // ==================== Producer 创建 ====================

  async createProducers(
    sendTransport: any,
    onProducerCreated: (kind: 'audio' | 'video' | 'screen', producerId: string) => void,
  ): Promise<{ audioProducer?: any; videoProducer?: any }> {
    if (!this.localStream) {
      throw new Error('Local stream not initialized. Call getLocalStream() first.');
    }

    const result: { audioProducer?: any; videoProducer?: any } = {};

    if (this.config.enableAudio && this.audioTrack) {
      try {
        const audioProducer = await sendTransport.produce({
          track: this.audioTrack,
          kind: 'audio',
        });

        result.audioProducer = audioProducer;
        onProducerCreated('audio', audioProducer.id);

        console.log('Audio producer created:', audioProducer.id);
      } catch (error) {
        console.error('Failed to create audio producer:', error);
      }
    }

    if (this.config.enableVideo && this.videoTrack) {
      try {
        const videoProducer = await sendTransport.produce({
          track: this.videoTrack,
          kind: 'video',
        });

        result.videoProducer = videoProducer;
        onProducerCreated('video', videoProducer.id);

        console.log('Video producer created:', videoProducer.id);
      } catch (error) {
        console.error('Failed to create video producer:', error);
      }
    }

    return result;
  }

  // ==================== 屏幕共享 ====================

  /**
   * 开始屏幕共享
   */
  async startScreenShare(): Promise<MediaStream> {
    try {
      // 请求屏幕共享权限
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          cursor: 'always',
          displaySurface: 'monitor', // 可以是 'monitor', 'window', 'browser'
        } as any,
        audio: false, // 屏幕共享通常不需要音频，或者可以选择捕获系统音频
      });

      const screenTrack = screenStream.getVideoTracks()[0];
      
      if (!screenTrack) {
        throw new Error('无法获取屏幕共享轨道');
      }

      // 监听屏幕共享结束（用户点击停止共享按钮）
      screenTrack.onended = () => {
        console.log('Screen sharing stopped by user');
        this.stopScreenShare();
      };

      this.screenShareState = {
        isSharing: true,
        stream: screenStream,
        track: screenTrack,
      };

      console.log('Screen share started:', screenTrack.label);
      return screenStream;
    } catch (error) {
      console.error('Failed to start screen share:', error);
      throw error;
    }
  }

  /**
   * 停止屏幕共享
   */
  stopScreenShare(): void {
    if (this.screenShareState.track) {
      this.screenShareState.track.stop();
    }
    if (this.screenShareState.stream) {
      this.screenShareState.stream.getTracks().forEach(track => track.stop());
    }
    
    this.screenShareState = {
      isSharing: false,
      stream: null,
      track: null,
    };
    
    console.log('Screen share stopped');
  }

  /**
   * 创建屏幕共享 Producer
   */
  async createScreenShareProducer(
    sendTransport: any,
    onProducerCreated: (producerId: string) => void
  ): Promise<any> {
    if (!this.screenShareState.track) {
      throw new Error('Screen share not started');
    }

    try {
      const screenProducer = await sendTransport.produce({
        track: this.screenShareState.track,
        kind: 'video',
        appData: { type: 'screen-share' }, // 标记为屏幕共享
      });

      onProducerCreated(screenProducer.id);
      console.log('Screen share producer created:', screenProducer.id);
      
      return screenProducer;
    } catch (error) {
      console.error('Failed to create screen share producer:', error);
      throw error;
    }
  }

  getScreenShareState(): ScreenShareState {
    return { ...this.screenShareState };
  }

  isScreenSharing(): boolean {
    return this.screenShareState.isSharing;
  }

  getScreenTrack(): MediaStreamTrack | null {
    return this.screenShareState.track;
  }

  // ==================== 媒体控制 ====================

  stopLocalStream(): void {
    if (this.localStream) {
      this.localStream.getTracks().forEach((track) => {
        track.stop();
      });
      this.localStream = null;
      this.audioTrack = null;
      this.videoTrack = null;
      console.log('Local stream stopped');
    }
  }

  getAudioTrack(): MediaStreamTrack | null {
    return this.audioTrack;
  }

  getVideoTrack(): MediaStreamTrack | null {
    return this.videoTrack;
  }

  getCurrentLocalStream(): MediaStream | null {
    return this.localStream;
  }

  hasAudio(): boolean {
    return this.config.enableAudio && this.audioTrack !== null && this.audioTrack.enabled;
  }

  hasVideo(): boolean {
    return this.config.enableVideo && this.videoTrack !== null && this.videoTrack.enabled;
  }

  /**
   * 切换音频开关（静音/取消静音）
   */
  toggleAudio(): boolean {
    if (this.audioTrack) {
      this.audioTrack.enabled = !this.audioTrack.enabled;
      console.log('Audio enabled:', this.audioTrack.enabled);
      return this.audioTrack.enabled;
    }
    return false;
  }

  /**
   * 切换视频开关
   */
  toggleVideo(): boolean {
    if (this.videoTrack) {
      this.videoTrack.enabled = !this.videoTrack.enabled;
      console.log('Video enabled:', this.videoTrack.enabled);
      return this.videoTrack.enabled;
    }
    return false;
  }

  /**
   * 设置音频静音状态
   */
  setAudioMuted(muted: boolean): void {
    if (this.audioTrack) {
      this.audioTrack.enabled = !muted;
    }
  }

  /**
   * 设置视频开关状态
   */
  setVideoEnabled(enabled: boolean): void {
    if (this.videoTrack) {
      this.videoTrack.enabled = enabled;
    }
  }

  // ==================== 配置更新 ====================

  updateConfig(config: Partial<MediasoupConfig>): void {
    this.config = { ...this.config, ...config };
    console.log('Config updated:', this.config);
  }

  getConfig(): MediasoupConfig {
    return { ...this.config };
  }

  // ==================== 模式切换 ====================

  async switchToAudioOnly(): Promise<void> {
    this.stopLocalStream();
    this.config = AUDIO_ONLY_CONFIG;
    await this.getLocalStream();
  }

  async switchToVideoOnly(): Promise<void> {
    this.stopLocalStream();
    this.config = VIDEO_ONLY_CONFIG;
    await this.getLocalStream();
  }

  async switchToFull(): Promise<void> {
    this.stopLocalStream();
    this.config = DEFAULT_CONFIG;
    await this.getLocalStream();
  }

  // ==================== 清理 ====================

  cleanup(): void {
    this.stopLocalStream();
    this.stopScreenShare();
  }
}

export default MediasoupMediaManager;

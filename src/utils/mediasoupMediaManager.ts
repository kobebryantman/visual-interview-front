import type { MediasoupConfig } from './mediasoupConfig';
import { DEFAULT_CONFIG, AUDIO_ONLY_CONFIG, VIDEO_ONLY_CONFIG } from './mediasoupConfig';

export class MediasoupMediaManager {
  private config: MediasoupConfig;
  private localStream: MediaStream | null = null;
  private audioTrack: MediaStreamTrack | null = null;
  private videoTrack: MediaStreamTrack | null = null;

  constructor(config: MediasoupConfig = DEFAULT_CONFIG) {
    this.config = config;
  }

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

  async createProducers(
    sendTransport: any,
    onProducerCreated: (kind: 'audio' | 'video', producerId: string) => void,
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

  hasAudio(): boolean {
    return this.config.enableAudio && this.audioTrack !== null;
  }

  hasVideo(): boolean {
    return this.config.enableVideo && this.videoTrack !== null;
  }

  updateConfig(config: Partial<MediasoupConfig>): void {
    this.config = { ...this.config, ...config };
    console.log('Config updated:', this.config);
  }

  getConfig(): MediasoupConfig {
    return { ...this.config };
  }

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

  async toggleVideo(): Promise<void> {
    if (this.config.enableVideo) {
      this.stopLocalStream();
      this.config = AUDIO_ONLY_CONFIG;
    } else {
      this.stopLocalStream();
      this.config = DEFAULT_CONFIG;
    }
    await this.getLocalStream();
  }

  async toggleAudio(): Promise<void> {
    if (this.config.enableAudio) {
      this.stopLocalStream();
      this.config = VIDEO_ONLY_CONFIG;
    } else {
      this.stopLocalStream();
      this.config = DEFAULT_CONFIG;
    }
    await this.getLocalStream();
  }

  cleanup(): void {
    this.stopLocalStream();
  }
}

export default MediasoupMediaManager;

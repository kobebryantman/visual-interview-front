// src/components/interview/MediaService.ts
import { Device } from 'mediasoup-client';
import { mediasoupService } from '@/utils/mediasoupApi';

// 定义类型
interface Transport {
  id: string;
  on(event: string, listener: (...args: any[]) => void): void;
  close(): void;
  produce(options: any): Promise<any>;
  consume(options: any): Promise<any>;
}

interface Producer {
  id: string;
  kind: 'audio' | 'video';
  close(): void;
}

interface Consumer {
  id: string;
  close(): void;
  track?: MediaStreamTrack;
}

interface DtlsParameters {
  role: 'auto' | 'client' | 'server';
  fingerprints: Array<{
    algorithm: string;
    value: string;
  }>;
}

interface RtpParameters {
  codecs: Array<{
    mimeType: string;
    payloadType: number;
    clockRate: number;
    channels?: number;
    parameters?: Record<string, any>;
  }>;
  headerExtensions: Array<{
    id: number;
    uri: string;
    encrypte: boolean;
  }>;
  encodings: Array<{
    ssrc: number;
    codecPayloadType: number;
    fec?: {
      ssrc: number;
    };
    rtx?: {
      ssrc: number;
    };
    resolutionScale?: number;
    maxBitrate?: number;
  }>;
  rtcp: {
    cname: string;
    reducedSize: boolean;
  };
}

type MediaKind = 'audio' | 'video' | 'screen';

/**
 * 媒体服务
 * 负责管理音视频设备、媒体流、mediasoup 客户端等
 */
export class MediaService {
  private device: Device | null = null;
  private sendTransport: Transport | null = null;
  private recvTransport: Transport | null = null;
  private sendTransportId: string | null = null;
  private recvTransportId: string | null = null;
  private audioProducer: Producer | null = null;
  private videoProducer: Producer | null = null;
  private screenProducer: Producer | null = null;
  private consumers: Map<string, Consumer> = new Map();
  private producerIds: Map<Producer, string> = new Map();
  private audioDevices: MediaDeviceInfo[] = [];
  private videoDevices: MediaDeviceInfo[] = [];
  private selectedAudioDevice: string = '';
  private selectedVideoDevice: string = '';
  private audioEnabled: boolean = false;
  private videoEnabled: boolean = false;
  private audioStream: MediaStream | null = null;
  private videoStream: MediaStream | null = null;
  private screenShareStream: MediaStream | null = null;
  private currentRoomId: string = '';
  private currentPeerId: string = '';
  private onProducerCreatedCallback: ((producerId: string, kind: 'audio' | 'video' | 'screen') => void) | null = null;

  /**
   * 初始化 mediasoup 设备
   */
  async initialize() {
    try {
      const routerRtpCapabilities = await mediasoupService.getRouterRtpCapabilities();
      
      this.device = new Device();
      await this.device.load({
        routerRtpCapabilities
      });
      
      console.debug('Mediasoup device initialized successfully', {
        canProduceAudio: this.device.canProduce('audio'),
        canProduceVideo: this.device.canProduce('video'),
      });
    } catch (error) {
      console.error('Failed to initialize mediasoup device:', error);
      throw error;
    }
  }

  /**
   * 创建发送传输
   */
  async createSendTransport(roomId: string, peerId: string) {
    try {
      if (!this.device) {
        throw new Error('Mediasoup device not initialized');
      }

      // 保存房间和 peer 信息
      this.currentRoomId = roomId;
      this.currentPeerId = peerId;

      // 从服务器创建传输
      const transportOptions = await mediasoupService.createTransport(
        'webRtc',
        'send',
        roomId,
        peerId
      );

      console.debug('🔍 [DEBUG] Send transport options from backend:', transportOptions);
      console.debug('🔍 [DEBUG] Send transport ID:', transportOptions.id);

      // 保存后端返回的 transport ID
      this.sendTransportId = transportOptions.id;

      // 在客户端创建传输
      this.sendTransport = this.device.createSendTransport({
        id: transportOptions.id,
        iceParameters: transportOptions.iceParameters,
        iceCandidates: transportOptions.iceCandidates,
        dtlsParameters: transportOptions.dtlsParameters
      });

      // 处理传输连接
      this.sendTransport.on('connect', async ({ dtlsParameters }: { dtlsParameters: DtlsParameters }, callback: Function, errback: Function) => {
        try {
          await mediasoupService.connectTransport(transportOptions.id, dtlsParameters);
          callback();
        } catch (error) {
          errback(error);
        }
      });

      // 处理传输生产
      this.sendTransport.on('produce', async ({ kind, rtpParameters }: { kind: MediaKind; rtpParameters: RtpParameters }, callback: Function, errback: Function) => {
        try {
          console.debug('🔍 [DEBUG] Transport produce event triggered, kind:', kind);
          console.debug('🔍 [DEBUG] RTP parameters:', rtpParameters);
          
          const producerOptions = await mediasoupService.createProducer(
            transportOptions.id,
            rtpParameters,
            kind as 'audio' | 'video' | 'screen',
            roomId,
            peerId
          );
          
          console.debug('🔍 [DEBUG] Producer options returned from backend:', producerOptions);
          console.debug('🔍 [DEBUG] Producer ID:', producerOptions?.id);
          
          const callbackData = { producerId: producerOptions.id };
          console.debug('🔍 [DEBUG] Calling callback with:', callbackData);
          callback(callbackData);
          
          // 通知 producer 创建成功
          if (this.onProducerCreatedCallback) {
            this.onProducerCreatedCallback(producerOptions.id, kind as 'audio' | 'video' | 'screen');
          }
        } catch (error) {
          console.error('❌ [DEBUG] Error in produce handler:', error);
          errback(error);
        }
      });

      console.debug('Send transport created successfully');
      return this.sendTransport;
    } catch (error) {
      console.error('Failed to create send transport:', error);
      throw error;
    }
  }

  /**
   * 创建接收传输
   */
  async createRecvTransport(roomId: string, peerId: string) {
    try {
      console.debug('🔍 [DEBUG] Creating receive transport...');
      console.debug('🔍 [DEBUG] Room ID:', roomId);
      console.debug('🔍 [DEBUG] Peer ID:', peerId);
      
      if (!this.device) {
        throw new Error('Mediasoup device not initialized');
      }

      // 从服务器创建传输
      const transportOptions = await mediasoupService.createTransport(
        'webRtc',
        'recv',
        roomId,
        peerId
      );

      console.debug('🔍 [DEBUG] Receive transport options from backend:', transportOptions);
      console.debug('🔍 [DEBUG] Receive transport ID:', transportOptions.id);

      // 保存后端返回的 transport ID
      this.recvTransportId = transportOptions.id;

      // 在客户端创建传输
      this.recvTransport = this.device.createRecvTransport({
        id: transportOptions.id,
        iceParameters: transportOptions.iceParameters,
        iceCandidates: transportOptions.iceCandidates,
        dtlsParameters: transportOptions.dtlsParameters
      });

      console.debug('🔍 [DEBUG] Client receive transport created:', this.recvTransport.id);

      // 处理传输连接
      this.recvTransport.on('connect', async ({ dtlsParameters }: { dtlsParameters: DtlsParameters }, callback: Function, errback: Function) => {
        try {
          console.debug('🔍 [DEBUG] Receive transport connect event triggered');
          await mediasoupService.connectTransport(transportOptions.id, dtlsParameters);
          callback();
        } catch (error) {
          console.error('❌ [DEBUG] Error in receive transport connect handler:', error);
          errback(error);
        }
      });

      console.debug('Receive transport created successfully');
      return this.recvTransport;
    } catch (error) {
      console.error('Failed to create receive transport:', error);
      throw error;
    }
  }

  /**
   * 开始音频流
   */
  async startAudio() {
    try {
      console.log('startAudio called, current audioEnabled:', this.audioEnabled);
      
      if (this.audioEnabled) {
        console.log('Audio is already enabled, skipping startAudio');
        return this.audioProducer; // Return existing producer instead of null
      }
      
      if (!this.sendTransport) {
        throw new Error('Send transport not created');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          deviceId: this.selectedAudioDevice ? { exact: this.selectedAudioDevice } : undefined,
          echoCancellation: true,
          noiseSuppression: true
        }
      });

      const audioTrack = stream.getAudioTracks()[0];
      if (!audioTrack) {
        throw new Error('No audio track found in stream');
      }

      this.audioProducer = await this.sendTransport.produce({
        track: audioTrack,
        kind: 'audio'
      });

      this.audioStream = stream;
      this.audioEnabled = true;
      console.log('Audio producer created successfully, new audioEnabled:', this.audioEnabled);
      return this.audioProducer;
    } catch (error) {
      console.error('Failed to start audio:', error);
      throw error;
    }
  }

  /**
   * 开始视频流
   * 如果摄像头不可用，会创建一个黑屏流继续传输
   */
  async startVideo() {
    try {
      console.log('startVideo called, current videoEnabled:', this.videoEnabled);
      
      if (this.videoEnabled) {
        console.log('Video is already enabled, skipping startVideo');
        return this.videoProducer; // Return existing producer instead of null
      }
      
      if (!this.sendTransport) {
        throw new Error('Send transport not created');
      }

      let videoTrack: MediaStreamTrack;

      try {
        // 尝试获取视频流
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            deviceId: this.selectedVideoDevice ? { exact: this.selectedVideoDevice } : undefined,
            width: { ideal: 1280 },
            height: { ideal: 720 },
            frameRate: { ideal: 30 }
          }
        });
        const videoTracks = stream.getVideoTracks();
        if (!videoTracks || videoTracks.length === 0) {
          throw new Error('No video tracks found in stream');
        }
        const track = videoTracks[0];
        if (!track) {
          throw new Error('Video track is undefined');
        }
        videoTrack = track;
        this.videoStream = stream;
        console.log('✅ Camera video track obtained');
      } catch (cameraError) {
        // 摄像头不可用，创建黑屏流
        console.warn('⚠️ Camera not available, creating black screen stream:', cameraError);
        videoTrack = this.createBlackScreenTrack();
        this.videoStream = new MediaStream([videoTrack]);
        console.log('✅ Black screen track created');
      }

      if (!videoTrack) {
        throw new Error('Failed to get or create video track');
      }

      this.videoProducer = await this.sendTransport.produce({
        track: videoTrack,
        kind: 'video'
      });

      this.videoEnabled = true;
      console.log('Video producer created successfully, new videoEnabled:', this.videoEnabled);
      return this.videoProducer;
    } catch (error) {
      console.error('Failed to start video:', error);
      throw error;
    }
  }

  /**
   * 创建黑屏视频轨道（用于摄像头不可用时的占位）
   */
  private createBlackScreenTrack(): MediaStreamTrack {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    
    if (ctx) {
      // 绘制黑屏
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // 添加提示文字
      ctx.fillStyle = '#666666';
      ctx.font = '20px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('摄像头未启用', canvas.width / 2, canvas.height / 2);
    }

    // 从 canvas 获取视频流
    const stream = canvas.captureStream(1); // 1 fps 足够用于黑屏
    const tracks = stream.getVideoTracks();
    if (!tracks || tracks.length === 0) {
      throw new Error('Failed to create black screen track');
    }
    const track = tracks[0];
    if (!track) {
      throw new Error('Black screen track is undefined');
    }
    
    // 每秒重绘一次（保持流活跃）
    const intervalId = setInterval(() => {
      if (track.readyState === 'ended') {
        clearInterval(intervalId);
      }
    }, 1000);

    return track;
  }

  /**
   * 开始屏幕共享
   */
  async startScreenShare() {
    try {
      if (!this.sendTransport) {
        throw new Error('Send transport not created');
      }

      console.log('🔍 [DEBUG] Starting screen share...');

      // 获取屏幕共享流
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: {
          echoCancellation: true,
          noiseSuppression: true
        }
      });

      console.log('🔍 [DEBUG] Screen share stream obtained:', stream);

      // 保存屏幕共享流
      this.screenShareStream = stream;

      // 创建屏幕共享轨道
      const screenTrack = stream.getVideoTracks()[0];
      if (!screenTrack) {
        throw new Error('No screen track found in stream');
      }

      console.log('🔍 [DEBUG] Screen track obtained:', screenTrack);

      // 创建一个 Promise 来等待 producer ID
      let producerIdResolver: (value: string) => void;
      const producerIdPromise = new Promise<string>((resolve) => {
        producerIdResolver = resolve;
      });

      // 临时替换 onProducerCreatedCallback
      const originalCallback = this.onProducerCreatedCallback;
      this.onProducerCreatedCallback = (producerId, kind) => {
        console.log('🔍 [DEBUG] onProducerCreatedCallback called:', { producerId, kind });
        // 只在创建视频 producer 时 resolve（屏幕共享是视频）
        if (kind === 'video' && producerIdResolver) {
          producerIdResolver(producerId);
        }
        if (originalCallback) {
          originalCallback(producerId, kind);
        }
      };

      // 创建生产者
      this.screenProducer = await this.sendTransport.produce({
        track: screenTrack,
        kind: 'video'
      });

      console.log('🔍 [DEBUG] Screen share producer created:', this.screenProducer);
      console.log('🔍 [DEBUG] Producer ID:', this.screenProducer?.id);
      console.log('🔍 [DEBUG] Producer kind:', this.screenProducer?.kind);
      console.log('🔍 [DEBUG] Producer type:', typeof this.screenProducer);
      console.log('🔍 [DEBUG] Producer properties:', Object.keys(this.screenProducer || {}));

      // 恢复原始回调
      this.onProducerCreatedCallback = originalCallback;

      // 等待 producer ID
      const producerId = await producerIdPromise;
      console.log('🔍 [DEBUG] Producer ID from callback:', producerId);

      // 保存 producer ID
      if (this.screenProducer) {
        this.producerIds.set(this.screenProducer, producerId);
      }

      console.log('Screen share producer created successfully');
      return this.screenProducer;
    } catch (error) {
      console.error('Failed to start screen share:', error);
      throw error;
    }
  }

  /**
   * 创建消费者（用于接收远程流）
   */
  async createConsumer(producerId: string, kind: 'audio' | 'video' | 'screen', roomId: string, peerId: string) {
    try {
      if (!this.recvTransport) {
        throw new Error('Receive transport not created');
      }

      if (!this.recvTransportId) {
        throw new Error('Receive transport ID not set');
      }

      console.debug('🔍 [DEBUG] createConsumer called with:', { producerId, kind, roomId, peerId });
      console.debug('🔍 [DEBUG] Client receive transport ID:', this.recvTransport.id);
      console.debug('🔍 [DEBUG] Backend receive transport ID:', this.recvTransportId);

      // mediasoup 中屏幕共享也是 video 类型，通过 appData 来区分
      const mediaKind = kind === 'screen' ? 'video' : kind;

      // 从后端获取 RTP 能力
      const rtpCapabilities = await mediasoupService.getRouterRtpCapabilities();
      console.debug('🔍 [DEBUG] RTP capabilities retrieved:', rtpCapabilities);

      // 调用后端 API 创建消费者，获取消费者参数
      const consumerParams = await mediasoupService.createConsumer(
        this.recvTransportId,
        producerId,
        rtpCapabilities,
        roomId,
        peerId,
        kind
      );
      
      console.debug('🔍 [DEBUG] Consumer params from backend:', consumerParams);

      if (!consumerParams) {
        throw new Error('Consumer params is undefined');
      }

      // 使用后端返回的参数在客户端创建消费者
      const consumer = await this.recvTransport.consume({
        id: consumerParams.id,
        producerId,
        kind: mediaKind,
        rtpParameters: consumerParams.rtpParameters,
        appData: { kind }
      });

      this.consumers.set(consumer.id, consumer);
      console.debug(`Consumer created for producer ${producerId} (${kind})`);

      // 恢复 consumer 以开始接收数据
      // 在 mediasoup 中，consumer 创建后默认是 paused 状态
      await consumer.resume();
      console.debug(`🔍 [DEBUG] Consumer resumed: ${consumer.id}`);

      // 返回消费者的流，用于显示远程视频
      return consumer.track ? new MediaStream([consumer.track]) : null;
    } catch (error) {
      console.error('Failed to create consumer:', error);
      throw error;
    }
  }

  /**
   * 停止音频
   */
  async stopAudio() {
    try {
      console.log('stopAudio called, current audioEnabled:', this.audioEnabled);
      
      if (!this.audioEnabled) {
        console.log('Audio is already disabled, skipping stopAudio');
        return;
      }
      
      if (this.audioProducer) {
        this.audioProducer.close();
        this.audioProducer = null;
      }
      
      if (this.audioStream) {
        const audioTracks = this.audioStream.getAudioTracks();
        audioTracks.forEach(track => {
          track.stop();
        });
        this.audioStream = null;
      }
      
      this.audioEnabled = false;
      console.log('Audio stopped, new audioEnabled:', this.audioEnabled);
    } catch (error) {
      console.error('Failed to stop audio:', error);
      throw error;
    }
  }

  /**
   * 停止视频
   */
  async stopVideo() {
    try {
      console.log('stopVideo called, current videoEnabled:', this.videoEnabled);
      
      if (!this.videoEnabled) {
        console.log('Video is already disabled, skipping stopVideo');
        return;
      }
      
      if (this.videoProducer) {
        this.videoProducer.close();
        this.videoProducer = null;
      }
      
      if (this.videoStream) {
        const videoTracks = this.videoStream.getVideoTracks();
        videoTracks.forEach(track => {
          track.stop();
        });
        this.videoStream = null;
      }
      
      this.videoEnabled = false;
      console.log('Video stopped, new videoEnabled:', this.videoEnabled);
    } catch (error) {
      console.error('Failed to stop video:', error);
      throw error;
    }
  }

  /**
   * 停止屏幕共享
   */
  async stopScreenShare() {
    try {
      if (this.screenProducer) {
        this.screenProducer.close();
        this.screenProducer = null;
      }
      console.log('Screen share stopped');
    } catch (error) {
      console.error('Failed to stop screen share:', error);
      throw error;
    }
  }

  /**
   * 切换音频状态
   */
  async toggleAudio() {
    console.log('toggleAudio called, current audioEnabled:', this.audioEnabled);
    
    if (this.audioEnabled) {
      console.log('Calling stopAudio...');
      await this.stopAudio();
    } else {
      console.log('Calling startAudio...');
      await this.startAudio();
    }
    
    console.log('toggleAudio completed, final audioEnabled:', this.audioEnabled);
  }

  /**
   * 切换视频状态
   */
  async toggleVideo() {
    console.log('toggleVideo called, current videoEnabled:', this.videoEnabled);
    
    if (this.videoEnabled) {
      console.log('Calling stopVideo...');
      await this.stopVideo();
    } else {
      console.log('Calling startVideo...');
      await this.startVideo();
    }
    
    console.log('toggleVideo completed, final videoEnabled:', this.videoEnabled);
  }

  /**
   * 获取可用设备
   */
  async getAvailableDevices() {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      
      this.audioDevices = devices.filter(device => device.kind === 'audioinput');
      this.videoDevices = devices.filter(device => device.kind === 'videoinput');

      // 设置默认设备
      if (this.audioDevices.length > 0 && !this.selectedAudioDevice) {
        this.selectedAudioDevice = this.audioDevices[0]?.deviceId || '';
      }

      if (this.videoDevices.length > 0 && !this.selectedVideoDevice) {
        this.selectedVideoDevice = this.videoDevices[0]?.deviceId || '';
      }

      return {
        audio: this.audioDevices,
        video: this.videoDevices
      };
    } catch (error) {
      console.error('Failed to get available devices:', error);
      throw error;
    }
  }

  /**
   * 切换设备
   */
  async switchDevice(type: 'audio' | 'video', deviceId: string) {
    try {
      if (type === 'audio') {
        this.selectedAudioDevice = deviceId;
        if (this.audioEnabled && this.audioProducer) {
          await this.stopAudio();
          await this.startAudio();
        }
      } else if (type === 'video') {
        this.selectedVideoDevice = deviceId;
        if (this.videoEnabled && this.videoProducer) {
          await this.stopVideo();
          await this.startVideo();
        }
      }
      console.log(`Switched ${type} device to:`, deviceId);
    } catch (error) {
      console.error(`Failed to switch ${type} device:`, error);
      throw error;
    }
  }

  /**
   * 关闭所有媒体
   */
  async closeAll() {
    try {
      await this.stopAudio();
      await this.stopVideo();
      await this.stopScreenShare();
      
      // 关闭所有消费者
      for (const consumer of this.consumers.values()) {
        try {
          consumer.close();
        } catch (error) {
          console.error('Failed to close a consumer:', error);
        }
      }
      this.consumers.clear();

      // 关闭所有 Transport
      if (this.sendTransport) {
        try {
          this.sendTransport.close();
        } catch (error) {
          console.error('Failed to close send transport:', error);
        }
        this.sendTransport = null;
        this.sendTransportId = null;
      }

      if (this.recvTransport) {
        try {
          this.recvTransport.close();
        } catch (error) {
          console.error('Failed to close recv transport:', error);
        }
        this.recvTransport = null;
        this.recvTransportId = null;
      }

      // 清理设备
      if (this.device) {
        this.device = null;
      }

      console.log('All media closed successfully');
    } catch (error) {
      console.error('Failed to close all media:', error);
      throw error;
    }
  }

  /**
   * 获取音频状态
   */
  hasAudio(): boolean {
    return this.audioEnabled;
  }

  /**
   * 获取视频状态
   */
  hasVideo(): boolean {
    return this.videoEnabled;
  }

  /**
   * 获取屏幕共享状态
   */
  isScreenSharing(): boolean {
    return !!this.screenProducer;
  }

  /**
   * 获取本地媒体流
   */
  getLocalStream(): MediaStream | null {
    return this.videoStream;
  }

  /**
   * 获取屏幕共享流
   */
  getScreenShareStream(): MediaStream | null {
    return this.screenShareStream;
  }

  /**
   * 获取屏幕共享 producer ID
   */
  getScreenProducerId(): string | null {
    if (this.screenProducer) {
      return this.producerIds.get(this.screenProducer) || null;
    }
    return null;
  }

  /**
   * 获取设备列表
   */
  getAudioDevices(): MediaDeviceInfo[] {
    return this.audioDevices;
  }

  /**
   * 获取视频设备列表
   */
  getVideoDevices(): MediaDeviceInfo[] {
    return this.videoDevices;
  }

  /**
   * 获取选中的音频设备
   */
  getSelectedAudioDevice(): string {
    return this.selectedAudioDevice;
  }

  /**
   * 获取选中的视频设备
   */
  getSelectedVideoDevice(): string {
    return this.selectedVideoDevice;
  }

  /**
   * 获取设备实例
   */
  getDevice(): Device | null {
    return this.device;
  }

  /**
   * 获取发送传输
   */
  getSendTransport(): Transport | null {
    return this.sendTransport;
  }

  /**
   * 获取接收传输
   */
  getRecvTransport(): Transport | null {
    return this.recvTransport;
  }

  /**
   * 获取音频生产者
   */
  getAudioProducer(): Producer | null {
    return this.audioProducer;
  }

  /**
   * 获取视频生产者
   */
  getVideoProducer(): Producer | null {
    return this.videoProducer;
  }

  /**
   * 获取屏幕共享生产者
   */
  getScreenProducer(): Producer | null {
    return this.screenProducer;
  }

  /**
   * 获取消费者
   */
  getConsumer(consumerId: string): Consumer | undefined {
    return this.consumers.get(consumerId);
  }

  /**
   * 设置 producer 创建回调
   */
  setProducerCreatedCallback(callback: (producerId: string, kind: 'audio' | 'video' | 'screen') => void): void {
    this.onProducerCreatedCallback = callback;
  }

  /**
   * 获取当前房间 ID
   */
  getCurrentRoomId(): string {
    return this.currentRoomId;
  }

  /**
   * 获取当前 peer ID
   */
  getCurrentPeerId(): string {
    return this.currentPeerId;
  }
}

// 导出单例实例
export const mediaService = new MediaService();

export enum VidErr {
  NOT_SECURE      = 'NOT_SECURE',
  NO_DEVICE       = 'NO_DEVICE',
  PERMISSION_DENY = 'PERMISSION_DENY',
  NOT_READABLE    = 'NOT_READABLE',
  CONSTRAINT_UNSAT = 'CONSTRAINT_UNSAT',
  UNKNOWN         = 'UNKNOWN',
}


export interface CaptureOptions {
  video: boolean | MediaTrackConstraints;
  audio: boolean | MediaTrackConstraints;
  maxRetry?: number;            // 权限弹窗重试次数
  degrade: boolean;             // 是否允许降级
}

export interface CaptureResult {
  stream: MediaStream;
  settings: MediaTrackSettings;   // 实际拿到的参数
  devices: MediaDeviceInfo[];     // 本次枚举到的摄像头/麦克风
}

export type CaptureEvent = 'devicechange' | 'error' | 'streamStart' | 'streamEnd';
export type CaptureListener = (payload: any) => void;



class VideoCapture extends EventTarget {
  private _stream: MediaStream | null = null;
  private _devices: MediaDeviceInfo[] = [];
  private _retryCount = 0;

  constructor(private options: CaptureOptions) {
    super();
    this.enumerateDevices();
    navigator.mediaDevices.addEventListener('devicechange', () => {
      this.enumerateDevices();
      this.dispatch('devicechange', this._devices);
    });
    // 页面卸载时自动释放
    window.addEventListener('beforeunload', () => this.stop());
  }

  /* 公共 API ----------------------------------------------------------- */
  async start(): Promise<CaptureResult> {
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') {
      throw { code: VidErr.NOT_SECURE, msg: 'WebRTC requires HTTPS' };
    }
    this.stop(); // 先清理旧流
    const constraints = this._buildConstraints();
    try {
      this._stream = await navigator.mediaDevices.getUserMedia(constraints);
      this._retryCount = 0;
      const [videoTrack] = this._stream.getVideoTracks();
      this.dispatch('streamStart', { stream: this._stream, track: videoTrack });
      return {
        stream: this._stream,
        settings: videoTrack?.getSettings() ?? {},
        devices: this._devices,
      };
    } catch (e: any) {
      this._handleError(e);
      if (this.options.degrade && this._retryCount < (this.options.maxRetry ?? 2)) {
        this._retryCount++;
        console.warn(`[VideoCapture] retry ${this._retryCount}`);
        this._downgradeConstraints();
        return this.start(); // 递归降级
      }
      throw { code: this._mapError(e), raw: e };
    }
  }

  stop(): void {
    if (!this._stream) return;
    this._stream.getTracks().forEach((t) => t.stop());
    this.dispatch('streamEnd', {});
    this._stream = null;
  }

  get stream(): MediaStream | null {
    return this._stream;
  }

  get devices(): MediaDeviceInfo[] {
    return this._devices;
  }

  /* 事件系统 ----------------------------------------------------------- */
  on(event: CaptureEvent, fn: CaptureListener): void {
    this.addEventListener(event, fn);
  }
  off(event: CaptureEvent, fn: CaptureListener): void {
    this.removeEventListener(event, fn);
  }
  private dispatch(event: CaptureEvent, payload: any): void {
    this.dispatchEvent(new CustomEvent(event, { detail: payload }));
  }

  /* 内部工具 ----------------------------------------------------------- */
  private async enumerateDevices(): Promise<void> {
    this._devices = await navigator.mediaDevices.enumerateDevices();
  }

  private _buildConstraints(): MediaStreamConstraints {
    const { video, audio } = this.options;
    return {
      video: typeof video === 'boolean' ? video : { ...video },
      audio: typeof audio === 'boolean' ? audio : { ...audio },
    };
  }

  private _downgradeConstraints(): void {
    const v = this.options.video;
    if (typeof v === 'object') {
      // 逐级降
      if (v.width && typeof v.width === 'object') v.width.ideal = 1280;
      if (v.frameRate && typeof v.frameRate === 'object') v.frameRate.ideal = 15;
    }
  }

  private _mapError(e: any): VidErr {
    if (e.name === 'NotAllowedError') return VidErr.PERMISSION_DENY;
    if (e.name === 'NotReadableError') return VidErr.NOT_READABLE;
    if (e.name === 'NotFoundError') return VidErr.NO_DEVICE;
    if (e.name === 'OverconstrainedError') return VidErr.CONSTRAINT_UNSAT;
    return VidErr.UNKNOWN;
  }

  private _handleError(e: any): void {
    this.dispatch('error', { code: this._mapError(e), raw: e });
  }
}

/* 单例导出，全局复用 */
export const videoCapture = new VideoCapture({
  video: {
    width: { ideal: 1920, min: 640 },
    height: { ideal: 1080, min: 480 },
    frameRate: { ideal: 30, min: 15 },
    facingMode: "user",
  },
  audio: {
    sampleRate: 48000,
    echoCancellation: true,
    noiseSuppression: true,
  },
  degrade: true,
  maxRetry: 2,
});
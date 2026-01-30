export interface MediasoupConfig {
  enableAudio: boolean;
  enableVideo: boolean;
  videoConstraints?: MediaTrackConstraints;
  audioConstraints?: MediaTrackConstraints;
}

export const DEFAULT_CONFIG: MediasoupConfig = {
  enableAudio: true,
  enableVideo: true,
  videoConstraints: {
    width: { ideal: 1280 },
    height: { ideal: 720 },
    frameRate: { ideal: 30 },
  },
  audioConstraints: {
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: true,
  },
};

export const AUDIO_ONLY_CONFIG: MediasoupConfig = {
  enableAudio: true,
  enableVideo: false,
  audioConstraints: {
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: true,
  },
};

export const VIDEO_ONLY_CONFIG: MediasoupConfig = {
  enableAudio: false,
  enableVideo: true,
  videoConstraints: {
    width: { ideal: 1280 },
    height: { ideal: 720 },
    frameRate: { ideal: 30 },
  },
};

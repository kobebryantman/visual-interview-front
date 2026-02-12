export interface AudioConfig {
  format: string;
  sampleRate: number;
}

export interface AudioPlayerState {
  isPlaying: boolean;
  audioContext: AudioContext | null;
  currentSource: AudioBufferSourceNode | null;
}

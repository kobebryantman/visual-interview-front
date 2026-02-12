import { ref, onUnmounted } from 'vue';
import { AudioPlayer } from '@/utils/audio/AudioPlayer';
import type { AudioConfig } from '@/utils/audio/types';

export function useAudioPlayer() {
  console.log('[useAudioPlayer] 初始化');
  const player = new AudioPlayer();
  const state = ref(player.getState());

  const playAudio = async (audioBase64: string, config: AudioConfig): Promise<void> => {
    console.log('[useAudioPlayer] playAudio 被调用, base64_len=', audioBase64?.length, ', config=', config);
    await player.play(audioBase64, config);
    state.value = player.getState();
  };

  const stopAudio = (): void => {
    console.log('[useAudioPlayer] stopAudio 被调用');
    player.stop();
    state.value = player.getState();
  };

  const pauseAudio = (): void => {
    console.log('[useAudioPlayer] pauseAudio 被调用');
    player.pause();
    state.value = player.getState();
  };

  const resumeAudio = (): void => {
    console.log('[useAudioPlayer] resumeAudio 被调用');
    player.resume();
    state.value = player.getState();
  };

  const setVolume = (volume: number): void => {
    console.log('[useAudioPlayer] setVolume 被调用，volume=', volume);
    player.setVolume(volume);
  };

  const getVolume = (): number => {
    const v = player.getVolume();
    console.log('[useAudioPlayer] getVolume 被调用，当前音量=', v);
    return v;
  };

  onUnmounted(() => {
    console.log('[useAudioPlayer] 组件卸载，执行 cleanup');
    player.cleanup();
  });

  return {
    state,
    playAudio,
    stopAudio,
    pauseAudio,
    resumeAudio,
    setVolume,
    getVolume,
  };
}


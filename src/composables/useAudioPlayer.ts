import { ref, onUnmounted } from 'vue';
import { AudioPlayer } from '@/utils/audio/AudioPlayer';
import type { AudioConfig } from '@/utils/audio/types';

export function useAudioPlayer() {
  const player = new AudioPlayer();
  const state = ref(player.getState());

  const playAudio = async (audioBase64: string, config: AudioConfig): Promise<void> => {
    await player.play(audioBase64, config);
    state.value = player.getState();
  };

  const stopAudio = (): void => {
    player.stop();
    state.value = player.getState();
  };

  const pauseAudio = (): void => {
    player.pause();
    state.value = player.getState();
  };

  const resumeAudio = (): void => {
    player.resume();
    state.value = player.getState();
  };

  const setVolume = (volume: number): void => {
    player.setVolume(volume);
  };

  const getVolume = (): number => {
    return player.getVolume();
  };

  onUnmounted(() => {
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

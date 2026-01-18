import { MicVAD } from "@ricky0123/vad-web";
import { readonly, ref, type Ref } from "vue";
import { type SpeechProbabilities } from "@ricky0123/vad-web/dist/models";
import { useRecorder, type AudioStreamChunkCallback } from "./useRecorder";

interface VADRecorderOptions {
  onPCM: AudioStreamChunkCallback; // 实时 PCM 片段回调（16 kHz / 16-bit / mono）
  onError?: (msg: string) => void;
  // VAD 参数可选透传
  vadPositiveThreshold?: number;
  onElse?: () => Promise<void>;
}

export function useVADRecorder(opts: VADRecorderOptions) {
  const isSpeaking = ref(false);
  let vad: MicVAD | null = null;
  const prob = ref(0);
  const { onPCM, onError, vadPositiveThreshold = 0.3, onElse } = opts;

  const { startStream, stop, isRecording, error } = useRecorder();
  const start = async () => {
    if (isRecording.value) return;

    // 1. 先启动 recorder，PCM 片段先缓存到这里
    await startStream(
      (chunk) => {
        // 2. 只有 VAD 确认在说话期间才往外吐
        if (isSpeaking.value) onPCM(chunk);
      },
      () => {}
    );
    // 3. 再启动 VAD
    vad = await MicVAD.new({
      model: "v5",
      baseAssetPath: "https://cdn.jsdelivr.net/npm/@ricky0123/vad-web@0.0.29/dist/",
      onnxWASMBasePath: "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.22.0/dist/",
      positiveSpeechThreshold: vadPositiveThreshold,
      onSpeechStart: () => {
        isSpeaking.value = true;
        console.log("Speech start");
      },
      onVADMisfire: () => console.warn("VAD misfire"),
      onSpeechEnd: () => {
        isSpeaking.value = false;
        onElse?.()
          .then(() => console.log("ok"))
          .catch((e) => console.error(e));
        console.log("Speech End");
      },
      onFrameProcessed: (
        probabilities: SpeechProbabilities,
        frame: Float32Array<ArrayBufferLike>
      ): void | Promise<void> => {
        prob.value = probabilities.isSpeech;
      },
    });
    await vad.start();
  };
  const destroy = () => {
    vad?.destroy();
    stop();
  };
  return {
    start,
    stop: destroy,
    isRecording: readonly(isRecording),
    error: readonly(error),
    isSpeaking: readonly(isSpeaking),
    prob,
  } as const;
}

// 本地模型部署未实现

// import { MicVAD } from '@ricky0123/vad-web'
// import { ref, type Ref } from 'vue'   // ✅ React 用 useState 即可，这里示范 Vue
// import { type SpeechProbabilities } from "@ricky0123/vad-web/dist/models"

// /* ---------- 类型定义 ---------- */
// export interface VADControl {
//   start:   () => Promise<void>
//   pause:   () => Promise<void>
//   destroy: () => void
//   /** 实时概率 0-1 */
//   prob: Ref<number>
//   /** 最新一段语音（16000 Hz，-1~1） */
//   lastAudio: Ref<Float32Array | null>
//   /** 错误信息 */
//   error: Ref<string | null>
// }

// /* ---------- 工厂函数 ---------- */
// export async function useVAD(): Promise<VADControl> {
//   const prob      = ref(0)
//   const lastAudio = ref<Float32Array | null>(null)
//   const error     = ref<string | null>(null)

//   const vad = await MicVAD.new({
//     baseAssetPath:        '/vad/',          // ← 本地路径
//     onnxWASMBasePath:     '/vad/',
//     model:                'v5',             // 或 'legacy'
//     onFrameProcessed: (
//     probabilities: SpeechProbabilities,   
//     frame: Float32Array<ArrayBufferLike>,                                          // ③ 后面若还有就继续补
//   ): void | Promise<void> => {
//     prob.value = probabilities.isSpeech;    // 现在用第一参
//   },
//     onSpeechEnd: (audio: Float32Array) => {
//       lastAudio.value = audio     // 最新语音段
//     },
//     onVADMisfire:  () => console.warn('VAD misfire'),
//     onSpeechStart: () => console.log('Speech start'),
//   })

//   return {
//     start:   () => vad.start(),
//     pause:   () => vad.pause(),
//     destroy: () => vad.destroy(),
//     prob,
//     lastAudio,
//     error,
//   }
// }
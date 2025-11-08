// useRecorder.ts
// ES项目用cj引入方法
// import { fileURLToPath } from 'url'
// import { dirname } from 'path'
// import { createRequire } from 'module'
import { readonly, ref } from 'vue'
import { Buffer } from 'buffer';
// const __filename = fileURLToPath(import.meta.url)
// const __dirname = dirname(__filename)

// const require = createRequire(import.meta.url)

// const path = require('path')

// const { vad, vadFromBuffer } = require(path.join(__dirname, 'build/Release/vad_addon'))

type Chunk = Float32Array
export type AudioStreamChunkCallback = (chunk: Buffer) => void
type AudioChunkCallback = (chunk: Float32Array) => void

interface WorkletMessage {
  type: 'chunk'
  payload: Float32Array
}

const SAMPLE_RATE = 16_000

/**
 *
 * @param samples 格式转化
 * @returns
 */
const encodeWAV = (samples: Float32Array): Blob => {
  const len = samples.length
  const buf = new ArrayBuffer(44 + len * 2)
  const view = new DataView(buf)
  const write = (o: number, s: string) =>
    s.split('').forEach((c, i) => view.setUint8(o + i, c.charCodeAt(0)))

  write(0, 'RIFF')
  view.setUint32(4, 36 + len * 2, true)
  write(8, 'WAVE')
  write(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, 1, true)
  view.setUint32(24, SAMPLE_RATE, true)
  view.setUint32(28, SAMPLE_RATE * 2, true)
  view.setUint16(32, 2, true)
  view.setUint16(34, 16, true)
  write(36, 'data')
  view.setUint32(40, len * 2, true)

  let offset = 44
  for (let i = 0; i < len; i++, offset += 2) {
    const s = Math.max(-1, Math.min(1, samples[i]!))
    view.setInt16(offset, s * 0x7fff, true)
  }
  return new Blob([buf], { type: 'audio/wav' })
}

const floatToPCM16 = (float: Float32Array): ArrayBuffer => {
  const buf = new ArrayBuffer(float.length * 2)
  const view = new DataView(buf)
  for (let i = 0; i < float.length; ++i) {
    const s = Math.max(-1, Math.min(1, float[i]!))
    view.setInt16(i * 2, s * 0x7fff, true) // true = 小端
  }
  return buf
}

export function useRecorder() {
  const isRecording = ref(false)
  const isPaused = ref(false)
  const blob = ref<Blob | null>(null)
  const url = ref('')
  const duration = ref(0)
  const error = ref('')

  let ctx: AudioContext | null = null
  let micNode: MediaStreamAudioSourceNode | null = null
  let workletNode: AudioWorkletNode | null = null
  let chunks: Chunk[] = []
  let timer: ReturnType<typeof setInterval> | null = null
  let startTime = 0
  let onChunkCallback: AudioChunkCallback | null = null
  const isStreaming = ref(false)

  const start = async (): Promise<void> => {
    // console.log('ssss:',isRecording.value)
    if (isRecording.value) return
    try {
      // console.log('ssss:fff')
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      ctx = new AudioContext({ sampleRate: SAMPLE_RATE })
      // console.log('ssss:111')
      await ctx.audioWorklet.addModule('/recorder/recorder-worklet.js')
      // console.log('ssss:222')
      micNode = ctx.createMediaStreamSource(stream)
      workletNode = new AudioWorkletNode(ctx, 'recorder-worklet')
      chunks = []
      error.value = ''
      // console.log('ssss:fff')
      workletNode.port.onmessage = (e: MessageEvent<WorkletMessage>) => {
        // console.log('ssss:', e)
        if (e.data.type === 'chunk') {
          const chunk = new Float32Array(e.data.payload)
          if (onChunkCallback) onChunkCallback(chunk)
          chunks.push(chunk)
        }
      }
      micNode.connect(workletNode).connect(ctx.destination)

      isRecording.value = true
      startTime = performance.now()
      timer = setInterval(() => {
        duration.value = Number(((performance.now() - startTime) / 1000).toFixed(1))
      }, 100)
    } catch (err: any) {
      error.value = err.message ?? '麦克风启动失败'
    }
  }

  const startStream = async (
    onChunk: AudioStreamChunkCallback, //传入处理数据的回调
    onError?: (msg: string) => void,
  ): Promise<void> => {
    if (isRecording.value) return
    onChunkCallback = (chunk: Float32Array) => {
      const pcm16 = floatToPCM16(chunk) // 1. 转 16-bit
      const nodeBuf = Buffer.from(pcm16) // 2. 变成 Node Buffer
      onChunk(nodeBuf)
    }
    isStreaming.value = true
    try {
      await start()
    } catch (e: any) {
      onError?.(e.message ?? '麦克风启动失败')
    }
  }

  const stop = (): void => {
    if (!isRecording.value) return
    workletNode?.port.postMessage({ type: 'stop' })
    workletNode?.disconnect()
    micNode?.disconnect()
    ctx?.close()
    if (timer) clearInterval(timer)
    isRecording.value = false
    const len = chunks.reduce((acc, val) => acc + val.length, 0)
    const merged = new Float32Array(len)
    chunks.reduce((off, c) => (merged.set(c, off), off + c.length), 0)
    blob.value = encodeWAV(merged)
    url.value = URL.createObjectURL(blob.value)
    chunks = []
    onChunkCallback = null
    isStreaming.value = false
  }

  return {
    isRecording: readonly(isRecording),
    isPaused: readonly(isPaused),
    blob: readonly(blob),
    url: readonly(url),
    duration: readonly(duration),
    error: readonly(error),
    isStreaming: readonly(isStreaming),
    startStream,
    start,
    stop,
  } as const
}

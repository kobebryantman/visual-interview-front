// /**
//  * AudioWorklet线程代码
//  */

// /// <reference types="audioworklet" />

// const BUFFER_MS: number = 30 
// class RecorderWorklet extends AudioWorkletProcessor {
//     buffer: Float32Array; //一组音频采样
//     samplesPerBuffer: number;
//   constructor() {
//     super()
//     this.buffer = new Float32Array(0)
//     this.samplesPerBuffer = Math.floor(BUFFER_MS / 1000 * sampleRate)
//     this.port.onmessage = (e) => { 
//       if (e.data.type === 'stop') this.port.close()
//     }
//   }
//   process(inputs: Array<any>) {
//     const input = inputs[0] //// inputs 是三维数组 [input][channel][sample]
//     if (input.length > 0) {
//       const chunk = input[0] // 第一声道
//       const old = this.buffer
//       this.buffer = new Float32Array(old.length + chunk.length)
//       this.buffer.set(old)
//       this.buffer.set(chunk, old.length)
//       if (this.buffer.length >= this.samplesPerBuffer) {
//         this.port.postMessage({ type: 'chunk', payload: this.buffer }, [this.buffer.buffer])
//         this.buffer = new Float32Array(0)
//       }
//     }
//     return true
//   }
// }
// registerProcessor('recorder-worklet', RecorderWorklet)

// // 浏览器音频调度器
// //    ├─每 3 ms 调用 process()
// //    │   ├─攒 128 样本 → buffer
// //    │   └─够 120 ms → postMessage（零拷贝），返回主线程
// //    └─返回 true → 继续存活

// 可用的js脚本在recorder-worklet.js
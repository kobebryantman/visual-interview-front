// public/recorder-worklet.js
registerProcessor('recorder-worklet', class extends AudioWorkletProcessor {
  constructor() {
    super()
    this.buffer = new Float32Array(0)
    this.samplesPerBuffer = Math.floor(30 / 1000 * sampleRate)
    this.port.onmessage = (e) => {
      if (e.data.type === 'stop') this.port.close()
    }
  }
  process(inputs) {
    const input = inputs[0]
    if (input.length > 0) {
      const chunk = input[0]
      const old = this.buffer
      this.buffer = new Float32Array(old.length + chunk.length)
      // console.log("音频采样率",this.buffer.sampleRate);
      this.buffer.set(old)
      this.buffer.set(chunk, old.length)
      if (this.buffer.length >= this.samplesPerBuffer) {
        this.port.postMessage({ type: 'chunk', payload: this.buffer }, [this.buffer.buffer])
        this.buffer = new Float32Array(0)
      }
    }
    return true
  }
})
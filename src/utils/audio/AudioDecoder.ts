export class AudioDecoder {
  static base64ToArrayBuffer(base64: string): ArrayBuffer {
    console.log('[AudioDecoder] Base64 转 ArrayBuffer, 数据长度:', base64.length);
    
    try {
      const binaryString = window.atob(base64);
      const bytes = new Uint8Array(binaryString.length);
      
      for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      
      console.log('[AudioDecoder] ArrayBuffer 创建完成, 大小:', bytes.buffer.byteLength);
      return bytes.buffer;
    } catch (error) {
      console.error('[AudioDecoder] Base64 解码失败:', error);
      throw new Error('Base64 解码失败');
    }
  }

  static async decodeAudioData(
    audioContext: AudioContext,
    audioData: ArrayBuffer
  ): Promise<AudioBuffer> {
    console.log('[AudioDecoder] 开始解码音频, 数据大小:', audioData.byteLength);
    
    try {
      const audioBuffer = await audioContext.decodeAudioData(audioData);
      
      console.log('[AudioDecoder] 音频解码完成');
      console.log('[AudioDecoder] 音频时长:', audioBuffer.duration, '秒');
      console.log('[AudioDecoder] 音频通道数:', audioBuffer.numberOfChannels);
      console.log('[AudioDecoder] 采样率:', audioBuffer.sampleRate);
      
      return audioBuffer;
    } catch (error) {
      console.error('[AudioDecoder] 音频解码失败:', error);
      throw new Error('音频解码失败');
    }
  }
}

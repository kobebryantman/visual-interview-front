<script setup lang="ts">
import { useRecorder } from '@/utils/useRecorder'

const r = useRecorder()

function liushiluyin() {
  console.log('开始录音')
  r.startStream((buffer)=>{
    console.log('收到 30ms 音频', buffer.length, '字节')
  })
}
function putongluyin()
{
  r.start()
}
function stop(){
  r.stop()
  console.log('停止录音')
}
</script>

<template>
  <button @click="liushiluyin">开始流式录音</button>
  <button @click="putongluyin">开始录音</button>
  <button @click="stop">停止录音</button>
</template>

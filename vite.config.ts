import { fileURLToPath, URL } from 'node:url'
import { nodePolyfills } from 'vite-plugin-node-polyfills';
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import { viteStaticCopy  } from 'vite-plugin-static-copy'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
    nodePolyfills({
      include: ['buffer'],
    }),
    viteStaticCopy({
      targets: [
        {
          src: 'node_modules/@ricky0123/vad-web/dist/vad.worklet.bundle.min.js',
          dest: 'public/vad', 
        },
        {
          src: 'node_modules/@ricky0123/vad-web/dist/silero_vad_v5.onnx',
          dest: 'public/vad',
        },
        {
          src: 'node_modules/@ricky0123/vad-web/dist/silero_vad_legacy.onnx',
          dest: 'public/vad',
        },
        {
          src: 'node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm',
          dest: 'public/vad',
        },
         {
          src: 'node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.mjs',
          dest: 'public/vad',
        },
        // {
        //   src: 'node_modules/onnxruntime-web/dist/ort-wasm.wasm',
        //   dest: 'public/vad',
        // },
        // {
        //   src: 'node_modules/onnxruntime-web/dist/ort-wasm.mjs',
        //   dest: 'public/vad',
        // },
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  server: {
    port: 5174, // 可修改为你需要的端口
    strictPort: true,
    open: true,
    cors: true, // 开启 CORS
    proxy: {
      // 将 /api 的请求代理到后端服务（解决跨域）
      '/api': {
        target: 'http://localhost:8000', // 你的 FastAPI 后端地址
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''), // 去掉 /api 前缀
      },
    },
  },
})


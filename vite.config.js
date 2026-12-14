import { defineConfig } from 'vite'
import { resolve } from 'node:path'

// 两个页面都打包：index.html（首页）、works.html（作品库）
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        works: resolve(import.meta.dirname, 'works.html'),
      },
    },
  },
})

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      // Service Worker 由 vite-plugin-pwa (GenerateSW) 生成；
      // manifest 继续使用手写 public/manifest.json（已用相对路径 + PNG 图标）。
      manifest: false,
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon-48.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'],
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,json}'],
        cleanupOutdatedCaches: true,
        // 离线时任何导航请求都回退到应用入口（无路由 SPA）
        navigateFallback: 'index.html',
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
});

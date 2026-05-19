import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/english-study/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: '英语学习助手',
        short_name: '英语助手',
        description: '一站式英语学习工具，单词背诵、听力训练、口语练习、刷题语法',
        theme_color: '#3B6B9E',
        background_color: '#F5F6F8',
        display: 'standalone',
        start_url: '/english-study/',
        scope: '/english-study/',
        icons: [
          {
            src: 'favicon.svg',
            sizes: '100x100',
            type: 'image/svg+xml',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https?.*/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'english-study-cache',
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 7 },
            },
          },
        ],
      },
    }),
  ],
})

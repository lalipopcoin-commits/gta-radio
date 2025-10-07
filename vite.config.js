import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['logo.png', 'audio/*', 'logos/*'],
      manifest: {
        name: 'GTA V Radio',
        short_name: 'GTA Radio',
        description: 'Radio GTA V hors-ligne sur mobile',
        theme_color: '#111827',
        background_color: '#111827',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: 'logo.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: 'logo.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'], // NE PAS pré-cacher les mp3
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024, // 8 Mo max (empêche le cache des gros mp3)
        runtimeCaching: [
          {
            urlPattern: /\.mp3$/,
            handler: 'NetworkOnly', // Toujours charger les mp3 depuis le serveur local
            options: {
              cacheName: 'audio-cache',
              expiration: {
                maxEntries: 0,
                maxAgeSeconds: 1
              }
            }
          }
        ]
      }
    })
  ]
})
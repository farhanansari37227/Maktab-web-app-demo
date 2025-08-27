import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg','logo-192.png','logo-512.png'],
      manifest: {
        name: 'Maktab Management',
        short_name: 'Maktab',
        description: 'Offline-first Maktab management demo',
        theme_color: '#064e3b',
        background_color: '#0b132b',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'logo-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'logo-512.png', sizes: '512x512', type: 'image/png' }
        ]
      }
    })
  ]
})
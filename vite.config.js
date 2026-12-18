import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages에서는 주소가 https://아이디.github.io/저장소이름/ 형태라서
// 배포할 때 BASE_PATH(예: /Do-farming/)를 넣어 줘요. 내 컴퓨터에서는 '/'.
const base = process.env.BASE_PATH || '/'

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/favicon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        name: '도파밍 Do:farming',
        short_name: '도파밍',
        description: '도파민 습관을 스스로 조절하고 자제력을 키우는 앱',
        lang: 'ko',
        theme_color: '#ff7a6b',
        background_color: '#fff7f2',
        display: 'standalone',
        orientation: 'portrait',
        start_url: base,
        scope: base,
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      }
    })
  ]
})

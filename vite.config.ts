import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  root: '.',
  appType: 'spa',
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest}'],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'document',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'pages' },
          },
        ],
      },
      manifest: {
        name: 'PresentForm',
        short_name: 'PresentForm',
        description: 'Reflexão cognitiva em cartões imprimíveis A6, offline.',
        theme_color: '#44636d',
        background_color: '#fbf9f4',
        display: 'standalone',
        start_url: '/',
      },
    }),
  ],
});

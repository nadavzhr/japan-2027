import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Relative paths so the build works under any GitHub Pages repository name.
  base: './',
  // Preload the prints together, but keep them cached when only the itinerary changes.
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: { groups: [{ name: 'travel-prints', test: /[\\/]src[\\/]art[\\/]/ }] },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'יפן 2027',
        short_name: 'יפן 2027',
        lang: 'he',
        dir: 'rtl',
        display: 'standalone',
        background_color: '#fbfbf8',
        theme_color: '#ffffff',
        icons: [
          { src: 'apple-touch-icon.png', sizes: '180x180', type: 'image/png', purpose: 'any' },
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        // Map tiles and photos stay available offline once they have been viewed.
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/server\.arcgisonline\.com\//,
            handler: 'CacheFirst',
            options: { cacheName: 'tiles', expiration: { maxEntries: 1500, maxAgeSeconds: 60 * 24 * 3600 }, cacheableResponse: { statuses: [0, 200] } },
          },
          {
            urlPattern: /^https:\/\/routing\.openstreetmap\.de\//,
            handler: 'CacheFirst',
            options: { cacheName: 'walking', expiration: { maxEntries: 200 } },
          },
          {
            urlPattern: /^https:\/\/nominatim\.openstreetmap\.org\//,
            handler: 'CacheFirst',
            options: { cacheName: 'hotel-lookup' },
          },
          {
            urlPattern: /^https:\/\/(?:upload|thumb)\.wikimedia\.org\//,
            handler: 'CacheFirst',
            options: { cacheName: 'photos', expiration: { maxEntries: 200, maxAgeSeconds: 180 * 24 * 3600 }, cacheableResponse: { statuses: [0, 200] } },
          },
          {
            urlPattern: /^https:\/\/dynamic-media-cdn\.tripadvisor\.com\//,
            handler: 'CacheFirst',
            options: { cacheName: 'linked-photos', expiration: { maxEntries: 50 }, cacheableResponse: { statuses: [0, 200] } },
          },
          {
            urlPattern: /^https:\/\/en\.wikipedia\.org\/api\//,
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'photo-index', expiration: { maxEntries: 200 } },
          },
        ],
      },
    }),
  ],
});

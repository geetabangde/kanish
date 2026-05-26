import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),

    // Gzip compression
    compression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 10240, // only compress files > 10KB
    }),

    // Brotli compression (better than gzip)
    compression({
      algorithm: 'brotliCompress',
      ext: '.br',
      threshold: 10240,
    }),
  ],

  build: {
    // Increase chunk warning limit (we're splitting intentionally)
    chunkSizeWarningLimit: 600,

    rollupOptions: {
      output: {
        manualChunks(id) {
          // React core — smallest possible initial bundle
          if (id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/react-router-dom/') ||
            id.includes('node_modules/scheduler/')) {
            return 'react-core';
          }

          // UI frameworks — loaded once, cached long-term
          if (id.includes('node_modules/@coreui/') ||
            id.includes('node_modules/bootstrap/') ||
            id.includes('node_modules/react-bootstrap/')) {
            return 'ui-framework';
          }

          // Animation
          if (id.includes('node_modules/framer-motion/')) {
            return 'framer-motion';
          }

          // Carousel / Slider
          if (id.includes('node_modules/swiper/') ||
            id.includes('node_modules/react-slick/') ||
            id.includes('node_modules/slick-carousel/')) {
            return 'carousel';
          }

          // Utilities
          if (id.includes('node_modules/axios/') ||
            id.includes('node_modules/moment/') ||
            id.includes('node_modules/react-toastify/') ||
            id.includes('node_modules/react-icons/')) {
            return 'utils';
          }

          // Payment
          if (id.includes('node_modules/@cashfreepayments/')) {
            return 'payment';
          }
        },
      },
    },

    // Minify with esbuild (default, fastest)
    minify: 'esbuild',

    // Generate source maps only in dev
    sourcemap: false,

    // Target modern browsers — smaller output
    target: 'es2018',
  },

  // Optimize deps pre-bundling
  optimizeDeps: {
    include: [
      'react',
      'react-dom',
      'react-router-dom',
      'framer-motion',
      'axios',
    ],
  },
})

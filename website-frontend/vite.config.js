import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import compression from 'vite-plugin-compression'
import { minify } from 'html-minifier-terser'

function htmlMinifyPlugin() {
  return {
    name: 'html-minify',
    apply: 'build',
    enforce: 'post',
    async generateBundle(_, bundle) {
      const htmlFile = Object.keys(bundle).find((file) => file.endsWith('.html'))
      if (!htmlFile) return

      bundle[htmlFile].source = await minify(bundle[htmlFile].source, {
        collapseWhitespace: true,
        removeComments: true,
        removeRedundantAttributes: true,
        useShortDoctype: true,
        minifyCSS: true,
        minifyJS: true,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    htmlMinifyPlugin(),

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
    chunkSizeWarningLimit: 1000,

    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },

    minify: 'esbuild',
    sourcemap: false,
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
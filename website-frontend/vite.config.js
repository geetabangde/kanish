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

// The Home page is a lazy chunk. This writes the file names of that chunk (and its CSS) into the inline
// script in index.html, which preloads them on the Home page only, so the lazy import does not add a
// round trip before the first render.
function preloadHomeChunk() {
  return {
    name: 'preload-home-chunk',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const home = Object.values(ctx.bundle || {}).find(
          (c) => c.type === 'chunk' && c.facadeModuleId && c.facadeModuleId.replace(/\\/g, '/').endsWith('/src/Pages/Home.jsx'),
        )
        if (!home) return html
        const urls = [home.fileName, ...(home.imports || []), ...(home.viteMetadata?.importedCss || [])]
        const list = JSON.stringify([...new Set(urls)].map((f) => `/${f}`))
        return html.replace('var homePreloads = [];', `var homePreloads = ${list};`)
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    htmlMinifyPlugin(),
    preloadHomeChunk(),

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
    ],
  },
})
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-dev-assets',
      apply: 'serve',
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          const path = req.url?.split('?')[0]
          if (path === '/strike-case-study' || path === '/strike-case-study/') {
            req.url = '/strike-case-study/index.html'
          } else if (['/loopin', '/loopin/', '/loopin/case-study', '/loopin/case-study/'].includes(path ?? '')) {
            req.url = '/loopin/index.html'
          }
          next()
        })
      },
      // The static build assembles these files under dist/assets/vendor.
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html
            .replace('./assets/vendor/three.module.js', '/public/assets/vendor/three.module.js')
            .replace('./assets/vendor/lenis.css', '/node_modules/lenis/dist/lenis.css')
            .replace('./assets/vendor/lenis.min.js', '/node_modules/lenis/dist/lenis.min.js')
        },
      },
    },
  ],
})

import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const configuredUrl = env.VITE_SITE_URL?.trim()
  let origin
  if (configuredUrl) {
    const url = new URL(configuredUrl)
    if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
      throw new Error('VITE_SITE_URL must be an HTTP(S) website origin, without a path or query.')
    }
    origin = url.origin
  }
  return {
    plugins: [
      react(),
      {
        name: 'portfolio-site-metadata',
        transformIndexHtml(html) {
          if (!origin) return html
          const url = origin + '/'
          return {
            html: html.replace('content="/social-preview.jpg"', `content="${url}social-preview.jpg"`),
            tags: [
              { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
              { tag: 'meta', attrs: { property: 'og:url', content: url }, injectTo: 'head' },
            ],
          }
        },
      },
    ],
  }
})

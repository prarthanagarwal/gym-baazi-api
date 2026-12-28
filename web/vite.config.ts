import { writeFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { home, notFound, pages } from './src/lib/pages'

const site = 'https://gymbaazi.app'

/** Search engines and link previews read the HTML before any script runs, so every page gets its own file. */
const pageFiles: Plugin = {
  name: 'page-files',
  apply: 'build',
  transformIndexHtml: () => [
    // Vercel serves this once Web Analytics is on for the project.
    { tag: 'script', attrs: { defer: true, src: '/_vercel/insights/script.js' }, injectTo: 'head' },
  ],
  writeBundle({ dir }, bundle) {
    const index = bundle['index.html']
    const html = index?.type === 'asset' ? String(index.source) : ''
    for (const text of [home.title, home.description, `${site}/"`]) {
      if (!html.includes(text)) this.error(`index.html must contain: ${text}`)
    }
    for (const [path, { title, description }] of Object.entries({ ...pages, '/404': notFound })) {
      if (path === '/') continue
      writeFileSync(`${dir}${path}.html`, html
        .replaceAll(home.title, title)
        .replaceAll(home.description, description)
        .replaceAll(`${site}/"`, `${site}${path}"`))
    }
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageFiles],
})

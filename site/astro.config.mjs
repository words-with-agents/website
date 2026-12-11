import { defineConfig } from 'astro/config'
import { rehypeGuides } from './src/rehype-guides.mjs'

export default defineConfig({
  output: 'static',
  build: { format: 'file' },
  markdown: { rehypePlugins: [rehypeGuides] },
})

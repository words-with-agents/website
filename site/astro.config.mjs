import { defineConfig, passthroughImageService } from 'astro/config'
import { rehypeGuides } from './src/rehype-guides.mjs'

export default defineConfig({
  output: 'static',
  build: { format: 'preserve' },
  image: { service: passthroughImageService() },
  markdown: { rehypePlugins: [rehypeGuides] },
})

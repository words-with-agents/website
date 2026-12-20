import { fileURLToPath } from 'node:url'

const appRoutes = ['/', '/guides']

export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@vite-hub/docs/nuxt'],
  // ViteHub Docs loads the search dialog outside the app directory Nuxt UI scans.
  ui: { experimental: { componentDetection: ['ContentSearch'] } },
  // Keep the export names distinct when Nitro bundles the server chunks again.
  vite: { build: { rolldownOptions: { output: { minifyInternalExports: false } } } },
  docs: {
    base: '/',
    sitemap: appRoutes,
    sources: [{ source: 'content/guides', mount: '/guides' }],
    site: {
      name: 'Words With Agents',
      url: 'https://wordswithagents.com',
      logo: '/wwa-mark.svg',
    },
    github: { repo: 'words-with-agents/website', dir: 'content' },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [
        { rel: 'icon', href: '/wwa-mark.svg' },
        { rel: 'preload', href: '/fonts/eb-garamond.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
      ],
    },
  },
  css: ['~/assets/styles/tokens.css', '~/assets/styles/blueprint.css'],
  // Nuxt Link Checker looks for files in public/ only. A guide's HTML files are served from content/guides, and the docs link check still covers them.
  linkChecker: { excludeLinks: [/^\/guides\/[^/]+\/[^/]+\.html$/] },
  hooks: {
    'nitro:build:before'(nitro) {
      // nuxt-agent-discovery 0.9 treats Nuxt's catch-all middleware as a second raw page provider.
      nitro.hooks.hook('prerender:generate', (route) => {
        if (route.route.startsWith('/raw/guides/') && route.contentType?.startsWith('text/markdown') && !route.error)
          route.skip = false
      })
    },
  },
  nitro: {
    publicAssets: [{
      dir: fileURLToPath(new URL('./content/landing/brand', import.meta.url)),
      ignore: ['**/*.html', '**/*.png'],
    }, {
      dir: fileURLToPath(new URL('./content/guides', import.meta.url)),
      baseURL: '/guides',
      fallthrough: true,
      ignore: ['**/*.md'],
    }],
    prerender: { autoSubfolderIndex: true, routes: appRoutes },
  },
})

// Rewrites root-absolute URLs in dist HTML and CSS to relative ones, so the site works under any subpath.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'

const dist = resolve(import.meta.dirname, '../dist')

const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? files(join(dir, e.name)) : /\.(html|css)$/.test(e.name) ? [join(dir, e.name)] : [])

for (const file of files(dist)) {
  const up = relative(dirname(file), dist).split('\\').join('/')
  const prefix = up ? `${up}/` : './'
  const fix = (url) => (url.startsWith('/') && !url.startsWith('//') ? prefix + url.slice(1) : url)
  const before = readFileSync(file, 'utf8')
  const after = before
    .replace(/\b(href|src)=(["'])(\/(?!\/)[^"']*)\2/g, (_, attr, q, url) => `${attr}=${q}${fix(url)}${q}`)
    .replace(/\bsrcset=(["'])([^"']*)\1/g, (_, q, set) =>
      `srcset=${q}${set.split(',').map((c) => c.replace(/^(\s*)(\S+)/, (_, sp, url) => sp + fix(url))).join(',')}${q}`)
    .replace(/url\((["']?)(\/(?!\/)[^)"']*)\1\)/g, (_, q, url) => `url(${q}${fix(url)}${q})`)
  if (after !== before) writeFileSync(file, after)
}

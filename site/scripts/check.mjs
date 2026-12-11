// Checks the built homepage and guides in dist/ against the locked copy and the brief.
// Usage: node scripts/check.mjs [distDir]   (exit 1 on any failure)
import { createHash } from 'node:crypto'
import { spawn, spawnSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { homedir } from 'node:os'
import { parseFrontmatter } from '@astrojs/markdown-remark'
import copy from '../src/copy/home.json' with { type: 'json' }

const root = resolve(import.meta.dirname, '..')
const dist = resolve(process.argv[2] ?? join(root, 'dist'))
const H1 = 'Working with agents is a craft.'
const SUBHEAD = 'An open manual of plain guides and open tools for anyone working with AI agents, in any field.'
const WORD_BUDGET = 600
const JARGON = ['evals', 'progressive disclosure', 'subagent', 'MCP', 'CLI', 'npm', 'AGENTS.md', 'CLAUDE.md', 'lint', 'repo', 'context window', 'token', 'TODO', 'lorem']
const BANNED_HEADINGS = /\b(FAQ|pricing|how it works|testimonials?)\b/i
const PORT = 4791

const failures = []
const pass = []
const check = (ok, label, detail = '') => (ok ? pass : failures).push(detail ? `${label}: ${detail}` : label)

const text = (html) => html
  .replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/&rsquo;/g, '’')
  .replace(/\s+/g, ' ').trim()

const indexPath = join(dist, 'index.html')
if (!existsSync(indexPath)) {
  console.log(`FAIL no ${indexPath}`)
  process.exit(1)
}
const html = readFileSync(indexPath, 'utf8')
const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? ''
const visible = text(body)

// Astro version
const astroPkg = join(root, 'node_modules/astro/package.json')
const astroVersion = existsSync(astroPkg) ? JSON.parse(readFileSync(astroPkg, 'utf8')).version : 'missing'
check(/^6\.3\./.test(astroVersion), 'astro is 6.3.x', astroVersion)
check(/content="Astro v6\.3\./.test(html), 'page was built by Astro 6.3', html.match(/content="(Astro v[^"]+)"/)?.[1] ?? 'no generator meta')

// Locked lines
const h1s = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => text(m[1]))
check(h1s.length === 1 && h1s[0] === H1, 'one h1 with the locked text', JSON.stringify(h1s))
check(visible.includes(SUBHEAD), 'locked subhead present verbatim')
check(visible.indexOf(SUBHEAD) > visible.indexOf(H1) && visible.indexOf(SUBHEAD) - visible.indexOf(H1) < 200, 'subhead follows the h1')

// Seal: the exact file, referenced from the page
const sealSrc = readFileSync(join(root, 'public/seal.svg'))
const sealHash = createHash('sha256').update(sealSrc).digest('hex')
const distSeal = join(dist, 'seal.svg')
check(existsSync(distSeal) && createHash('sha256').update(readFileSync(distSeal)).digest('hex') === sealHash, 'seal.svg shipped unchanged')
check(/<img\b[^>]*src="[^"]*seal\.svg"[^>]*alt="[^"]{10,}"/i.test(body), 'seal shown as an img with alt text')

// Copy rules
const words = visible.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length
check(words <= WORD_BUDGET, `visible words <= ${WORD_BUDGET}`, String(words))
const jargonHits = JARGON.filter(j => new RegExp(`(^|[^\\p{L}])${j.replace('.', '\\.')}($|[^\\p{L}])`, 'iu').test(visible))
check(jargonHits.length === 0, 'no developer jargon or placeholders', jargonHits.join(', '))
const headings = [...body.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi)].map(m => text(m[1]))
check(!headings.some(h => BANNED_HEADINGS.test(h)), 'no FAQ, pricing, how-it-works or testimonial section', headings.filter(h => BANNED_HEADINGS.test(h)).join(' | '))

// Head
check(/<html\b[^>]*lang="en"/i.test(html), 'html lang="en"')
check(/<title>[^<]*Words With Agents[^<]*<\/title>/i.test(html), 'title names Words With Agents')
check(/<meta\b[^>]*name="description"[^>]*content="[^"]{50,}"/i.test(html), 'meta description')
check(/<link\b[^>]*rel="icon"[^>]*href="[^"]*favicon\.svg"/i.test(html), 'wheel favicon linked')

// Links
const ids = new Set([...body.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]))
const hrefs = [...body.matchAll(/<a\b[^>]*href="([^"]*)"/gi)].map(m => m[1])
const badLinks = hrefs.filter(h => !h || h === '#' || (h.startsWith('#') && !ids.has(h.slice(1))) || (/^[a-z]+:/i.test(h) && !/^(https:|mailto:)/i.test(h)))
check(hrefs.length > 0 && badLinks.length === 0, 'every link resolves', badLinks.join(', '))
const imgsNoAlt = [...body.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]).filter(t => !/\balt="/.test(t))
check(imgsNoAlt.length === 0, 'every img has alt', String(imgsNoAlt.length))

// Compare the built pages with the phase declared in each Markdown file.
const { phases } = copy.guides
const guideDir = join(root, '../content/guides')
const guides = readdirSync(guideDir).filter(file => file.endsWith('.md')).map(file => {
  const { frontmatter: { phase, title } } = parseFrontmatter(readFileSync(join(guideDir, file), 'utf8'))
  const path = `guides/${file.slice(0, -3)}.html`
  check(typeof phase === 'string' && Object.hasOwn(phases, phase), `${file} has a valid phase`, phase)
  const page = existsSync(join(dist, path)) ? readFileSync(join(dist, path), 'utf8') : ''
  const links = [...page.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi)]
  check(links.some(([, href, label]) => href === `../index.html#phase-${phase}`
    && text(label).includes(`Phase ${phase}`) && text(label).includes(phases[phase])),
  `${file} names and links back to its phase`)
  return { phase, title, href: `./${path}` }
})

function readContents() {
  return [...document.querySelectorAll('#guides ol > li')].map(row => ({
    id: row.id,
    heading: row.querySelector('h3')?.innerText,
    links: [...row.querySelectorAll('a')].map(a => ({ href: a.getAttribute('href'), title: a.innerText })),
  }))
}

// Rendered checks in headless Chromium
const shellDir = join(homedir(), '.cache/ms-playwright')
const shell = readdirSync(shellDir).filter(d => d.startsWith('chromium_headless_shell-')).sort().map(d => join(shellDir, d, 'chrome-headless-shell-linux64/chrome-headless-shell')).filter(existsSync).pop()
if (!shell) {
  check(false, 'headless chromium found')
} else {
  const probe = `<script>addEventListener('load',()=>setTimeout(()=>{const d=document.documentElement,b=document.body;const seal=[...document.images].find(i=>/seal\\.svg/.test(i.currentSrc||i.src));const h1=document.querySelector('h1');const r={contents:(${readContents})(),overflow:d.scrollWidth>innerWidth,broken:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),seal:!!seal&&seal.naturalWidth>0&&seal.getBoundingClientRect().top<innerHeight&&seal.getBoundingClientRect().width>=96,h1:!!h1&&h1.getBoundingClientRect().bottom<=innerHeight,geist:[...document.fonts].some(f=>/Geist/.test(f.family)&&f.status==='loaded'),h1px:h1?parseFloat(getComputedStyle(h1).fontSize):0};const o=document.createElement('output');o.id='__probe';o.textContent=JSON.stringify(r);b.append(o)},500))</script>`
  writeFileSync(join(dist, '__probe.html'), html.replace(/<\/body>/i, `${probe}</body>`))
  const server = spawn('python3', ['-m', 'http.server', String(PORT), '-b', '127.0.0.1', '-d', dist], { stdio: 'ignore' })
  await new Promise(r => setTimeout(r, 700))
  const outDir = join(root, '.check')
  mkdirSync(outDir, { recursive: true })
  try {
    for (const [name, w, h, minH1] of [['desk', 1440, 900, 44], ['phone', 390, 844, 30]]) {
      const args = ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', `--window-size=${w},${h}`, '--virtual-time-budget=5000']
      const dom = spawnSync(shell, [...args, '--dump-dom', `http://127.0.0.1:${PORT}/__probe.html`], { encoding: 'utf8', timeout: 60000, maxBuffer: 64 * 1024 * 1024 }).stdout ?? ''
      const raw = dom.match(/<output id="__probe">([^<]*)<\/output>/)?.[1]
      if (!raw) { check(false, `${name}: page rendered`, 'no probe output'); continue }
      const r = JSON.parse(raw.replace(/&quot;/g, '"').replace(/&amp;/g, '&'))
      const rows = r.contents
      check(rows.length === 7 && Object.entries(phases).every(([phase, name], i) =>
        rows[i]?.id === `phase-${phase}` && rows[i].heading?.includes(name)), `${name}: all seven phases in order`)
      for (const guide of guides) {
        const matches = rows.filter(row => row.links.some(link => link.href === guide.href && link.title === guide.title))
        check(matches.length === 1 && matches[0].id === `phase-${guide.phase}`, `${name}: ${guide.title} in phase ${guide.phase}`)
      }
      check(!r.overflow, `${name} ${w}px: no horizontal scroll`)
      check(r.broken.length === 0, `${name}: every image loads`, r.broken.join(', '))
      check(r.seal, `${name}: seal visible in the first screen`)
      check(r.h1, `${name}: h1 inside the first screen`)
      check(r.geist, `${name}: Geist font loaded`)
      check(r.h1px >= minH1, `${name}: h1 at least ${minH1}px`, String(r.h1px))
      spawnSync(shell, [...args.slice(0, 3), `--window-size=${w},${name === 'desk' ? 5200 : 7800}`, '--virtual-time-budget=5000', `--screenshot=${join(outDir, `${name}.png`)}`, `http://127.0.0.1:${PORT}/`], { timeout: 60000 })
    }
  } finally {
    server.kill()
    rmSync(join(dist, '__probe.html'), { force: true })
  }
}

for (const p of pass) console.log(`ok   ${p}`)
for (const f of failures) console.log(`FAIL ${f}`)
console.log(`\n${pass.length} passed, ${failures.length} failed`)
process.exit(failures.length ? 1 : 0)

import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'
import { parseHTML } from 'linkedom'

function read(path) {
  const file = `.output/public/${path}`
  assert.ok(existsSync(file), `Missing ${file}. Run pnpm generate before testing.`)
  return readFileSync(file, 'utf8')
}

const page = path => parseHTML(read(path === 'index' ? 'index.html' : `${path}/index.html`)).document
const guides = readdirSync('content/guides').filter(file => file.endsWith('.md'))
  .map(file => `/guides/${file.slice(0, -3)}`)

test('the sitemap lists the homepage, guide index and every guide once', () => {
  const paths = ['index', 'guides', ...guides.map(path => path.slice(1))]
  const canonical = paths.map(path => page(path).querySelector('link[rel="canonical"]').getAttribute('href'))
  const locations = parseHTML(read('sitemap.xml')).document.querySelectorAll('loc')
  assert.deepEqual([...locations].map(loc => loc.textContent).sort(), canonical.sort())
})

test('the homepage shows the Academy headline, subhead and seal', () => {
  const home = page('index')
  assert.equal(home.querySelector('h1').textContent, 'Working with agents is a craft.')
  assert.equal(home.querySelector('.hero-subhead').textContent,
    'An open manual of plain guides and open tools for anyone working with AI agents, in any field.')
  assert.equal(home.querySelector('.hero-actions a:last-child').getAttribute('href'), 'https://chat.wordswithagents.com')
  assert.equal(read(home.querySelector('.seal').getAttribute('src').slice(1)),
    readFileSync('content/landing/brand/wwa-seal.svg', 'utf8'))
})

for (const path of ['index', 'guides']) {
  test(`${path} lists every guide once under one of seven phases`, () => {
    const shelf = page(path).getElementById('guides')
    assert.equal(shelf.querySelectorAll('.volume').length, 7)
    const links = [...shelf.querySelectorAll('.entries a')].map(link => link.getAttribute('href'))
    assert.deepEqual(links.sort(), guides.toSorted())
    for (const cover of shelf.querySelectorAll('a.volume')) {
      const href = cover.getAttribute('href')
      if (href.startsWith('#')) assert.ok(shelf.querySelector(href).querySelectorAll('a').length > 1)
      else assert.ok(guides.includes(href))
    }
  })
}

test('each phase link returns to the list containing the current guide', () => {
  const index = page('guides')
  for (const path of guides) {
    const href = page(path.slice(1)).querySelector('a.phase').getAttribute('href')
    const section = index.querySelector(`.entries a[href="${path}"]`).closest('section')
    assert.equal(href, `/guides#${section.id}`, path)
    assert.equal(section.getAttribute('tabindex'), '-1')
  }
})

test('tools links lead to the focusable section with or without the router', () => {
  assert.equal(page('guides').getElementById('tools').getAttribute('tabindex'), '-1')
  for (const path of ['index', 'guides', ...guides.map(guide => guide.slice(1))]) {
    const href = path === 'guides' ? '#tools' : '/guides#tools'
    const document = page(path)
    for (const parent of ['nav', 'footer'])
      assert.ok(document.querySelector(`${parent} a[href="${href}"]`), path)
  }
})

test('each tool names its task and links to its repository', () => {
  const links = page('guides').querySelectorAll('#tools .shelf a')
  assert.ok(links.length)
  for (const link of links) {
    const name = link.getAttribute('href').split('/').at(-1)
    assert.ok(link.textContent.trim().startsWith(name), name)
    assert.ok(link.querySelector('.task').textContent.trim(), name)
    assert.equal(link.getAttribute('href'), `https://github.com/words-with-agents/${name}`)
  }
})

const illustrated = ['/guides/agent-vs-chat', '/guides/checks-over-reminders', '/guides/review-on-the-artifact', '/guides/seven-ways-to-say-a-prompt']
for (const path of guides) {
  test(`${path} renders for readers and agents`, () => {
    const guide = page(path.slice(1))
    assert.equal(guide.querySelectorAll('h1').length, 1)
    assert.ok(guide.querySelector('.lesson article p'))
    const steps = guide.querySelectorAll('.scene a')
    if (illustrated.includes(path)) assert.equal(steps.length, 3)
    for (const link of steps)
      assert.ok(guide.querySelector(link.getAttribute('href')), link.outerHTML)
    assert.ok(read(`raw${path}.md`).includes(guide.querySelector('h1').textContent))
    assert.ok(read('llms.txt').includes(path))
  })
}

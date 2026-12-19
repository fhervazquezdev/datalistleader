import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const snapshotDir = '/tmp/dll-site'
const sourcePages = JSON.parse(await readFile('/tmp/dll-pages.json', 'utf8'))
const publicDir = new URL('../public/content/', import.meta.url)
const sourceDir = new URL('../src/data/', import.meta.url)

const decode = (value = '') => value
  .replace(/&amp;/g, '&')
  .replace(/&#038;/g, '&')
  .replace(/&#8217;/g, '’')
  .replace(/&#8211;/g, '–')
  .replace(/&#8220;/g, '“')
  .replace(/&#8221;/g, '”')

function cleanHtml(markup) {
  return markup
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, '<div class="legacy-contact-placeholder"><strong>Ready for a quote?</strong><br />Call <a href="tel:+18775003282">(877) 500-3282</a> or email <a href="mailto:info@datalistleader.com">info@datalistleader.com</a>.</div>')
    .replace(/https?:\/\/datalistleader\.com\/wp-content\/uploads\/[\w/.-]+\//g, '/media/')
    .replace(/\/\/datalistleader\.com\/wp-content\/uploads\/[\w/.-]+\//g, '/media/')
    .replace(/https:\/\/datalistleader\.com(?=\/)/g, '')
    .replace(/\sstyle=("[^"]*"|'[^']*')/gi, '')
    .replace(/\sclass=("[^"]*"|'[^']*')/gi, '')
    .replace(/\s(?:data-[\w-]+|aria-[\w-]+)=("[^"]*"|'[^']*')/gi, '')
}

await mkdir(publicDir, { recursive: true })
await mkdir(sourceDir, { recursive: true })

const pages = []
for (const page of sourcePages) {
  const file = await readFile(join(snapshotDir, `${page.id}.html`), 'utf8')
  const start = file.indexOf('<div id="the-content"')
  const openingEnd = start === -1 ? -1 : file.indexOf('>', start)
  const end = openingEnd === -1 ? -1 : file.indexOf('</section>', openingEnd)
  const content = openingEnd === -1 || end === -1 ? '' : cleanHtml(file.slice(openingEnd + 1, end))
  await writeFile(new URL(`${page.id}.html`, publicDir), content)
  const url = new URL(page.link)
  pages.push({
    id: page.id,
    path: url.pathname,
    slug: page.slug,
    title: decode(page.title?.rendered),
    seoTitle: decode(page.yoast_head_json?.title || page.title?.rendered),
    description: decode(page.yoast_head_json?.description || page.excerpt?.rendered || ''),
  })
}

await writeFile(
  new URL('pages.js', sourceDir),
  `// Generated from the public Data List Leader page inventory.\nexport const pages = ${JSON.stringify(pages, null, 2)}\n`,
)

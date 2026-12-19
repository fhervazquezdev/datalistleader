import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pages } from '../src/data/pages.js'

const dist = new URL('../dist/', import.meta.url)
const template = await readFile(new URL('index.html', dist), 'utf8')

const escape = (value = '') => value
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')

function pageDocument(page) {
  const title = escape(page.seoTitle || page.title)
  const description = escape((page.description || 'Highly targeted business, consumer, real estate, and debt lists.').replace(/<[^>]*>/g, '').replace(/\[[^\]]*\]/g, ''))
  const canonical = `https://datalistleader.com${page.path}`
  const seo = [
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:site_name" content="Data List Leader" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ')
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(/\s*<meta name="description"[^>]*\/>/, '')
    .replace('</head>', `    ${seo}\n  </head>`)
}

for (const page of pages) {
  const relative = page.path === '/' ? '' : page.path.replace(/^\//, '')
  const directory = new URL(`${relative}index.html`, dist)
  await mkdir(new URL(relative, dist), { recursive: true })
  await writeFile(directory, pageDocument(page))
}

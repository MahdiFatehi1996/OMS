import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import {
  missingPageMetadata,
  missingRoutes,
  sitemapProblems,
  SITE_ROUTES,
} from './check-routes.mjs'
import { OG_IMAGE_URL } from './site.mjs'

const SITE_ORIGIN = 'https://mahdifatehi1996.github.io/OMS/'
const REQUIRED_SITE_ROUTES = [
  'index.html',
  '404.html',
  'skills/index.html',
  'install.html',
  'concepts.html',
  'workflow.html',
  'changelog.html',
]

function makeDist(files) {
  const distDir = mkdtempSync(join(tmpdir(), 'oms-dist-'))
  const entries = Array.isArray(files) ? files.map((file) => [file, '']) : Object.entries(files)
  for (const [file, content] of entries) {
    mkdirSync(dirname(join(distDir, file)), { recursive: true })
    writeFileSync(join(distDir, file), content)
  }
  return distDir
}

function pageHtml({ canonical = SITE_ORIGIN, ogImage = OG_IMAGE_URL } = {}) {
  return `<!DOCTYPE html><html><head>
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="Install">
<meta property="og:description" content="Install the skills.">
<meta property="og:image" content="${ogImage}">
</head><body></body></html>`
}

test('route coverage requires every published site page', () => {
  for (const route of REQUIRED_SITE_ROUTES) {
    assert.ok(SITE_ROUTES.includes(route), `${route} is not covered`)
  }
})

test('missingRoutes reports absent site and skill pages', (t) => {
  const distDir = makeDist(['index.html'])
  t.after(() => rmSync(distDir, { recursive: true, force: true }))

  const missing = missingRoutes({
    distDir,
    skills: [{ name: 'oms' }],
    siteRoutes: ['index.html', 'install.html'],
  })

  assert.deepEqual(missing, ['install.html', 'skills/oms.html'])
})

test('missingPageMetadata accepts pages with canonical and social tags', (t) => {
  const distDir = makeDist({ 'index.html': pageHtml() })
  t.after(() => rmSync(distDir, { recursive: true, force: true }))

  assert.deepEqual(missingPageMetadata({ distDir, pages: ['index.html'] }), [])
})

test('missingPageMetadata reports a page without an OG image', (t) => {
  const distDir = makeDist({
    'install.html': pageHtml({ canonical: `${SITE_ORIGIN}install`, ogImage: '' }),
  })
  t.after(() => rmSync(distDir, { recursive: true, force: true }))

  assert.deepEqual(
    missingPageMetadata({ distDir, pages: ['install.html'] }),
    ['install.html: missing og:image'],
  )
})

test('missingPageMetadata rejects a canonical that drops the site base', (t) => {
  const distDir = makeDist({
    'install.html': pageHtml({ canonical: 'https://mahdifatehi1996.github.io/install' }),
  })
  t.after(() => rmSync(distDir, { recursive: true, force: true }))

  assert.deepEqual(missingPageMetadata({ distDir, pages: ['install.html'] }), [
    'install.html: canonical https://mahdifatehi1996.github.io/install',
  ])
})

test('sitemapProblems reports a missing sitemap file', (t) => {
  const distDir = makeDist({ 'index.html': pageHtml() })
  t.after(() => rmSync(distDir, { recursive: true, force: true }))

  const problems = sitemapProblems({
    distDir,
    skills: [{ name: 'oms' }],
    siteRoutes: ['index.html'],
  })

  assert.equal(problems.missingFile, true)
})

test('sitemapProblems reports omitted required routes and an included 404', (t) => {
  const distDir = makeDist({
    'sitemap.xml': `<?xml version="1.0"?><urlset>
<url><loc>${SITE_ORIGIN}</loc></url>
<url><loc>${SITE_ORIGIN}install</loc></url>
<url><loc>${SITE_ORIGIN}404</loc></url>
</urlset>`,
  })
  t.after(() => rmSync(distDir, { recursive: true, force: true }))

  const problems = sitemapProblems({
    distDir,
    skills: [{ name: 'oms', }, { name: 'oms-build' }],
    siteRoutes: ['index.html', '404.html', 'install.html', 'skills/index.html'],
  })

  assert.equal(problems.missingFile, false)
  assert.deepEqual(problems.missing, [
    `${SITE_ORIGIN}skills/`,
    `${SITE_ORIGIN}skills/oms`,
    `${SITE_ORIGIN}skills/oms-build`,
  ])
  assert.deepEqual(problems.disallowed, [`${SITE_ORIGIN}404`])
})

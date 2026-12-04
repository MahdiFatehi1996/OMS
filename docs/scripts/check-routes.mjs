import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { readCatalogue, repoCataloguePaths, skillRoute } from './skills.mjs'
import { OG_IMAGE_URL, urlFromHtml } from './site.mjs'

export const SITE_ROUTES = [
  'index.html',
  '404.html',
  'skills/index.html',
  'install.html',
  'concepts.html',
  'workflow.html',
  'changelog.html',
]

const META_TAGS = /<meta\b[^>]*>/gi
const LINK_TAGS = /<link\b[^>]*>/gi

function attribute(tag, name) {
  const match = new RegExp(`\\b${name}=["']([^"']*)["']`, 'i').exec(tag)
  return match?.[1] ?? ''
}

function metaContent(html, property) {
  for (const tag of html.match(META_TAGS) ?? []) {
    if (attribute(tag, 'property') === property) return attribute(tag, 'content')
  }
  return ''
}

function canonicalHref(html) {
  for (const tag of html.match(LINK_TAGS) ?? []) {
    if (attribute(tag, 'rel') === 'canonical') return attribute(tag, 'href')
  }
  return ''
}

export function requiredSitemapUrls({ skills, siteRoutes = SITE_ROUTES }) {
  return [
    ...siteRoutes.filter((route) => route !== '404.html').map(urlFromHtml),
    ...skills.map((skill) => urlFromHtml(`${skillRoute(skill.name).slice(1)}.html`)),
  ]
}

export function missingRoutes({ distDir, skills, siteRoutes = SITE_ROUTES }) {
  const routes = [
    ...siteRoutes,
    ...skills.map((skill) => `${skillRoute(skill.name).slice(1)}.html`),
  ]
  return routes.filter((route) => !existsSync(join(distDir, route)))
}

export function missingPageMetadata({ distDir, pages }) {
  const problems = []
  for (const page of pages) {
    const html = readFileSync(join(distDir, page), 'utf8')
    const canonical = canonicalHref(html)
    const expected = urlFromHtml(page)
    if (!canonical) problems.push(`${page}: missing canonical`)
    else if (canonical !== expected) problems.push(`${page}: canonical ${canonical}`)

    for (const property of ['og:title', 'og:description']) {
      if (!metaContent(html, property)) problems.push(`${page}: missing ${property}`)
    }

    const image = metaContent(html, 'og:image')
    if (!image) problems.push(`${page}: missing og:image`)
    else if (image !== OG_IMAGE_URL) problems.push(`${page}: og:image ${image}`)
  }
  return problems
}

export function sitemapProblems({ distDir, skills, siteRoutes = SITE_ROUTES }) {
  const required = requiredSitemapUrls({ skills, siteRoutes })
  const sitemapPath = join(distDir, 'sitemap.xml')
  if (!existsSync(sitemapPath)) {
    return { missingFile: true, missing: required, disallowed: [] }
  }

  const xml = readFileSync(sitemapPath, 'utf8')
  const locations = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((match) => match[1])
  const notFound = urlFromHtml('404.html')

  return {
    missingFile: false,
    missing: required.filter((url) => !locations.includes(url)),
    disallowed: locations.includes(notFound) ? [notFound] : [],
  }
}

function main() {
  const docsDir = fileURLToPath(new URL('..', import.meta.url))
  const distDir = join(docsDir, '.vitepress', 'dist')
  const { skills } = readCatalogue(repoCataloguePaths(join(docsDir, '..')))
  const pages = [
    ...SITE_ROUTES,
    ...skills.map((skill) => `${skillRoute(skill.name).slice(1)}.html`),
  ]

  const missing = missingRoutes({ distDir, skills, siteRoutes: SITE_ROUTES })
  const present = pages.filter((page) => !missing.includes(page))
  const metadata = missingPageMetadata({ distDir, pages: present })
  const sitemap = sitemapProblems({ distDir, skills, siteRoutes: SITE_ROUTES })

  const problems = [
    ...missing.map((route) => `missing page: ${route}`),
    ...metadata,
    ...(sitemap.missingFile ? ['missing sitemap.xml'] : []),
    ...sitemap.missing.map((url) => `sitemap is missing ${url}`),
    ...sitemap.disallowed.map((url) => `sitemap must not list ${url}`),
  ]

  if (problems.length > 0) {
    console.error(`Route coverage failed: ${problems.length} problem(s)`)
    for (const problem of problems) console.error(`  ${problem}`)
    process.exitCode = 1
  } else {
    console.log(
      `Route coverage: ${skills.length} skill pages, ${SITE_ROUTES.length} site routes, ` +
        `metadata and sitemap complete`,
    )
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main()

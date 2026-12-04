import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'node:url'
import {
  readCatalogue,
  repoCataloguePaths,
  REPO,
  skillRoute,
} from '../scripts/skills.mjs'
import { displayVersion } from '../scripts/version.mjs'
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  routeFromPath,
  SITE_BASE,
  SITE_DESCRIPTION,
  SITE_HOSTNAME,
  SITE_NAME,
  siteUrl,
} from '../scripts/site.mjs'

const base = SITE_BASE
const repo = `https://github.com/${REPO}`
const repoRoot = fileURLToPath(new URL('../..', import.meta.url))
const version = displayVersion(process.env.OMS_VERSION)

const { groups } = readCatalogue(repoCataloguePaths(repoRoot))

const skillsSidebar = [
  { text: 'Catalogue', link: '/skills/' },
  ...groups.map((group) => ({
    text: group.title,
    items: group.skills.map((skill) => ({
      text: skill.name,
      link: skillRoute(skill.name),
    })),
  })),
]

export default defineConfig({
  lang: 'en-US',
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  base,
  cleanUrls: true,
  srcExclude: ['agents/**', 'adr/**'],
  vite: {
    define: {
      __OMS_VERSION__: JSON.stringify(version),
    },
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}monogram.svg` }],
    ['meta', { name: 'theme-color', content: '#4f46e5' }],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
  ],
  sitemap: {
    hostname: `${SITE_HOSTNAME}${SITE_BASE}`,
    transformItems: (items) =>
      items.filter((item) => !['404', '/404', '/404.html'].includes(item.url)),
  },
  transformHead({ pageData, title, description }) {
    const url = siteUrl(routeFromPath(pageData.relativePath))
    const socialTitle = title || SITE_NAME
    return [
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: socialTitle }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:type', content: pageData.frontmatter.layout === 'home' ? 'website' : 'article' }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { property: 'og:image', content: OG_IMAGE_URL }],
      ['meta', { property: 'og:image:width', content: String(OG_IMAGE_WIDTH) }],
      ['meta', { property: 'og:image:height', content: String(OG_IMAGE_HEIGHT) }],
      ['meta', { property: 'og:image:alt', content: `${SITE_NAME} — engineering skills for coding agents` }],
      ['meta', { property: 'og:site_name', content: SITE_NAME }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: socialTitle }],
      ['meta', { name: 'twitter:description', content: description }],
      ['meta', { name: 'twitter:image', content: OG_IMAGE_URL }],
      ['meta', { name: 'twitter:image:alt', content: `${SITE_NAME} — engineering skills for coding agents` }],
    ]
  },
  themeConfig: {
    logo: '/monogram.svg',
    siteTitle: 'OMS',
    nav: [
      { text: 'Install', link: '/install' },
      { text: 'Workflow', link: '/workflow' },
      { text: 'Skills', link: '/skills/' },
      { text: 'Concepts', link: '/concepts' },
      { text: 'Changelog', link: '/changelog' },
      { text: 'GitHub', link: repo },
    ],
    sidebar: {
      '/skills/': skillsSidebar,
    },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: repo }],
    footer: {
      message: 'MIT licensed. Built from the skills in the repository.',
      copyright: `© Mohammad Fatehi · ${version}`,
    },
    outline: { level: [2, 3] },
    docFooter: { prev: false, next: false },
  },
})

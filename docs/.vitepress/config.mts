import { defineConfig } from 'vitepress'
import { fileURLToPath } from 'node:url'
import {
  readCatalogue,
  repoCataloguePaths,
  REPO,
  skillRoute,
} from '../scripts/skills.mjs'

const base = '/OMS/'
const repo = `https://github.com/${REPO}`
const repoRoot = fileURLToPath(new URL('../..', import.meta.url))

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
  title: 'OMS — Oh My Skills',
  description:
    'Engineering skills for coding agents: interview, spec, tickets, build, review, retro.',
  base,
  cleanUrls: true,
  srcExclude: ['agents/**', 'adr/**'],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}monogram.svg` }],
    ['meta', { name: 'theme-color', content: '#4f46e5' }],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
  ],
  themeConfig: {
    logo: '/monogram.svg',
    siteTitle: 'OMS',
    nav: [
      { text: 'Install', link: '/install' },
      { text: 'Workflow', link: '/workflow' },
      { text: 'Skills', link: '/skills/' },
      { text: 'Concepts', link: '/concepts' },
      { text: 'GitHub', link: repo },
    ],
    sidebar: {
      '/skills/': skillsSidebar,
    },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: repo }],
    footer: {
      message: 'MIT licensed. Built from the skills in the repository.',
      copyright: '© Mohammad Fatehi',
    },
    outline: { level: [2, 3] },
    docFooter: { prev: false, next: false },
  },
})

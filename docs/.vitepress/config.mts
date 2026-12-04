import { defineConfig } from 'vitepress'

const repo = 'https://github.com/MahdiFatehi1996/OMS'

export default defineConfig({
  lang: 'en-US',
  title: 'OMS — Oh My Skills',
  description:
    'Engineering skills for coding agents: interview, spec, tickets, build, review, retro.',
  base: '/OMS/',
  cleanUrls: true,
  srcExclude: ['agents/**', 'adr/**'],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/OMS/monogram.svg' }],
    ['meta', { name: 'theme-color', content: '#4f46e5' }],
    ['meta', { name: 'color-scheme', content: 'light dark' }],
  ],
  themeConfig: {
    logo: '/monogram.svg',
    siteTitle: 'OMS',
    nav: [
      { text: 'Install', link: '/#install' },
      { text: 'GitHub', link: repo },
    ],
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: repo }],
    footer: {
      message: 'MIT licensed. Built from the skills in the repository.',
      copyright: '© Mohammad Fatehi',
    },
    outline: { level: [2, 3] },
    docFooter: { prev: false, next: false },
  },
  appearance: true,
})

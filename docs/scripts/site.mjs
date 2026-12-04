// One place for the production site identity. The VitePress config and the
// post-build checks both read from here so the base path cannot drift.
export const SITE_HOSTNAME = 'https://mahdifatehi1996.github.io'
export const SITE_BASE = '/OMS/'
export const SITE_NAME = 'OMS — Oh My Skills'
export const SITE_LANG = 'en-US'
export const SITE_DESCRIPTION =
  'Engineering skills for coding agents: interview, spec, tickets, build, review, retro.'
export const OG_IMAGE_FILE = 'og-image.png'
export const OG_IMAGE_WIDTH = 1200
export const OG_IMAGE_HEIGHT = 630
export const OG_IMAGE_ALT = `${SITE_NAME} — engineering skills for coding agents`

export function siteUrl(route = '') {
  return `${SITE_HOSTNAME}${SITE_BASE}${route.replace(/^\/+/, '')}`
}

export const OG_IMAGE_URL = siteUrl(OG_IMAGE_FILE)

// `index.md` and `index.html` collapse to the directory route; clean URLs drop
// the extension everywhere else.
export function routeFromPath(relativePath) {
  return relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
}

export function routeFromHtml(file) {
  return file.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')
}

export function urlFromHtml(file) {
  return siteUrl(routeFromHtml(file))
}

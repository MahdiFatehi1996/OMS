import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  OG_IMAGE_ALT,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_URL,
  OG_IMAGE_WIDTH,
  SITE_BASE,
  SITE_LANG,
  SITE_NAME,
  siteUrl,
} from './site.mjs'

const docsDir = fileURLToPath(new URL('..', import.meta.url))
const distDir = join(docsDir, '.vitepress', 'dist')

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function frontmatterValue(source, field) {
  const match = new RegExp(`^${field}:\\s*(.+)$`, 'm').exec(source)
  return match?.[1].trim() ?? ''
}

const source = readFileSync(join(docsDir, '404.md'), 'utf8')
const title = frontmatterValue(source, 'title') || 'Page not found'
const description =
  frontmatterValue(source, 'description') ||
  'That URL does not exist on the OMS site. Start at the home page or browse the skill catalogue.'
const url = siteUrl('404')

const html = `<!DOCTYPE html>
<html lang="${SITE_LANG}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>${escapeHtml(title)} | ${escapeHtml(SITE_NAME)}</title>
    <meta name="description" content="${escapeHtml(description)}">
    <meta name="robots" content="noindex">
    <link rel="icon" type="image/svg+xml" href="${SITE_BASE}monogram.svg">
    <meta name="theme-color" content="#4f46e5">
    <meta name="color-scheme" content="light dark">
    <link rel="canonical" href="${url}">
    <meta property="og:title" content="${escapeHtml(title)} | ${escapeHtml(SITE_NAME)}">
    <meta property="og:description" content="${escapeHtml(description)}">
    <meta property="og:type" content="article">
    <meta property="og:url" content="${url}">
    <meta property="og:image" content="${OG_IMAGE_URL}">
    <meta property="og:image:width" content="${OG_IMAGE_WIDTH}">
    <meta property="og:image:height" content="${OG_IMAGE_HEIGHT}">
    <meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}">
    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeHtml(title)} | ${escapeHtml(SITE_NAME)}">
    <meta name="twitter:description" content="${escapeHtml(description)}">
    <meta name="twitter:image" content="${OG_IMAGE_URL}">
    <meta name="twitter:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}">
    <style>
      :root {
        color-scheme: light dark;
        --oms-bg: #ffffff;
        --oms-text: #3c3c43;
        --oms-muted: #5f5f66;
        --oms-brand: #4f46e5;
        --oms-border: #e2e2e6;
      }
      @media (prefers-color-scheme: dark) {
        :root {
          --oms-bg: #1b1b1f;
          --oms-text: #dfdfd6;
          --oms-muted: #98989f;
          --oms-brand: #a5b4fc;
          --oms-border: #2e2e32;
        }
      }
      * { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        padding: 48px 24px;
        background: var(--oms-bg);
        color: var(--oms-text);
        font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
        line-height: 1.6;
      }
      main { max-width: 560px; text-align: center; }
      .code { margin: 0; font-size: 64px; font-weight: 600; line-height: 1; color: var(--oms-brand); }
      h1 { margin: 18px 0 0; font-size: 22px; letter-spacing: 0.08em; }
      .lead { margin: 20px auto 0; max-width: 440px; color: var(--oms-muted); }
      .actions { margin-top: 32px; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
      .actions a {
        display: inline-block;
        border: 1px solid var(--oms-brand);
        border-radius: 16px;
        padding: 6px 18px;
        color: var(--oms-brand);
        font-weight: 600;
        text-decoration: none;
      }
      .actions a:first-child { background: var(--oms-brand); color: var(--oms-bg); }
      .actions a:focus-visible { outline: 2px solid var(--oms-brand); outline-offset: 3px; }
    </style>
  </head>
  <body>
    <main id="main-content">
      <p class="code">404</p>
      <h1>PAGE NOT FOUND</h1>
      <p class="lead">${escapeHtml(description)}</p>
      <div class="actions">
        <a href="${SITE_BASE}">Go to the home page</a>
        <a href="${SITE_BASE}skills/">Browse the skill catalogue</a>
      </div>
    </main>
  </body>
</html>
`

writeFileSync(join(distDir, '404.html'), html)

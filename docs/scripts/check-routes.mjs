import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { readCatalogue, repoCataloguePaths, skillRoute } from './skills.mjs'

export const SITE_ROUTES = [
  'index.html',
  '404.html',
  'skills/index.html',
  'install.html',
  'concepts.html',
  'workflow.html',
  'changelog.html',
]

export function missingRoutes({ distDir, skills, siteRoutes = SITE_ROUTES }) {
  const routes = [
    ...siteRoutes,
    ...skills.map((skill) => `${skillRoute(skill.name).slice(1)}.html`),
  ]
  return routes.filter((route) => !existsSync(join(distDir, route)))
}

function main() {
  const docsDir = fileURLToPath(new URL('..', import.meta.url))
  const distDir = join(docsDir, '.vitepress', 'dist')
  const { skills } = readCatalogue(repoCataloguePaths(join(docsDir, '..')))
  const missing = missingRoutes({ distDir, skills })
  const total = SITE_ROUTES.length + skills.length

  if (missing.length > 0) {
    console.error(`Route coverage failed: ${missing.length} of ${total} routes missing`)
    for (const route of missing) console.error(`  ${route}`)
    process.exitCode = 1
  } else {
    console.log(
      `Route coverage: ${skills.length} skill pages and ${SITE_ROUTES.length} site routes present`,
    )
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main()

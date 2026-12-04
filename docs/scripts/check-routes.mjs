import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { readCatalogue, repoCataloguePaths, skillRoute } from './skills.mjs'

const docsDir = fileURLToPath(new URL('..', import.meta.url))
const distDir = join(docsDir, '.vitepress', 'dist')

const { skills } = readCatalogue(repoCataloguePaths(join(docsDir, '..')))

const siteRoutes = ['index.html', '404.html', 'skills/index.html', 'workflow.html']
const routes = [
  ...siteRoutes,
  ...skills.map((skill) => `${skillRoute(skill.name).slice(1)}.html`),
]
const missing = routes.filter((route) => !existsSync(join(distDir, route)))

if (missing.length > 0) {
  console.error(`Route coverage failed: ${missing.length} of ${routes.length} routes missing`)
  for (const route of missing) console.error(`  ${route}`)
  process.exitCode = 1
} else {
  console.log(
    `Route coverage: ${skills.length} skill pages and ${siteRoutes.length} site routes present`,
  )
}

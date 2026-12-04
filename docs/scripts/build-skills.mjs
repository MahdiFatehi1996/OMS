import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildSkills,
  repoCataloguePaths,
  SkillCatalogueError,
} from './skills.mjs'

const docsDir = fileURLToPath(new URL('..', import.meta.url))
const outDir = join(docsDir, 'skills')

try {
  const { catalogue, written, unchanged, removed } = buildSkills({
    ...repoCataloguePaths(join(docsDir, '..')),
    outDir,
  })
  console.log(
    `Skills catalogue: ${catalogue.skills.length} skills, ` +
      `${written.length} written, ${unchanged.length} unchanged, ${removed.length} removed`,
  )
} catch (error) {
  if (!(error instanceof SkillCatalogueError)) throw error
  console.error('Skill catalogue build failed:')
  for (const problem of error.problems) {
    console.error(`  ${problem.folder}: ${problem.reason}`)
  }
  process.exitCode = 1
}

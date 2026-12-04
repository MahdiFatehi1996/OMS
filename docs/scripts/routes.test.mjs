import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { missingRoutes, SITE_ROUTES } from './check-routes.mjs'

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
  for (const file of files) {
    mkdirSync(dirname(join(distDir, file)), { recursive: true })
    writeFileSync(join(distDir, file), '')
  }
  return distDir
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

import test from 'node:test'
import assert from 'node:assert/strict'
import { displayVersion } from './version.mjs'

test('a release tag becomes a v-prefixed display version', () => {
  assert.equal(displayVersion('v0.1.0'), 'v0.1.0')
  assert.equal(displayVersion('1.2.3'), 'v1.2.3')
  assert.equal(displayVersion('v2.0.0-rc.1'), 'v2.0.0-rc.1')
  assert.equal(displayVersion('oms-v0.1.0'), 'v0.1.0')
  assert.equal(displayVersion('release-1.4.0'), 'v1.4.0')
})

test('a build without release metadata shows the development fallback', () => {
  assert.equal(displayVersion(undefined), 'dev')
  assert.equal(displayVersion(''), 'dev')
  assert.equal(displayVersion('   '), 'dev')
})

test('a value that is not a semver tag passes through trimmed', () => {
  assert.equal(displayVersion(' release-2026.1 '), 'release-2026.1')
})

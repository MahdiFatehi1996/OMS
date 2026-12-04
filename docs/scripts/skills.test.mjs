import test from 'node:test'
import assert from 'node:assert/strict'
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { buildSkills, readCatalogue, SkillCatalogueError } from './skills.mjs'

const REPO_URL = 'https://github.com/MahdiFatehi1996/OMS'

function skillSource({
  name,
  description = 'A skill.',
  userInvoked = false,
  body = 'Body text.\n',
}) {
  const lines = ['---', `name: ${name}`, `description: ${description}`]
  if (userInvoked) lines.push('disable-model-invocation: true')
  lines.push('---', '', body)
  return lines.join('\n')
}

function makeTree({ skills, readme }) {
  const root = mkdtempSync(join(tmpdir(), 'oms-skills-'))
  const skillsRoot = join(root, 'skills')
  mkdirSync(skillsRoot)
  for (const [folder, source] of Object.entries(skills)) {
    mkdirSync(join(skillsRoot, folder))
    writeFileSync(join(skillsRoot, folder, 'SKILL.md'), source)
  }
  const readmePath = join(root, 'README.md')
  writeFileSync(readmePath, readme ?? '# OMS\n\n## Skills\n')
  const outDir = join(root, 'out')
  return { root, skillsRoot, readmePath, outDir }
}

function build(tree) {
  return buildSkills({
    skillsRoot: tree.skillsRoot,
    readmePath: tree.readmePath,
    outDir: tree.outDir,
  })
}

function page(tree, name) {
  return readFileSync(join(tree.outDir, `${name}.md`), 'utf8')
}

function index(tree) {
  return readFileSync(join(tree.outDir, 'index.md'), 'utf8')
}

function expectProblem(tree, folder, reason) {
  assert.throws(
    () =>
      readCatalogue({
        skillsRoot: tree.skillsRoot,
        readmePath: tree.readmePath,
      }),
    (error) => {
      assert.ok(error instanceof SkillCatalogueError, 'expected SkillCatalogueError')
      assert.match(error.message, new RegExp(folder))
      assert.match(error.message, reason)
      return true
    },
  )
}

const TWO_SKILLS = {
  skills: {
    'oms-alpha': skillSource({
      name: 'oms-alpha',
      description: '"Alpha does things."',
      userInvoked: true,
    }),
    'oms-beta': skillSource({
      name: 'oms-beta',
      description: 'Beta does other things.',
      body: 'Beta body.\n',
    }),
  },
  readme: [
    '# OMS',
    '',
    '## Skills',
    '',
    '### Start here',
    '',
    '| Skill | Purpose |',
    '| --- | --- |',
    '| `oms-alpha`* | First |',
    '',
    '### Tools',
    '',
    '| Skill | Purpose |',
    '| --- | --- |',
    '| `oms-beta` | Second |',
    '',
  ].join('\n'),
}

test('builds one page per skill with description, badge, install, source, and body', () => {
  const tree = makeTree(TWO_SKILLS)
  const result = build(tree)

  assert.deepEqual(
    result.catalogue.skills.map((skill) => skill.name),
    ['oms-alpha', 'oms-beta'],
  )
  assert.ok(existsSync(join(tree.outDir, 'index.md')))
  assert.ok(existsSync(join(tree.outDir, 'oms-alpha.md')))
  assert.ok(existsSync(join(tree.outDir, 'oms-beta.md')))

  const alpha = page(tree, 'oms-alpha')
  assert.match(alpha, /^title: oms-alpha$/m)
  assert.match(alpha, /^# oms-alpha$/m)
  assert.match(alpha, /Alpha does things\./)
  assert.match(alpha, /User-invoked/)
  assert.match(
    alpha,
    /npx skills@latest add MahdiFatehi1996\/OMS --skill oms-alpha/,
  )
  assert.ok(
    alpha.includes(`${REPO_URL}/blob/main/skills/oms-alpha/SKILL.md`),
  )
  assert.match(alpha, /Body text\./)

  const beta = page(tree, 'oms-beta')
  assert.match(beta, /Model-invoked/)
  assert.match(beta, /Beta body\./)

  const contents = index(tree)
  assert.ok(contents.indexOf('## Start here') < contents.indexOf('## Tools'))
  assert.match(contents, /\[`oms-alpha`\]\(\/skills\/oms-alpha\)/)
  assert.match(contents, /\[`oms-beta`\]\(\/skills\/oms-beta\)/)
})

test('normalises CRLF and unquotes descriptions', () => {
  const tree = makeTree({
    skills: {
      'oms-crlf': skillSource({
        name: 'oms-crlf',
        description: '"He said \\"hi\\" to CRLF."',
        body: 'Line one.\nLine two.\n',
      }).replaceAll('\n', '\r\n'),
    },
    readme: '# OMS\r\n\r\n## Skills\r\n\r\n### Tools\r\n\r\n| Skill | Purpose |\r\n| --- | --- |\r\n| `oms-crlf` | One |\r\n',
  })

  build(tree)

  const content = page(tree, 'oms-crlf')
  assert.ok(!content.includes('\r'), 'page still contains CR')
  assert.ok(!index(tree).includes('\r'), 'index still contains CR')
  assert.match(content, /He said "hi" to CRLF\./)
  assert.match(content, /^Line one\.$/m)
  assert.match(content, /^Line two\.$/m)
})

test('escapes raw HTML outside code and leaves inline and fenced code intact', () => {
  const body = [
    'Raw <critical> and <TAG id="1"> outside.',
    '',
    'Inline `<TAG id="1">` stays.',
    '',
    '```html',
    '<div class="fence"><b>raw</b></div>',
    '```',
    '',
  ].join('\n')
  const tree = makeTree({
    skills: {
      'oms-escape': skillSource({
        name: 'oms-escape',
        description: 'A <b>bold</b> skill.',
        body,
      }),
    },
  })

  build(tree)
  const content = page(tree, 'oms-escape')

  assert.match(content, /Raw &lt;critical> and &lt;TAG id="1"> outside\./)
  assert.match(index(tree), /A &lt;b>bold&lt;\/b> skill\./)
  assert.ok(content.includes('Inline `<TAG id="1">` stays.'))
  assert.ok(content.includes('<div class="fence"><b>raw</b></div>'))
  assert.ok(content.includes('```html'))
})

test('keeps the contents of a fence that shows a nested fence', () => {
  const body = [
    '```markdown',
    '    ```',
    '<div>inside code</div>',
    '```',
    '',
    '<div>outside code</div>',
    '',
  ].join('\n')
  const tree = makeTree({
    skills: { 'oms-nested': skillSource({ name: 'oms-nested', body }) },
  })

  build(tree)
  const content = page(tree, 'oms-nested')

  assert.ok(content.includes('    ```'), 'indented nested fence was consumed')
  assert.ok(content.includes('<div>inside code</div>'))
  assert.match(content, /&lt;div>outside code&lt;\/div>/)
})

test('recognises a fence nested under a list item', () => {
  const body = [
    '- item',
    '',
    '    ```html',
    '    <div class="nested"></div>',
    '    ```',
    '',
    '<div class="prose"></div>',
    '',
  ].join('\n')
  const tree = makeTree({
    skills: { 'oms-list': skillSource({ name: 'oms-list', body }) },
  })

  build(tree)
  const content = page(tree, 'oms-list')

  assert.ok(content.includes('    ```html'))
  assert.ok(content.includes('    <div class="nested"></div>'))
  assert.match(content, /&lt;div class="prose">&lt;\/div>/)
})

test('rewrites relative links to the skill source folder', () => {
  const body =
    'See [DETAILS.md](./DETAILS.md) and [external](https://example.com).\n'
  const tree = makeTree({
    skills: { 'oms-links': skillSource({ name: 'oms-links', body }) },
  })

  build(tree)
  const content = page(tree, 'oms-links')

  assert.ok(
    content.includes(`${REPO_URL}/blob/main/skills/oms-links/DETAILS.md`),
  )
  assert.ok(content.includes('(https://example.com)'))
})

test('fails on missing frontmatter, naming the folder', () => {
  const tree = makeTree({ skills: { 'oms-broken': '# No frontmatter\n' } })
  expectProblem(tree, 'oms-broken', /missing frontmatter/)
})

test('fails when the name does not match the folder', () => {
  const tree = makeTree({
    skills: {
      'oms-folder': skillSource({ name: 'oms-other' }),
    },
  })
  expectProblem(tree, 'oms-folder', /does not match folder/)
})

test('fails on an empty description, naming the folder', () => {
  const tree = makeTree({
    skills: { 'oms-empty': skillSource({ name: 'oms-empty', description: '""' }) },
  })
  expectProblem(tree, 'oms-empty', /empty description/)
})

test('fails on a duplicate name, naming both folders', () => {
  const tree = makeTree({
    skills: {
      alpha: skillSource({ name: 'shared' }),
      beta: skillSource({ name: 'shared' }),
    },
  })
  assert.throws(
    () =>
      readCatalogue({
        skillsRoot: tree.skillsRoot,
        readmePath: tree.readmePath,
      }),
    (error) => {
      assert.ok(error instanceof SkillCatalogueError)
      assert.match(error.message, /alpha/)
      assert.match(error.message, /beta/)
      assert.match(error.message, /duplicate name "shared"/)
      return true
    },
  )
})

test('fails on an empty skills root', () => {
  const tree = makeTree({ skills: {} })
  expectProblem(tree, 'skills root', /skills root is empty/)
})

test('regeneration is idempotent and removes stale pages', () => {
  const tree = makeTree(TWO_SKILLS)
  build(tree)
  const before = new Map(
    readdirSync(tree.outDir).map((file) => [
      file,
      readFileSync(join(tree.outDir, file), 'utf8'),
    ]),
  )

  const second = build(tree)
  assert.deepEqual(second.written, [])
  for (const [file, content] of before) {
    assert.equal(readFileSync(join(tree.outDir, file), 'utf8'), content)
  }

  rmSync(join(tree.skillsRoot, 'oms-beta'), { recursive: true })
  writeFileSync(join(tree.outDir, 'orphan.md'), '# stale\n')
  const third = build(tree)

  assert.deepEqual(third.removed.sort(), ['oms-beta.md', 'orphan.md'])
  assert.ok(!existsSync(join(tree.outDir, 'oms-beta.md')))
  assert.ok(!index(tree).includes('oms-beta'))
  assert.ok(existsSync(join(tree.outDir, 'oms-alpha.md')))
})

test('orders groups by the README and lists ungrouped skills last', () => {
  const tree = makeTree({
    skills: {
      'oms-c': skillSource({ name: 'oms-c' }),
      'oms-a': skillSource({ name: 'oms-a' }),
      'oms-b': skillSource({ name: 'oms-b' }),
      'oms-zed': skillSource({ name: 'oms-zed' }),
    },
    readme: [
      '# OMS',
      '',
      '## Skills',
      '',
      '### Second',
      '',
      '| Skill | Purpose |',
      '| --- | --- |',
      '| `oms-c` | C |',
      '| `oms-a` | A |',
      '',
      '### First',
      '',
      '| Skill | Purpose |',
      '| --- | --- |',
      '| `oms-b` | B |',
      '',
    ].join('\n'),
  })

  const { catalogue } = build(tree)

  assert.deepEqual(
    catalogue.groups.map((group) => ({
      title: group.title,
      names: group.skills.map((skill) => skill.name),
    })),
    [
      { title: 'Second', names: ['oms-c', 'oms-a'] },
      { title: 'First', names: ['oms-b'] },
      { title: 'Other', names: ['oms-zed'] },
    ],
  )
  assert.deepEqual(
    catalogue.skills.map((skill) => skill.name),
    ['oms-c', 'oms-a', 'oms-b', 'oms-zed'],
  )

  const contents = index(tree)
  assert.ok(contents.indexOf('## Second') < contents.indexOf('## First'))
  assert.ok(contents.indexOf('## First') < contents.indexOf('## Other'))
  assert.ok(contents.indexOf('/skills/oms-c') < contents.indexOf('/skills/oms-a'))
})

import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'

export const REPO = 'MahdiFatehi1996/OMS'
const SOURCE_BASE = `https://github.com/${REPO}/blob/main`

export class SkillCatalogueError extends Error {
  constructor(problems) {
    super(problems.map((problem) => `${problem.folder}: ${problem.reason}`).join('\n'))
    this.name = 'SkillCatalogueError'
    this.problems = problems
  }
}

function normalizeNewlines(text) {
  return text.replace(/\r\n?/g, '\n')
}

function unquote(value) {
  const trimmed = value.trim()
  if (
    trimmed.length >= 2 &&
    (trimmed[0] === '"' || trimmed[0] === "'") &&
    trimmed.at(-1) === trimmed[0]
  ) {
    const inner = trimmed.slice(1, -1)
    return trimmed[0] === '"'
      ? inner.replace(/\\(["\\])/g, '$1')
      : inner.replace(/''/g, "'")
  }
  return trimmed
}

function parseFrontmatter(source) {
  const text = normalizeNewlines(source).replace(/^\uFEFF/, '')
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)/.exec(text)
  if (!match) throw new Error('missing frontmatter')

  const attributes = {}
  for (const line of match[1].split('\n')) {
    const field = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line)
    if (field) attributes[field[1]] = field[2]
  }

  return { attributes, body: text.slice(match[0].length) }
}

function parseSkillSource(source) {
  const { attributes, body } = parseFrontmatter(source)
  const name = unquote(attributes.name ?? '')
  if (!name) throw new Error('missing name in frontmatter')

  const description = unquote(attributes.description ?? '')
  if (!description) throw new Error('empty description in frontmatter')

  return {
    name,
    description,
    userInvoked: unquote(attributes['disable-model-invocation'] ?? '') === 'true',
    body,
  }
}

function loadSkills(skillsRoot) {
  let entries
  try {
    entries = readdirSync(skillsRoot, { withFileTypes: true })
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new SkillCatalogueError([
        { folder: skillsRoot, reason: 'skills root not found' },
      ])
    }
    throw error
  }

  const folders = entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name)
    .sort()

  if (folders.length === 0) {
    throw new SkillCatalogueError([
      { folder: skillsRoot, reason: 'skills root is empty' },
    ])
  }

  const problems = []
  const candidates = []
  for (const folder of folders) {
    let source
    try {
      source = readFileSync(join(skillsRoot, folder, 'SKILL.md'), 'utf8')
    } catch (error) {
      if (error.code === 'ENOENT') {
        problems.push({ folder, reason: 'missing SKILL.md' })
        continue
      }
      throw error
    }

    try {
      candidates.push({ folder, ...parseSkillSource(source) })
    } catch (error) {
      problems.push({ folder, reason: error.message })
    }
  }

  const byName = new Map()
  for (const candidate of candidates) {
    const owners = byName.get(candidate.name) ?? []
    owners.push(candidate)
    byName.set(candidate.name, owners)
  }
  for (const [name, owners] of byName) {
    if (owners.length < 2) continue
    for (const owner of owners) {
      const others = owners
        .filter((candidate) => candidate !== owner)
        .map((candidate) => candidate.folder)
      problems.push({
        folder: owner.folder,
        reason: `duplicate name "${name}" (also in folder ${others.join(', ')})`,
      })
    }
  }

  for (const candidate of candidates) {
    if (candidate.name !== candidate.folder) {
      problems.push({
        folder: candidate.folder,
        reason: `name "${candidate.name}" does not match folder "${candidate.folder}"`,
      })
    }
  }

  if (problems.length > 0) throw new SkillCatalogueError(problems)

  return candidates.map(({ folder, name, description, userInvoked, body }) => ({
    name,
    folder,
    description,
    userInvoked,
    body,
  }))
}

function parseReadmeGroups(markdown) {
  const lines = normalizeNewlines(markdown).split('\n')
  const start = lines.findIndex((line) => /^##\s+Skills\s*$/.test(line))
  if (start === -1) return []

  const groups = []
  let current = null
  for (let index = start + 1; index < lines.length; index += 1) {
    const line = lines[index]
    if (/^##\s+/.test(line)) break

    const heading = /^###\s+(.+?)\s*$/.exec(line)
    if (heading) {
      current = { title: heading[1], names: [] }
      groups.push(current)
      continue
    }

    const row = /^\|\s*`([^`]+)`(?:\*)?\s*\|/.exec(line)
    if (row && current) current.names.push(row[1].trim())
  }

  return groups.filter((group) => group.names.length > 0)
}

export function repoCataloguePaths(repoRoot) {
  return {
    skillsRoot: join(repoRoot, 'skills'),
    readmePath: join(repoRoot, 'README.md'),
  }
}

export function skillRoute(name) {
  return `/skills/${name}`
}

export function readCatalogue({ skillsRoot, readmePath }) {
  const loaded = loadSkills(skillsRoot)
  const readme = readFileSync(readmePath, 'utf8')
  const byName = new Map(loaded.map((skill) => [skill.name, skill]))

  const groups = []
  const used = new Set()
  for (const parsed of parseReadmeGroups(readme)) {
    const members = []
    for (const name of parsed.names) {
      const skill = byName.get(name)
      if (!skill || used.has(name)) continue
      used.add(name)
      members.push(skill)
    }
    if (members.length > 0) groups.push({ title: parsed.title, skills: members })
  }

  const ungrouped = loaded
    .filter((skill) => !used.has(skill.name))
    .sort((left, right) => (left.name < right.name ? -1 : left.name > right.name ? 1 : 0))
  if (ungrouped.length > 0) groups.push({ title: 'Other', skills: ungrouped })

  return { skills: groups.flatMap((group) => group.skills), groups }
}

function transformText(text, folder) {
  return escapeText(text).replace(
    /\]\((?!https?:|mailto:|#|\/)([^)\s]+)\)/g,
    (_match, target) => {
      const relative = target.startsWith('./') ? target.slice(2) : target
      return `](${SOURCE_BASE}/skills/${folder}/${relative})`
    },
  )
}

function transformInline(line, folder) {
  let output = ''
  let index = 0
  while (index < line.length) {
    if (line[index] !== '`') {
      const next = line.indexOf('`', index)
      const end = next === -1 ? line.length : next
      output += transformText(line.slice(index, end), folder)
      index = end
      continue
    }

    const run = /^`+/.exec(line.slice(index))[0]
    let scan = index + run.length
    let close = -1
    while (scan < line.length) {
      if (line[scan] === '`') {
        const closing = /^`+/.exec(line.slice(scan))[0]
        if (closing.length === run.length) {
          close = scan + closing.length
          break
        }
        scan += closing.length
      } else {
        scan += 1
      }
    }

    if (close === -1) {
      output += run
      index += run.length
    } else {
      output += line.slice(index, close)
      index = close
    }
  }
  return output
}

function transformBody(body, folder) {
  const output = []
  let fence = null
  for (const line of normalizeNewlines(body).split('\n')) {
    if (fence) {
      output.push(line)
      const closing = /^([ \t]*)(`{3,}|~{3,})[ \t]*$/.exec(line)
      if (
        closing &&
        closing[2][0] === fence.character &&
        closing[2].length >= fence.length &&
        closing[1].length <= Math.max(fence.indent, 3)
      ) {
        fence = null
      }
      continue
    }

    const opening = /^([ \t]*)(`{3,}|~{3,})/.exec(line)
    if (opening) {
      fence = {
        character: opening[2][0],
        length: opening[2].length,
        indent: opening[1].length,
      }
      output.push(line)
    } else {
      output.push(transformInline(line, folder))
    }
  }
  return output.join('\n')
}

function escapeText(text) {
  return text.replaceAll('<', '&lt;')
}

function renderSkillPage(skill) {
  const badge = skill.userInvoked
    ? '<span class="oms-badge oms-badge--user">User-invoked</span>'
    : '<span class="oms-badge oms-badge--model">Model-invoked</span>'
  const body = transformBody(skill.body, skill.folder)
    .replace(/^\n+/, '')
    .replace(/\s*$/, '\n')

  return [
    '---',
    `title: ${skill.name}`,
    `description: ${JSON.stringify(skill.description)}`,
    '---',
    '',
    `# ${skill.name}`,
    '',
    badge,
    '',
    escapeText(skill.description),
    '',
    '## Install',
    '',
    '```bash',
    `npx skills@latest add ${REPO} --skill ${skill.name}`,
    '```',
    '',
    `[Source: \`skills/${skill.name}/SKILL.md\`](${SOURCE_BASE}/skills/${skill.name}/SKILL.md)`,
    '',
    '---',
    '',
    body,
  ].join('\n')
}

function renderSkillsIndex(catalogue) {
  const lines = [
    '---',
    'title: Skills',
    'description: Every OMS skill, grouped the way the README groups them.',
    '---',
    '',
    '# Skills',
    '',
    "Every OMS skill, grouped the way the README groups them. Each page is generated from the skill's `SKILL.md`.",
    '',
  ]

  for (const group of catalogue.groups) {
    lines.push(`## ${group.title}`, '')
    for (const skill of group.skills) {
      lines.push(
        `- [\`${skill.name}\`](${skillRoute(skill.name)}) — ${escapeText(skill.description)}`,
      )
    }
    lines.push('')
  }

  return lines.join('\n')
}

export function buildSkills({ skillsRoot, readmePath, outDir }) {
  const catalogue = readCatalogue({ skillsRoot, readmePath })

  const pages = new Map()
  pages.set('index.md', renderSkillsIndex(catalogue))
  for (const skill of catalogue.skills) {
    pages.set(`${skill.name}.md`, renderSkillPage(skill))
  }

  mkdirSync(outDir, { recursive: true })
  const written = []
  const unchanged = []
  for (const [file, content] of pages) {
    const path = join(outDir, file)
    if (existsSync(path) && readFileSync(path, 'utf8') === content) {
      unchanged.push(file)
    } else {
      writeFileSync(path, content)
      written.push(file)
    }
  }

  const removed = []
  for (const entry of readdirSync(outDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue
    if (!pages.has(entry.name)) {
      rmSync(join(outDir, entry.name))
      removed.push(entry.name)
    }
  }

  return { catalogue, written, unchanged, removed }
}

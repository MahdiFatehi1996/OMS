# OMS

Oh My Skills. Engineering skills for coding agents: sharpen the problem in an interview, write the spec, slice it into tickets, build test-first under quality gates, review, optionally polish docs and comments, then retro the environment. Intended entry point: `/oms`.

Derived from [mattpocock/skills](https://github.com/mattpocock/skills) and [unclebob/ub-mode](https://github.com/unclebob/ub-mode), both MIT. Renames and changes are recorded in [UPSTREAM.md](UPSTREAM.md).

## Why this repo

I built this for my own embedded work. The test is whether a colleague can install it and work the way I do.

Matt's skills give the agent a good conversation: interview, spec, tickets. ub-mode gives it good code: the quality gates now inside `oms-build`, shared by its solo and swarm modes. I put both under one workflow, added review and retro, and I'm adding the embedded parts I actually need: target builds, on-target checks, memory budgets, interrupt safety, and generated-code boundaries.

It started as a personal toolkit. It works better for me than either source alone, so I'm sharing it.

## Use

The intended way in is **`/oms`**. It walks the workflow one phase at a time: interview, spec, tickets, build, review, the optional docs and comments polish, and retro. At every phase boundary it stops and asks, so you stay in control of what runs next. That is the repo's main purpose: one command that sequences the whole path without letting the agent advance on its own.

The coordinator is convenience, not a dependency. Every phase is also a standalone skill, so call `/oms-build`, `/oms-review`, `/oms-perfect-comments`, or any other directly when that is the one you need. Installing `oms` alone gives you the coordinator; install the skills it names to give it phases to coordinate.

`/oms-build` in particular works outside the workflow: give it a request, a pasted spec, tickets, or a ticket reference and it asks mode, branch, and PR without the interview, spec, or tickets skills or their output.

## Install

### With npx

`npx skills` installs from this repository directly. It adds no package or plugin.

```bash
npx skills@latest add MahdiFatehi1996/OMS
```

It detects your agents and asks which skills to install. To target one:

```bash
npx skills@latest add MahdiFatehi1996/OMS -a claude-code
npx skills@latest add MahdiFatehi1996/OMS -a codex
npx skills@latest add MahdiFatehi1996/OMS -a cursor
```

Add `-g` to install for the user instead of the project, or `--skill <name>` to install one skill. `npx skills@latest update` updates installed skills; re-run `add` to pick up new ones.

### By copying

A skill is a folder containing a `SKILL.md`. Copy the folder into the skills directory your agent reads.

```bash
git clone https://github.com/MahdiFatehi1996/OMS.git
cp -r skills/oms-build ~/.claude/skills/oms-build
```

| Harness | User | Project |
| --- | --- | --- |
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.codex/skills/` | `.codex/skills/` |
| omp | `~/.agents/skills/` | `.agents/skills/` |
| Cursor | `~/.cursor/skills/` | `.cursor/skills/` |
| Grok | `~/.grok/skills/` | `.grok/skills/` |

Use whichever directory your harness scans; the folder shape is the contract. You can also point an agent at the raw file:

```text
https://raw.githubusercontent.com/MahdiFatehi1996/OMS/main/skills/oms-build/SKILL.md
```

The skills ship no plugin, package, or install script. `npx skills` reads the `skills/` folders directly; copying a folder still works. The docs site under `docs/` has its own build toolchain; it is not part of installing a skill. See [ADR-0006](docs/adr/0006-public-docs-site-with-release-driven-deploys.md).

## Setup

Run `/oms-setup` once per repository. It writes `docs/agents/*.md` and the `## Agent skills` block in `AGENTS.md` or `CLAUDE.md`; the engineering skills read that configuration.

## Docs site

The public site is a VitePress build of `docs/`, published at <https://mahdifatehi1996.github.io/OMS/>. To preview it locally with Node 22:

```bash
cd docs
npm ci
npm run dev
```

`npm run build` writes the static site to `docs/.vitepress/dist`. The footer shows the version the site was built from, or `dev` outside a release build; set `OMS_VERSION=v0.1.0` before `npm run build` to preview a release.

### Releases

PR titles and squash-merge titles follow conventional commits: `type(scope): summary`. The type decides the version bump, so use `feat:` for a feature, `fix:` for a bug fix, and `feat!:` or a `BREAKING CHANGE:` footer for a breaking change. Types such as `docs:`, `chore:`, `test:`, and `refactor:` do not trigger a release by themselves. There is no commitlint dependency and no commit hook; review enforces the convention.

Release Please runs on every push to `main` and keeps a release PR up to date with the next semver version and `CHANGELOG.md`. Merging that PR publishes the tag and GitHub release; the first release is `0.1.0`.

GitHub suppresses workflow runs for events created with `GITHUB_TOKEN`, so the release Release Please publishes does not trigger **Deploy site** through its `release: published` trigger. The Release Please workflow therefore dispatches **Deploy site** with the new tag. The `release: published` trigger still covers releases published by a human or by a token other than `GITHUB_TOKEN`.

**Deploy site** installs, tests, builds, uploads the Pages artifact, and deploys. It resolves the version from the triggering release tag, then the optional `version` input on manual dispatch, then the latest published release, and finally `dev`. The site displays that version, and `/changelog` links to the release notes. Superseded deploys are cancelled. There are no pull-request preview deployments.

To redeploy without cutting a new release, run **Actions → Deploy site → Run workflow**. Leave `version` empty to build the latest published release, or enter a tag such as `v0.1.0` to build that release; it falls back to `dev` when no release exists.

### Repository settings

Once per repository:

- **Settings → Pages → Build and deployment → Source**: **GitHub Actions**.
- **Settings → Actions → General → Workflow permissions**: allow GitHub Actions to **create and approve pull requests**, so Release Please can open and update its PR with `GITHUB_TOKEN`.

## Workflow

`oms-documented-interview` → `oms-spec` → `oms-tickets` → `oms-build` (solo or swarm) → `oms-review` → optional `oms-perfect-docs` + `oms-perfect-comments` → `oms-retro`

Each skill on that path stops at its own boundary: the interview ends at the shared understanding, `oms-spec` at the published spec, `oms-tickets` at the published tickets, `oms-build` at its report, `oms-review` at its findings, the optional polish at its report, `oms-retro` at its candidates. The next stage starts only when you ask for it, never on the agent's own. Every question, boundaries included, goes through the harness's interactive question form when it has one and falls back to plain text otherwise. The `oms` skill walks the same hand-offs with a checkpoint at each, including the optional polish gate; `oms-help` routes from a situation to the right skill.

## Skills

Every skill name begins with `oms`, and each folder name equals its skill name. Skills marked `*` are user-invoked (`disable-model-invocation: true`); the rest are model-invoked. Codex metadata lives in each skill's `agents/openai.yaml`.

### Start here

| Skill | Purpose |
| --- | --- |
| `oms-setup`* | Configure a repository for the skills |
| `oms-help`* | Route to the right OMS skill or workflow |
| `oms`* | Coordinate the full workflow |

### Interviews

| Skill | Purpose |
| --- | --- |
| `oms-documented-interview`* | Interview and write GLOSSARY/ADRs as decisions land |
| `oms-structured-interview` | The interview primitive: rounds, frontier, recommendations |
| `oms-ad-hoc-interview`* | Stateless interview for plans outside a repo |

### Plan and build

| Skill | Purpose |
| --- | --- |
| `oms-spec`* | Turn the conversation into a spec on the tracker |
| `oms-tickets`* | Split a plan into tracer-bullet tickets with blocking edges |
| `oms-build`* | Build one ticket solo or the whole spec as a swarm, under the ub-mode gates; asks solo or swarm, which branch, and whether to open a PR |
| `oms-review` | Standards and Spec review over a fixed point |
| `oms-perfect-docs` | Optional polish: take a docs site to its target state, with checks |
| `oms-perfect-comments`* | Optional polish: audit comments, ratchet the rest, leave a repo-local delete skill |
| `oms-retro`* | Retro the agent environment, not the code |
| `oms-tdd` | Red-green-refactor reference |
| `oms-pr` | PR body with the smallest useful evidence |

### On-ramps

| Skill | Purpose |
| --- | --- |
| `oms-triage`* | Move incoming issues to agent-ready briefs |
| `oms-diagnose` | Tight feedback loop first, then a regression test |
| `oms-wayfinder`* | Map an effort too large for one session |

### Design and support

| Skill | Purpose |
| --- | --- |
| `oms-domain` | Sharpen domain terms; write GLOSSARY and ADRs |
| `oms-codebase-design` | Deep-module vocabulary |
| `oms-improve-codebase-architecture`* | Survey deepening opportunities |
| `oms-research` | Background research from primary sources |
| `oms-prototype` | Throwaway code for one design question |
| `oms-questionnaire`* | Questionnaire for knowledge held elsewhere |
| `oms-handoff`* | Portable summary for a fresh session |
| `oms-wizard` | Interactive script for human-only steps |
| `oms-rephrase`* | Re-pitch a message that did not land |
| `oms-teach`* | Learn a topic across sessions |
| `oms-writing` | Reference for documents agents consume |

## License

MIT. Vendored skills © Matt Pocock; quality gates © Robert C. Martin; renames, flat layout, `oms`, and inlining © Mohammad Fatehi. See [LICENSE](LICENSE), [NOTICE](NOTICE), and [UPSTREAM.md](UPSTREAM.md).

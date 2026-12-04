# OMS

Oh My Skills. Engineering skills for coding agents: sharpen the problem in an interview, write the spec, slice it into tickets, build test-first under quality gates, review, then retro the environment.

Derived from [mattpocock/skills](https://github.com/mattpocock/skills) and [unclebob/ub-mode](https://github.com/unclebob/ub-mode), both MIT. Renames and changes are recorded in [UPSTREAM.md](UPSTREAM.md).

## Why this repo

I built this for my own embedded work. The test is whether a colleague can install it and work the way I do.

Matt's skills give the agent a good conversation: interview, spec, tickets. ub-mode gives it good code: the quality gates now inside `build`, shared by its solo and swarm modes. I put both under one workflow, added review and retro, and I'm adding the embedded parts I actually need: target builds, on-target checks, memory budgets, interrupt safety, and generated-code boundaries.

It started as a personal toolkit. It works better for me than either source alone, so I'm sharing it.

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
cp -r skills/build ~/.claude/skills/build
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
https://raw.githubusercontent.com/MahdiFatehi1996/OMS/main/skills/build/SKILL.md
```

The repository ships no plugin, package, or install script. `npx skills` reads the `skills/` folders directly; copying a folder still works.

## Setup

Run `/setup` once per repository. It writes `docs/agents/*.md` and the `## Agent skills` block in `AGENTS.md` or `CLAUDE.md`; the engineering skills read that configuration.

## Workflow

`documented-interview` → `spec` → `tickets` → `build` (solo or swarm) → `review` → `retro`

Each skill on that path stops at its own boundary: the interview ends at the shared understanding, `spec` at the published spec, `tickets` at the published tickets, `build` at its report, `review` at its findings, `retro` at its candidates. The next stage starts only when you ask for it, never on the agent's own. Every question, boundaries included, goes through the harness's interactive question form when it has one and falls back to plain text otherwise. The `workflow` skill walks the same hand-offs with a checkpoint at each; `oms-help` routes from a situation to the right skill.

## Skills

Skills marked `*` are user-invoked (`disable-model-invocation: true`); the rest are model-invoked. Codex metadata lives in each skill's `agents/openai.yaml`.

### Start here

| Skill | Purpose |
| --- | --- |
| `setup`* | Configure a repository for the skills |
| `oms-help`* | Route to the right OMS skill or workflow |
| `workflow`* | Coordinate the full workflow |

### Interviews

| Skill | Purpose |
| --- | --- |
| `documented-interview`* | Interview and write GLOSSARY/ADRs as decisions land |
| `structured-interview` | The interview primitive: rounds, frontier, recommendations |
| `ad-hoc-interview`* | Stateless interview for plans outside a repo |

### Plan and build

| Skill | Purpose |
| --- | --- |
| `spec`* | Turn the conversation into a spec on the tracker |
| `tickets`* | Split a plan into tracer-bullet tickets with blocking edges |
| `build`* | Build one ticket solo or a whole spec as a swarm, under the ub-mode gates |
| `review` | Standards and Spec review over a fixed point |
| `perfect-comments`* | Audit comments, ratchet the rest, and leave a repo-local delete skill |
| `retro`* | Retro the agent environment, not the code |
| `tdd` | Red-green-refactor reference |
| `pr` | PR body with the smallest useful evidence |

### On-ramps

| Skill | Purpose |
| --- | --- |
| `triage`* | Move incoming issues to agent-ready briefs |
| `diagnose` | Tight feedback loop first, then a regression test |
| `wayfinder`* | Map an effort too large for one session |

### Design and support

| Skill | Purpose |
| --- | --- |
| `domain` | Sharpen domain terms; write GLOSSARY and ADRs |
| `codebase-design` | Deep-module vocabulary |
| `improve-codebase-architecture`* | Survey deepening opportunities |
| `perfect-docs` | Target state for a docs site, with checks |
| `research` | Background research from primary sources |
| `prototype` | Throwaway code for one design question |
| `questionnaire`* | Questionnaire for knowledge held elsewhere |
| `handoff`* | Portable summary for a fresh session |
| `wizard` | Interactive script for human-only steps |
| `rephrase`* | Re-pitch a message that did not land |
| `teach`* | Learn a topic across sessions |
| `writing` | Reference for documents agents consume |

## License

MIT. Vendored skills © Matt Pocock; quality gates © Robert C. Martin; renames, flat layout, `workflow`, and inlining © Mohammad Fatehi. See [LICENSE](LICENSE), [NOTICE](NOTICE), and [UPSTREAM.md](UPSTREAM.md).

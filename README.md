# OMS

**Engineering skills for coding agents.**

OMS gives an agent a disciplined way to do real engineering: sharpen the problem, write the spec, slice it into tickets, build test-first under quality gates, review, polish, and retro. One coordinator sequences the path, and every phase also runs on its own.

[Documentation](https://mahdifatehi1996.github.io/OMS/)

## Why OMS

Agents are fast, but speed without process produces code nobody can change. OMS packages the parts of engineering practice that keep a codebase workable into small, composable skills.

Every phase ends at a gate. The agent stops, reports, and waits for you before starting the next one, so you stay in control of what runs. Nothing advances on its own.

The phases are independent. `/oms` is a convenience over the same skills you can call directly, not a framework you have to adopt. Give `/oms-build` a request, a ticket, or a pasted spec and it builds without the earlier phases or their output.

OMS grew out of embedded work. Target builds, on-target checks, memory budgets, interrupt safety, and generated-code boundaries shape where it is heading.

## Installation

### 1. Add the skills

`npx skills` installs from this repository directly. It adds no package or plugin.

```bash
npx skills@latest add MahdiFatehi1996/OMS
```

It detects your agents and asks which skills to install. To target one, add `-a`:

```bash
npx skills@latest add MahdiFatehi1996/OMS -a claude-code
npx skills@latest add MahdiFatehi1996/OMS -a codex
npx skills@latest add MahdiFatehi1996/OMS -a cursor
```

Add `-g` to install for the user instead of the project, or `--skill <name>` to install a single skill. `npx skills@latest update` updates installed skills; re-run `add` to pick up new ones.

### 2. Configure the repository

Run `/oms-setup` once per repository. It writes `docs/agents/*.md` and the `## Agent skills` block in `AGENTS.md` or `CLAUDE.md`; the engineering skills read that configuration.

### 3. Start the workflow

Run `/oms`. It walks the phases one at a time with a checkpoint at each boundary. Run any phase skill directly when that is the one you need.

### Manual installation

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

The skills ship no plugin, package, or install script. `npx skills` reads the `skills/` folders directly; copying a folder still works.

## The workflow

`oms-documented-interview` → `oms-spec` → `oms-tickets` → `oms-build` (solo or swarm) → `oms-review` → optional `oms-perfect-docs` + `oms-perfect-comments` → `oms-retro`

| Phase | Skill | Ends at |
| --- | --- | --- |
| Interview | `oms-documented-interview` | Shared understanding, GLOSSARY, and ADRs |
| Spec | `oms-spec` | A published spec |
| Tickets | `oms-tickets` | Published tickets with blocking edges |
| Build | `oms-build` | A build report and a branch or PR |
| Review | `oms-review` | Standards and Spec findings |
| Polish (optional) | `oms-perfect-docs`, `oms-perfect-comments` | A polish report |
| Retro | `oms-retro` | Candidates for the agent environment |

Each skill on the path stops at its own boundary; the next stage starts only when you ask for it. Every question, boundaries included, goes through the harness's interactive question form when it has one and falls back to plain text otherwise. `/oms` walks the same hand-offs with a checkpoint at each, including the optional polish gate; `/oms-help` routes from a situation to the right skill.

## Reference

Every skill name begins with `oms`, and each folder name equals its skill name. Skills marked `*` are user-invoked (`disable-model-invocation: true`); the rest are model-invoked. Codex metadata lives in each skill's `agents/openai.yaml`.

### Start here

| Skill | Purpose |
| --- | --- |
| [`oms-setup`](./skills/oms-setup/SKILL.md)* | Configure a repository for the skills |
| [`oms-help`](./skills/oms-help/SKILL.md)* | Route to the right OMS skill or workflow |
| [`oms`](./skills/oms/SKILL.md)* | Coordinate the full workflow |

### Interviews

| Skill | Purpose |
| --- | --- |
| [`oms-documented-interview`](./skills/oms-documented-interview/SKILL.md)* | Interview and write GLOSSARY/ADRs as decisions land |
| [`oms-structured-interview`](./skills/oms-structured-interview/SKILL.md) | The interview primitive: rounds, frontier, recommendations |
| [`oms-ad-hoc-interview`](./skills/oms-ad-hoc-interview/SKILL.md)* | Stateless interview for plans outside a repo |

### Plan and build

| Skill | Purpose |
| --- | --- |
| [`oms-spec`](./skills/oms-spec/SKILL.md)* | Turn the conversation into a spec on the tracker |
| [`oms-tickets`](./skills/oms-tickets/SKILL.md)* | Split a plan into tracer-bullet tickets with blocking edges |
| [`oms-build`](./skills/oms-build/SKILL.md)* | Build one ticket solo or the whole spec as a swarm, under the ub-mode gates; asks solo or swarm, which branch, and whether to open a PR |
| [`oms-review`](./skills/oms-review/SKILL.md) | Standards and Spec review over a fixed point |
| [`oms-perfect-docs`](./skills/oms-perfect-docs/SKILL.md) | Optional polish: take a docs site to its target state, with checks |
| [`oms-perfect-comments`](./skills/oms-perfect-comments/SKILL.md)* | Optional polish: audit comments, ratchet the rest, leave a repo-local delete skill |
| [`oms-retro`](./skills/oms-retro/SKILL.md)* | Retro the agent environment, not the code |
| [`oms-tdd`](./skills/oms-tdd/SKILL.md) | Red-green-refactor reference |
| [`oms-pr`](./skills/oms-pr/SKILL.md) | PR body with the smallest useful evidence |

### On-ramps

| Skill | Purpose |
| --- | --- |
| [`oms-triage`](./skills/oms-triage/SKILL.md)* | Move incoming issues to agent-ready briefs |
| [`oms-diagnose`](./skills/oms-diagnose/SKILL.md) | Tight feedback loop first, then a regression test |
| [`oms-wayfinder`](./skills/oms-wayfinder/SKILL.md)* | Map an effort too large for one session |

### Design and support

| Skill | Purpose |
| --- | --- |
| [`oms-domain`](./skills/oms-domain/SKILL.md) | Sharpen domain terms; write GLOSSARY and ADRs |
| [`oms-codebase-design`](./skills/oms-codebase-design/SKILL.md) | Deep-module vocabulary |
| [`oms-improve-codebase-architecture`](./skills/oms-improve-codebase-architecture/SKILL.md)* | Survey deepening opportunities |
| [`oms-research`](./skills/oms-research/SKILL.md) | Background research from primary sources |
| [`oms-prototype`](./skills/oms-prototype/SKILL.md) | Throwaway code for one design question |
| [`oms-questionnaire`](./skills/oms-questionnaire/SKILL.md)* | Questionnaire for knowledge held elsewhere |
| [`oms-handoff`](./skills/oms-handoff/SKILL.md)* | Portable summary for a fresh session |
| [`oms-wizard`](./skills/oms-wizard/SKILL.md) | Interactive script for human-only steps |
| [`oms-rephrase`](./skills/oms-rephrase/SKILL.md)* | Re-pitch a message that did not land |
| [`oms-teach`](./skills/oms-teach/SKILL.md)* | Learn a topic across sessions |
| [`oms-writing`](./skills/oms-writing/SKILL.md) | Reference for documents agents consume |

## Provenance

OMS is derived from [mattpocock/skills](https://github.com/mattpocock/skills) and [unclebob/ub-mode](https://github.com/unclebob/ub-mode), both MIT. Renames and changes are recorded in [UPSTREAM.md](UPSTREAM.md); attribution lives in [NOTICE](NOTICE).

## License

MIT. Vendored skills © Matt Pocock; quality gates © Robert C. Martin; renames, flat layout, `oms`, and inlining © Mohammad Fatehi. See [LICENSE](LICENSE), [NOTICE](NOTICE), and [UPSTREAM.md](UPSTREAM.md).

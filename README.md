# Skills for real engineering

Agent skills for disciplined software engineering: interview the problem, write the spec, slice it into tickets, build it test-first under the ub-mode quality gates, review it, then retro the environment.

Derived from [Matt Pocock's skills](https://github.com/mattpocock/skills) (MIT) and [Uncle Bob's ub-mode](https://github.com/unclebob/ub-mode) (MIT). Renamed, flattened, and extended with `mf-mode`. See [UPSTREAM.md](UPSTREAM.md).

## Install: point your agent at a skill

There is no installer, no plugin, and no npm package. A skill is a folder containing a `SKILL.md`. Copy the folder into the skills directory your agent reads, then invoke it.

```bash
git clone https://github.com/MahdiFatehi1996/skills.git
cp -r skills/build ~/.claude/skills/build
```

Common skills roots:

| Harness | User | Project |
| --- | --- | --- |
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.codex/skills/` | `.codex/skills/` |
| omp | `~/.agents/skills/` | `.agents/skills/` |
| Cursor | `~/.cursor/skills/` | `.cursor/skills/` |
| Grok | `~/.grok/skills/` | `.grok/skills/` |

On Windows the same paths sit under `%USERPROFILE%`. If your harness reads a different directory, use that one: the folder shape is the contract, not the path.

You can also skip the clone. Give the agent the raw file and tell it to follow it:

```text
https://raw.githubusercontent.com/MahdiFatehi1996/skills/main/skills/build/SKILL.md
```

`disable-model-invocation: true` in frontmatter is the Claude Code key that keeps a skill human-invoked. Codex reads the UI metadata in `agents/openai.yaml`. Other harnesses ignore both keys and treat the file as plain instructions.

## Set up a repo once

Run `/setup` in the repo you want to work in. It asks for the issue tracker, the triage label strings, and where the domain docs live, then writes `docs/agents/*.md` and the `## Agent skills` block in `AGENTS.md` or `CLAUDE.md`. The other engineering skills read that configuration; without it they fall back to the local-markdown tracker.

## The main flow

```mermaid
flowchart LR
  I[documented-interview] --> S[spec]
  S --> T[tickets]
  T --> B[build]
  T --> W[swarm]
  B --> R[review]
  W --> R
  R --> E[retro]
```

`mf-mode` is the optional coordinator that walks the same spine, one phase at a time, stopping for a checkpoint before each transition. Use it when you want the sequence held in one place; ignore it when you want a single skill.

## What is in here

### Start here

| Skill | What it does | Invocation |
| --- | --- | --- |
| [`setup`](skills/setup/SKILL.md) | Configure a repo: tracker, triage labels, domain docs | user |
| [`ask-mahdi`](skills/ask-mahdi/SKILL.md) | Router: which skill or flow fits the situation | user |
| [`mf-mode`](skills/mf-mode/SKILL.md) | Optional coordinator over the whole main flow | user |

### Interviews

| Skill | What it does | Invocation |
| --- | --- | --- |
| [`documented-interview`](skills/documented-interview/SKILL.md) | Stateful interview that writes GLOSSARY and ADRs as it goes | user |
| [`structured-interview`](skills/structured-interview/SKILL.md) | The interview primitive: rounds, the frontier, decisions to the human | model |
| [`ad-hoc-interview`](skills/ad-hoc-interview/SKILL.md) | Stateless interview for plans outside a repo | user |

### Plan and build

| Skill | What it does | Invocation |
| --- | --- | --- |
| [`spec`](skills/spec/SKILL.md) | Turn the conversation into a spec on the tracker | user |
| [`tickets`](skills/tickets/SKILL.md) | Split a plan into tracer-bullet tickets with blocking edges | user |
| [`build`](skills/build/SKILL.md) | Build one ticket, test-first, under the ub-mode quality gates | user |
| [`swarm`](skills/swarm/SKILL.md) | Build a whole spec: implementer subagents across the ready frontier, one integration branch | user |
| [`review`](skills/review/SKILL.md) | Two-axis review, Standards and Spec, over a fixed point | model |
| [`retro`](skills/retro/SKILL.md) | Retro the session's environment, not its code | user |
| [`tdd`](skills/tdd/SKILL.md) | Red-green-refactor: what makes a test worth keeping | model |
| [`pr`](skills/pr/SKILL.md) | PR body with the smallest useful visual and before/after evidence | model |

### On-ramps

| Skill | What it does | Invocation |
| --- | --- | --- |
| [`triage`](skills/triage/SKILL.md) | Move incoming issues through the triage roles into agent-ready briefs | user |
| [`diagnose`](skills/diagnose/SKILL.md) | Tight feedback loop first, then a fix with a regression test | model |
| [`wayfinder`](skills/wayfinder/SKILL.md) | Map an effort too big for one session as decision tickets | user |

### Design, docs, and support

| Skill | What it does | Invocation |
| --- | --- | --- |
| [`domain`](skills/domain/SKILL.md) | Sharpen the domain model; write GLOSSARY terms and ADRs | model |
| [`codebase-design`](skills/codebase-design/SKILL.md) | Deep-module vocabulary: interface, seam, depth, leverage | model |
| [`improve-codebase-architecture`](skills/improve-codebase-architecture/SKILL.md) | Survey a codebase for deepening opportunities | user |
| [`perfect-docs`](skills/perfect-docs/SKILL.md) | Target state for a docs site, with checks that keep it true | model |
| [`research`](skills/research/SKILL.md) | Background agent, primary sources, cited Markdown | model |
| [`prototype`](skills/prototype/SKILL.md) | Throwaway code that answers one design question | model |
| [`questionnaire`](skills/questionnaire/SKILL.md) | Questionnaire for knowledge that lives in someone else | user |
| [`handoff`](skills/handoff/SKILL.md) | Portable Markdown summary for a fresh session or harness | user |
| [`wizard`](skills/wizard/SKILL.md) | Interactive bash wizard for steps only a human can take | model |
| [`rephrase`](skills/rephrase/SKILL.md) | Re-pitch a message that did not land | user |
| [`teach`](skills/teach/SKILL.md) | Learn a topic over multiple sessions in a stateful workspace | user |
| [`writing`](skills/writing/SKILL.md) | Reference for documents agents consume | model |

## Attribution

MIT. The vendored skills are Matt Pocock's, the quality gates are Robert C. Martin's, and the renames, the flat layout, `mf-mode`, and the inlining are this repo's. See [LICENSE](LICENSE), [NOTICE](NOTICE), and [UPSTREAM.md](UPSTREAM.md).

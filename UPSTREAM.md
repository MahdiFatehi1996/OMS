# Upstream

What this repo was vendored from, how it was renamed, and what changed.

This is a standalone derivative, not a GitHub fork. The renames make automated upstream merges meaningless, so syncing is a manual, reviewed copy. The pinned commits below are the exact sources.

## Sources

| Source | Commit | Taken |
| --- | --- | --- |
| [mattpocock/skills](https://github.com/mattpocock/skills) v1.3.2 | `58af1d77d729302e277e034758973e42561a63f8` | 27 engineering/productivity skills + `perfect-docs` from `skills/in-progress/` |
| [unclebob/ub-mode](https://github.com/unclebob/ub-mode) | `3da62bf3fcfd2034de41f30d920d2739e566171f` | principles inlined into `oms-build`; no standalone skill |

## Rename map

| Upstream | Here |
| --- | --- |
| `ask-matt` | `oms-help` |
| `code-review` | `oms-review` |
| `codebase-design` | `oms-codebase-design` |
| `diagnosing-bugs` | `oms-diagnose` |
| `domain-modeling` | `oms-domain` |
| `grill-with-docs` | `oms-documented-interview` |
| `implement` | `oms-build` (solo mode) |
| `implement-spec` | `oms-build` (swarm mode) |
| `improve-codebase-architecture` | `oms-improve-codebase-architecture` |
| `grill-me` | `oms-ad-hoc-interview` |
| `grilling` | `oms-structured-interview` |
| `setup-matt-pocock-skills` | `oms-setup` |
| `to-questionnaire` | `oms-questionnaire` |
| `to-spec` | `oms-spec` |
| `to-tickets` | `oms-tickets` |
| `wait-what` | `oms-rephrase` |
| `writing-for-agents` | `oms-writing` |
| `perfect-docs` | `oms-perfect-docs` |
| `handoff`, `pr`, `prototype`, `research`, `retro`, `tdd`, `teach`, `triage`, `wayfinder`, `wizard` | the same name with the `oms-` prefix |

## Structural changes

- **Flat tree.** Everything lives at `skills/<name>/SKILL.md`, not under `engineering/` or `productivity/`. Harnesses that scan one level under a skills root, and users who copy a single folder, both need the flat shape.
- **`oms` namespace.** Every skill folder and frontmatter name begins with `oms`, so a generic name like `build` cannot collide with another collection. The user-invoked coordinator is `oms`, invoked as `/oms`.
- **No packaging layer.** No `.claude-plugin/`, no `.omp-plugin/`, no `package.json`, no install script. Install is a folder copy or `npx skills`; see the README.
- **ub-mode inlined.** `skills/oms-build/SKILL.md` carries the ub-mode gates in its body, per the choice to keep installs dependency-free; the swarm procedure in `skills/oms-build/SWARM.md` points at that single copy. The UML viewer is excluded.
- **`oms-build` merges `implement` and `implement-spec`.** Solo and swarm are modes of one user-invoked skill, chosen when it runs.
- **`oms` added.** New, not upstream: an optional user-invoked coordinator over the workflow, renamed from `workflow` so the path keeps that word.
- **`oms-perfect-comments` added.** New, not upstream: turns Matt Pocock's 20 November 2026 comment-audit prompt into a repeatable skill. See `skills/oms-perfect-comments/CREDITS.md`.
- **Prose renames.** Every `/old-name` trigger, `Skill tool` call, and cross-skill reference was rewritten to the new name. Generic names now carry the `oms` namespace (`/build` became `/oms-build`), and the coordinator is `/oms`. Titles and Codex display names were updated; attribution links to the smart-zone concept were kept.
- **Repo conventions ported into this repo itself.** `oms-setup`'s output (tracker, labels, domain docs) is applied here so the repo's own `AGENTS.md` describes the same pipeline it ships.

## Syncing

To take an upstream change: read the upstream commit, apply the semantic change to the renamed file, then update the pin. Do not `git merge` or `git rebase` from upstream. The ub-mode gates have a single copy in `skills/oms-build/SKILL.md`; a change there reaches both build modes.

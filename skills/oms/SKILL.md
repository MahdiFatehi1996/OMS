---
name: oms
description: "Walk a change through the workflow: structured interview, spec, tickets, build, review, optional docs and comments polish, retro. Optional; invoke explicitly when you want the phases sequenced under one coordinator."
disable-model-invocation: true
---

# OMS

An optional coordinator over the workflow. It owns no procedure of its own: it does the intake check, runs the existing skills in order, and holds the phase boundaries so the human stays in control.

Use it when you want the workflow driven from one place. Ignore it for a single skill: every phase stays directly invocable.

## Before you start

Read `AGENTS.md` and `docs/agents/*.md` if they exist. If the repo has not been configured, tell the user to run `/oms-setup` and stop.

State the goal in one sentence. If the effort plainly exceeds one session's context (a greenfield project, or a feature too large to hold), stop and hand off to `/oms-wayfinder`: do not start the workflow.

## The phases

| Phase | Skill | What it produces |
| --- | --- | --- |
| 0. Intake | this skill | one-sentence goal, tracker and doc layout read |
| 1. Interview | `oms-structured-interview` + `oms-domain` | shared understanding, GLOSSARY/ADR updates |
| 2. Spec | `/oms-spec` | spec on the tracker |
| 3. Tickets | `/oms-tickets` | tracer-bullet tickets with blocking edges |
| 4. Build | `/oms-build` | code on a branch, solo or as a swarm; the user merges |
| 5. Review | `oms-review` | Standards + Spec findings, fixed |
| 6. Polish (optional) | `oms-perfect-docs` + `/oms-perfect-comments` (or repo-local `/oms-delete-comment`) | docs site at target; comment policy established or refreshed, with a repo-local `oms-delete-comment` skill |
| 7. Retro | `/oms-retro` | environment improvements |

## The rule

Run one phase at a time. At the end of each phase, print a checkpoint of at most three lines:

- what is settled,
- what the next phase will do,
- what would change if the user chose differently.

Then ask: continue, adjust, or stop. Put that question through the harness's interactive question capability when available (an `ask` tool, a form, a multiple-choice prompt): one form, the three choices, free text for an adjustment. Fall back to plain text only when the harness offers none. Wait for an answer. When the next phase is user-invoked, a yes does not run it: print its exact command and tell the user they must run it themselves, then wait for them to report back. Never advance on your own. At the review boundary, the optional polish gate below replaces this question. A phase reporting back is not permission for the next one: `/oms-spec` done does not authorize `/oms-tickets`, `/oms-tickets` done does not authorize `/oms-build`, `oms-review` done does not authorize polish or `/oms-retro`, and polish done does not authorize `/oms-retro`.

## Calling phases

- **Call directly** (model-invoked): `oms-structured-interview`, `oms-domain`, `oms-review`, `oms-perfect-docs`. For `oms-review`, pass the fixed point the user names, fix what it finds, and re-run it if the fixes were substantial.
- **Hand the command to the human and wait** (user-invoked): `/oms-spec`, `/oms-tickets`, `/oms-build`, `/oms-perfect-comments` (or the repo-local `/oms-delete-comment` for a scoped pass), `/oms-retro`. Print the exact command and what to pass it, tell the user they must run it themselves, then wait for them to report back. Do not simulate the phase or write its artifact yourself.

Coordination the phase skills do not own:

- If the user already has a spec, offer to skip to tickets; do not skip on your own.
- One spec per effort; if the conversation produced several, split them.
- Pass `/oms-build` the ticket or the spec; it always asks solo or swarm, then the branch and PR. Do not answer those questions for the user.
- Run `/oms-retro` in the session being reviewed, before any clear. It is the last phase: stop after it reports.

## The optional polish gate

After `oms-review` and its fixes, before `/oms-retro`, offer polish once. It is optional and never assumed: do not run either polish skill on your own.

Check what applies to this effort:

- `oms-perfect-docs` when the change touches a docs site, a public export, or a quick start. Skip it, with one line saying why, when the repo ships no docs site and no public API docs.
- Comments, by what the repo already has:
  - **No policy**: the repository's check path has no comment ratchet. Offer `/oms-perfect-comments`: the full run audits the comments, files the excuses, moves decisions to ADRs, installs the ratchet, and writes `oms-delete-comment` with this repo's settings.
  - **Policy exists**: a ratchet runs in the check path. Do not offer the full run for a normal effort. Skip comments with one line when the diff has no comments; otherwise say the ratchet gates the comment lines it adds. Offer `/oms-delete-comment` scoped to the diff when the repository has that copy and the change's comments need judgment the ratchet cannot supply. Offer the full run only to refresh the snapshot (its recorded ratchet command no longer runs, or the OMS procedure changed), to leave the copy when the ratchet has none, or when the user asks for a repo-wide sweep.

`/oms-perfect-comments` keeps only comments that carry information the code cannot. It gives every comment in scope one category: tautology, excuse, stale, decision record, or contract. Tautologies and stale notes are deleted; each excuse becomes a filed issue naming the hack, its risk, and the fix; durable decisions move to `docs/adr/`; contracts (legal headers, public API contracts, tool directives, external constraints) stay. It then adds a diff-only ratchet whose allowlist admits reviewed contracts, and writes a repo-local `oms-delete-comment` skill recording this repo's scope, exclusions, ADR path, tracker, and ratchet command. That copy is what later, scoped passes start from. The full run establishes or refreshes the policy; once the ratchet is in place, it is not the per-effort check. It reports deleted comments by category, issues and ADRs, kept contracts, the ratchet result, and where the new skill landed.

Put the offer through the interactive question capability as one form: the applicable skills as choices (docs, the full comment audit, `oms-delete-comment` scoped to the diff, or the combination that applies), skip to `/oms-retro`, and free text. Recommend the applicable set, then wait.

- `oms-perfect-docs` is model-invoked: call it directly, scoped to the docs this effort touched.
- `/oms-perfect-comments` and `/oms-delete-comment` are user-invoked: print the exact command, with the scope, and tell the user they must run it themselves; wait for them to report back.

After a polish skill reports, return to this gate: run the other skill if it was offered but not run — calling `oms-perfect-docs`, printing the `/oms-perfect-comments` or `/oms-delete-comment` command — or go to `/oms-retro`. A completed full comment run leaves the ratchet and the copy in place; do not offer the full run again this effort. Print the checkpoint again and wait.

## Stopping

Stop when the user says stop, when a phase fails twice, or when the context is no longer sharp. On stop, report the phase reached, what exists, and the exact command that resumes.

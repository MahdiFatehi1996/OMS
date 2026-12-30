# Workflow

OMS is built around one path: **interview → spec → tickets → build → review → optional polish → retro**. Seven phases, one of them optional. Each phase is a skill of its own, so you can call any one directly; `/oms` is the optional coordinator that walks them in order.

## Set up first

Run [`/oms-setup`](../skills/oms-setup/SKILL.md) once before your first workflow. It is **user-invoked** (`disable-model-invocation: true`) and writes the per-repo configuration the phases assume: the issue tracker to publish to (GitHub Issues, GitLab Issues, or local markdown), the triage label vocabulary, and where `GLOSSARY.md` and ADRs live. `/oms` reads that configuration at intake; if the repo is not configured, it tells you to run `/oms-setup` and stops.

Not sure which skill fits your situation? [`/oms-help`](../skills/oms-help/SKILL.md) is a **user-invoked** router over the whole catalogue. It is not a phase; it points you at the right one.

## The boundary rule

Every phase ends at its own **boundary**. At that boundary the skill states what is settled, names the best next step, asks continue, adjust, or stop, and waits. It uses the harness's interactive question form when there is one and plain text otherwise. The arrows in the sequence above are your hand-offs, not the agent's.

A phase reporting back is not permission for the next one. `/oms-spec` does not make tickets, `/oms-tickets` does not start a build, and `oms-build` and `oms-review` do not start polish or `/oms-retro`. If you ask a skill to continue anyway, it prints the next command and tells you to run it yourself.

Every phase below names its invocation type, taken from the skill's frontmatter:

- **User-invoked** (`disable-model-invocation: true`): only a human can start it. Under `/oms`, a "yes" does not run it — the coordinator prints the exact command and waits for you to report back.
- **Model-invoked** (no `disable-model-invocation`): the model may call it on its own or at your request. `/oms` calls it directly when that phase comes.

## Interview

**Skill:** [`/oms-documented-interview`](../skills/oms-documented-interview/SKILL.md) — **user-invoked** (`disable-model-invocation: true`).

**Produces:** a shared understanding of the problem and the design, plus updates to `GLOSSARY.md` and ADRs as decisions land. It runs the model-invoked `oms-structured-interview` and `oms-domain` primitives; `/oms` calls those same primitives directly when it drives the interview.

**Who starts it:** you. Working alone, start `/oms-documented-interview`. Under `/oms`, the coordinator runs the interview primitives after its intake check.

**Stops at:** the shared understanding. The skill asks whether to run `/oms-spec`; it does not call it, make tickets, or start a build.

## Spec

**Skill:** [`/oms-spec`](../skills/oms-spec/SKILL.md) — **user-invoked** (`disable-model-invocation: true`).

**Produces:** a spec published to the project tracker, with the problem, solution, user stories, implementation decisions, testing decisions, and out of scope, labelled `ready-for-agent`. It synthesizes the conversation — it does not interview you again.

**Who starts it:** you. `/oms` hands you the exact command and waits; a yes cannot run it for you.

**Stops at:** the published spec. Publishing ends the job: the skill does not create tickets or start `oms-build`, and asks whether to go to `/oms-tickets`, adjust the spec, or stop.

## Tickets

**Skill:** [`/oms-tickets`](../skills/oms-tickets/SKILL.md) — **user-invoked** (`disable-model-invocation: true`).

**Produces:** tracer-bullet tickets, each declaring its blocking edges — native blocking links on a real tracker, or one file per ticket under `.scratch/<feature-slug>/issues/` on a local one. A ticket is a vertical slice that can land green.

**Who starts it:** you. `/oms` prints the command and waits.

**Stops at:** the published tickets. The skill does not start a build; it asks whether to run `/oms-build` on the first ready ticket, adjust the breakdown, or stop.

## Build

**Skill:** [`/oms-build`](../skills/oms-build/SKILL.md) — **user-invoked** (`disable-model-invocation: true`).

**Produces:** code committed on a branch, built test-first under the ub-mode quality gates, with an optional pull request. The ub-mode gates are authoring discipline; the repo's own heavy quality gates (coverage, CRAP, duplication, mutation) stay with its push and merge hooks, not every branch commit. It always asks before the first edit: **solo** or **swarm**, which branch, and whether to open a PR. Solo builds one ticket in the current context; swarm builds every ticket in the graph on one integration branch with an implementer subagent per ready ticket.

`/oms-build` stands alone. It needs none of the earlier skills or their output: give it a request, a pasted spec, a ticket reference, or tickets, and it starts from there.

**Who starts it:** you. `/oms` hands you the command and waits.

**Stops at:** the build report, after the work is built, reviewed, and reported. It names the next ready ticket, the optional polish, or `/oms-retro`, and waits. It does not start them.

## Review

**Skill:** [`oms-review`](../skills/oms-review/SKILL.md) — **model-invoked** (no `disable-model-invocation`).

**Produces:** a two-axis review of the changes since a fixed point you supply — **Standards** (does the code follow this repo's documented standards?) and **Spec** (does it match the originating issue or spec?) — run by parallel sub-agents and reported side by side, then fixed. Pass the fixed point on its own, and it asks for one.

**Who starts it:** the model may run it on its own or at your request. `/oms-build` runs it over the ticket or integration branch before the build reports; `/oms` also calls it as the next phase over the fixed point you name, and re-runs it after substantial fixes.

**Stops at:** the findings. When a build or `/oms` invoked it, that caller owns the next boundary. Called directly, it asks whether to fix, move on, or stop — it does not start polish or `/oms-retro`.

## Polish (optional)

**Skills:** [`oms-perfect-docs`](../skills/oms-perfect-docs/SKILL.md) — **model-invoked**; [`/oms-perfect-comments`](../skills/oms-perfect-comments/SKILL.md) — **user-invoked** (`disable-model-invocation: true`).

**Produces:** a docs site measured against its target state, with checked examples and links and redirects for moved URLs; and an audited comment set with tautologies and stale notes deleted, decisions moved to ADRs, and a ratchet left in place, plus a repo-local `oms-delete-comment` skill recording this repo's settings.

**Who starts it:** you decide. After the review and its fixes, before `/oms-retro`, `/oms` offers polish once and only where it applies — docs when the change touches a docs site, a public export, or a quick start; comments when the repo's check path has no comment ratchet; once that policy exists, the ratchet already gates the comment lines the diff adds, so the coordinator does not rerun the full audit, offering the repo-local `oms-delete-comment` scoped to the diff where the repo has that copy and the change needs judgment the ratchet cannot supply, and the full run only to refresh the snapshot, to leave a copy when none exists, or on request for a repo-wide sweep. It skips the rest with one line saying why. When you choose the docs polish, the coordinator calls `oms-perfect-docs` directly; it cannot run `/oms-perfect-comments` or `/oms-delete-comment` for you, so it prints the command and waits.

**Stops at:** the polish report. Polish is never assumed and never starts on its own; after a polish skill reports, the coordinator returns to the same gate — the other skill if it was offered, or `/oms-retro`.

## Retro

**Skill:** [`/oms-retro`](../skills/oms-retro/SKILL.md) — **user-invoked** (`disable-model-invocation: true`).

**Produces:** candidates for improving the agent's environment, not the code — navigation pointers, automated checks, coding standards, steering files, and tool economy — after reading the session's primary sources.

**Who starts it:** you. `/oms` prints the command and waits. Run it in the session it looks back on, before clearing.

**Stops at:** the candidates. Retro is the end of the workflow and starts nothing; it asks whether to apply an accepted change, choose another candidate, or stop.

## The coordinator

[`/oms`](../skills/oms/SKILL.md) is **user-invoked** (`disable-model-invocation: true`) and optional. It owns no procedure of its own: it does the intake check, runs the phase skills in order, and holds each boundary for you.

- At the end of each phase it prints a checkpoint of at most three lines — what is settled, what the next phase will do, and what would change if you chose differently — then asks continue, adjust, or stop through the harness's interactive form, or plain text when there is none.
- When the next phase is user-invoked, a yes does not run it: it prints the exact command and waits for you to report back. It never simulates a phase or writes its artifact.
- At the review boundary, the optional polish gate replaces the usual question.
- It stops when you say stop, when a phase fails twice, or when the context is no longer sharp, and reports the phase reached, what exists, and the exact command that resumes.

Use it to keep the whole path sequenced from one place; skip it when you want one skill. Every phase remains directly invocable, and `/oms-build` works outside the workflow entirely.

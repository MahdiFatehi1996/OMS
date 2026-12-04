---
name: workflow
description: "Walk a change through the workflow: structured interview, spec, tickets, build, review, retro. Optional; invoke explicitly when you want the phases sequenced under one coordinator."
disable-model-invocation: true
---

# Workflow

An optional coordinator over the workflow. It adds no new phase: it does the intake check, runs the existing skills in order, and holds the phase boundaries so the human stays in control.

Use it when you want the workflow driven from one place. Ignore it for a single skill: every phase stays directly invocable.

## Before you start

Read `AGENTS.md` and `docs/agents/*.md` if they exist. If the repo has not been configured, tell the user to run `/setup` and stop.

State the goal in one sentence. If the effort plainly exceeds one session's context (a greenfield project, or a feature too large to hold), stop and hand off to `/wayfinder`: do not start the workflow.

## The phases

| Phase | Skill | What it produces |
| --- | --- | --- |
| 0. Intake | this skill | one-sentence goal, tracker and doc layout read |
| 1. Interview | `structured-interview` + `domain` | shared understanding, GLOSSARY/ADR updates |
| 2. Spec | `/spec` | spec on the tracker |
| 3. Tickets | `/tickets` | tracer-bullet tickets with blocking edges |
| 4. Build | `/build` | code on a branch, solo or as a swarm |
| 5. Review | `review` | Standards + Spec findings, fixed |
| 6. Retro | `/retro` | environment improvements |

## The rule

Run one phase at a time. At the end of each phase, print a checkpoint of at most three lines:

- what is settled,
- what the next phase will do,
- what would change if the user chose differently.

Then ask: continue, adjust, or stop. Put that question through the harness's interactive question capability when available (an `ask` tool, a form, a multiple-choice prompt): one form, the three choices, free text for an adjustment. Fall back to plain text only when the harness offers none. Wait for an answer. Never advance on your own. A phase reporting back is not permission for the next one: `/spec` done does not authorize `/tickets`, `/tickets` done does not authorize `/build`, and `review` done does not authorize `/retro`.

## Calling phases

- **Call directly** (model-invoked): `structured-interview`, `domain`, `review`. For `review`, pass the fixed point the user names, fix what it finds, and re-run it if the fixes were substantial.
- **Hand the command to the human and wait** (user-invoked): `/spec`, `/tickets`, `/build`, `/retro`. Print the exact command and what to pass it, then wait for the user to run it and report back. Do not simulate the phase or write its artifact yourself.

Coordination the phase skills do not own:

- If the user already has a spec, offer to skip to tickets; do not skip on your own.
- One spec per effort; if the conversation produced several, split them.
- Pass `/build` the ticket or the spec and let it choose solo or swarm; do not answer its mode question.
- Run `/retro` in the session being reviewed, before any clear. It is the last phase: stop after it reports.

## Stopping

Stop when the user says stop, when a phase fails twice, or when the context is no longer sharp. On stop, report the phase reached, what exists, and the exact command that resumes.

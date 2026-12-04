---
name: workflow
description: "Walk a change through the workflow: structured interview, spec, tickets, build, review, retro. Optional; invoke explicitly when you want the phases sequenced under one coordinator."
disable-model-invocation: true
---

# Workflow

An optional coordinator over the workflow. It adds no process of its own: it runs the existing skills in order, holds the phase boundaries, and stops before each transition so the human stays in control.

Use it when you want the whole workflow driven from one place. Ignore it when you want a single skill: every phase stays directly invocable.

## Before you start

Read `AGENTS.md` and `docs/agents/*.md` if they exist. If the repo has not been configured, tell the user to run `/setup` and stop.

State the goal in one sentence. If the effort plainly exceeds one session's context (a greenfield project, or a feature too large to hold), stop and hand off to `/wayfinder`: do not start the workflow.

## The phases

| Phase | Skill | What it produces |
| --- | --- | --- |
| 0. Intake | this skill | a one-sentence goal, constraints, tracker and doc layout read |
| 1. Interview | `structured-interview` + `domain` | shared understanding, GLOSSARY/ADR updates |
| 2. Spec | `/spec` | a spec published to the tracker |
| 3. Tickets | `/tickets` | tracer-bullet tickets with blocking edges |
| 4. Build | `/build` | code on a branch, solo or as a swarm |
| 5. Review | `review` | Standards + Spec findings, fixed |
| 6. Retro | `/retro` | environment improvements, not code changes |

## The rule

Run one phase at a time. At the end of each phase, print a checkpoint of at most three lines:

- what is settled,
- what the next phase will do,
- what would change if the user chose differently.

Then ask: continue, adjust, or stop. Wait for an answer. Never advance on your own. A phase reporting back is not permission for the next one: `/spec` done does not authorize `/tickets`, `/tickets` done does not authorize `/build`, and `review` done does not authorize `/retro`.

## Calling phases

Some phase skills are user-invoked, so only the human can start them. Others are model-invoked, so this skill calls them directly.

- **Call directly** (model-invoked): `structured-interview`, `domain`, `review`.
- **Hand the command to the human and wait** (user-invoked): `/spec`, `/tickets`, `/build`, `/retro`.

For a handed-off phase, print the exact command and what to pass it, then wait for the user to run it and report back. Do not simulate the phase or write its artifact yourself.

## Phase notes

**1. Interview.** Call the Skill tool twice, for `structured-interview` and `domain`. Let the interview run to a shared understanding; do not summarize it early.

A shared understanding is the boundary: print the checkpoint and wait. Do not hand over `/spec`, `/tickets`, or `/build` before the user says to move on; reaching the end of the interview is not permission to continue. If the user already has a spec, offer to skip to tickets and say so; do not skip on your own.

**2. Spec.** Hand over `/spec`. One spec per effort; if the conversation produced several, split them.

**3. Tickets.** Hand over `/tickets`. Require blocking edges. If the spec is a single small change, the tickets may collapse to one; that is allowed.

**4. Build.** Hand over `/build`. It asks solo or swarm when both are viable:

- **Solo** when the work is one ticket or one session, or when the user wants to drive each ticket.
- **Swarm** when the spec has a task graph and the user wants parallel implementers on one integration branch.

Pass the ticket or the spec and let `/build` choose; do not answer the mode question for the user. Between solo tickets, tell the user to clear the context and start the next ticket from its file.

**5. Review.** Call the Skill tool with `review` against the fixed point the user names: the ticket branch, the integration branch, or the merge-base. Fix the findings, then re-run review if the fixes were substantial. Print the checkpoint and wait: a finished review does not authorize `/retro`.

**6. Retro.** Hand over `/retro` in the same session, before any clear. It looks at the environment, not the code. Retro is the last phase: after it reports, print the checkpoint and stop — start no new effort without the user.

## Stopping

Stop when the user says stop, when a phase fails twice, or when the context is no longer sharp. On stop, report the phase reached, what exists, and the exact command that resumes.

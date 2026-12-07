---
name: oms-help
description: Ask which OMS skill or workflow fits your situation. A router over the skills in this repo.
disable-model-invocation: true
---

# OMS Help

You don't remember every skill, so ask.

For the whole workflow run in order under one coordinator, use **`/oms`** instead (optional).

Before stating what a skill does or recommending a step be skipped, read that skill's SKILL.md: the summaries here are for orientation only.

A **workflow** is a path through the skills. Most paths run along the **main workflow**, and two **on-ramps** merge onto it. Everything else is standalone, or a vocabulary layer that runs underneath.

## The main workflow: idea → ship

The route most work travels. You have an idea and want it built. Each step stops at its boundary and hands back to you: the interview does not route itself onward, `oms-spec` does not make tickets, `oms-tickets` does not start a build, `oms-build` and `oms-review` do not start the polish or `/oms-retro`, and `/oms-retro` starts nothing. Each of those boundaries is asked as a question, in the harness's interactive form when it has one. The arrows below are your hand-offs, not the agent's.

1. **`/oms-documented-interview`** sharpens the idea by interview. Start here whenever you are **working in a working directory**: it's stateful, retaining what it learns in `GLOSSARY.md` and ADRs. (No working directory? Use `/oms-ad-hoc-interview` instead, covered under Standalone. Both run the same `/oms-structured-interview` primitive; `oms-documented-interview` is the one that leaves a paper trail, which makes it the better of the two whenever a repo is there to leave it in.)
2. **Branch: can you settle every question in conversation?** If a question needs a runnable answer (state, business logic, a UI you have to see), detour through a prototype, bridged by **`/oms-handoff`** in both directions (a prototype lives in its own directory, which is exactly what `/oms-handoff` is for; see Phase boundaries):
   - **`/oms-handoff`** out, then open a fresh session against that file,
   - **`/oms-prototype`** to answer the question with throwaway code,
   - **`/oms-handoff`** back what you learned, and reference it from the original idea thread.
3. **Branch: is this a multi-session build?**
   - **Yes** → **`/oms-spec`** (turn the thread into a spec), then **`/oms-tickets`** to split it into tracer-bullet tickets, each declaring its **blocking edges**. Then **`/oms-build`** the tickets; it always asks solo or swarm — swarm builds the whole spec at once, solo builds one ticket — then asks before the first edit whether to build on the current branch or a new one and whether to deliver a PR:
     - **Solo**, one ticket at a time, **`/clear`ing context between each one**. On a local tracker that's one file per ticket under `.scratch/<feature>/issues/`, worked blockers-first by hand; on a real tracker the edges become native blocking links, so any ticket whose blockers are done can be grabbed. Each ticket is self-contained, so the last one's context is disposable.
     - **Swarm**, for the whole spec in one run. It reads the tickets as a **task graph**, runs implementer subagents across the ready **frontier** in parallel, and lands everything on one **integration branch**. Reach for it when you'd rather orchestrate the build than drive each ticket yourself.
   - **No** → **`/oms-build`** right here, in the same context window; solo is the only viable mode.

   Either way, the code gets built by driving **`/oms-tdd`** (one red-green slice at a time) and closes out with **`/oms-review`**, a two-axis review (Standards + Spec) of the diff. Solo runs `/oms-review` on the ticket branch; swarm's implementers each drive `/oms-tdd`, and it runs one `/oms-review` over the integration branch. Reach for **`/oms-tdd`** on its own when you just want to build a concrete behaviour test-first without a full spec, and **`/oms-review`** on its own whenever you want to review a branch or PR against a fixed point.

   When the work goes up as a pull request, **`/oms-pr`** shapes the body: the smallest visual that shows the change, before/after evidence that it works, and a one-way or two-way door call. It's model-invoked, so the agent reaches for it whenever it writes a PR.

   Once the `/oms-review` findings are fixed, an optional polish closes out the change: **`/oms-perfect-docs`** takes a docs site to its target state (quick starts, Learn, Guides, Reference, checked examples and links, redirects), and **`/oms-perfect-comments`** audits every comment, deleting noise, recording durable decisions in ADRs, and leaving a ratchet. Run either where it applies, and skip both otherwise; neither starts on its own.

4. **`/oms-retro`** closes the loop. After a build, and especially one that went sideways, it looks back over the session and suggests changes to the agent's **environment**, not the code: navigation pointers, automated checks, the coding standards `/oms-review` enforces, steering files, tooling. Mechanical mistakes become deterministic checks; judgement calls become coding standards. The next build then starts from a better environment.

### Context hygiene

Keep the interview, spec, and tickets in **one unbroken context window** (don't compact or clear until after `/oms-tickets`), so they build on the same thinking. Each `/oms-build` then starts fresh, from the ticket or whatever work you hand it. Run `/oms-retro` in the session it's looking back on, before you clear; after clearing, point it at that session's log instead.

The limit on this is the **[smart zone](https://www.aihero.dev/ai-coding-dictionary/smart-zone)**: the window (~150k tokens on state-of-the-art models) within which the model still reasons sharply. If a session approaches it before `/oms-tickets`, don't push on degraded; `/compact` at the nearest phase boundary and carry on (see Phase boundaries).

## On-ramps

A starting situation that generates work, then merges onto the main workflow.

- **Bugs and requests piling up** → **`/oms-triage`**. It moves issues through triage roles and produces agent-ready issues, which **`/oms-build`** later picks up.

  Triage is only for issues **you didn't create**: bug reports, incoming feature requests, anything that arrives raw. Tickets that `/oms-tickets` produced are already agent-ready, so **don't triage them**.

- **Something's broken** → **`/oms-diagnose`**. For the hard ones: the bug that resists a first glance, the intermittent flake, the regression that crept in between two known-good states. It refuses to theorise until it has a **tight feedback loop** (one command that already goes red on *this* bug), then fixes with a regression test. Once the fix is in, run **`/oms-retro`** in the same session to ask what would have prevented the bug; where the real finding is that there's no good seam to lock it down, that's a job for **`/oms-improve-codebase-architecture`**.

- **A huge, foggy effort: a greenfield project or a huge feature build, too big for one session** → **`/oms-wayfinder`**, the most cognitively demanding workflow here. When the way from here to the destination isn't visible yet, it charts a **shared map** of **decision tickets** on the issue tracker and resolves them one at a time, producing **decisions, not deliverables**, until the fog is pushed back and the way is clear. Where **`/oms-documented-interview`** sharpens an idea you can hold in one session, wayfinder is for the idea you can't, and it's slower and denser, so save it for exactly that, never a well-scoped feature.

  When the map clears, **it hands off, it doesn't build**: merge onto the main workflow at **`/oms-spec`**, which collapses the map's linked decisions into a buildable plan, then `/oms-tickets` and `/oms-build` as usual. Looping the map straight into `/oms-build` skips that collapse and throws the linked detail away, so go straight to `/oms-build` only when the effort turned out genuinely small.

## Codebase health

Not feature work, just upkeep.

- **`/oms-improve-codebase-architecture`** runs whenever you have a spare moment to keep the codebase good for agents to operate in. It surfaces **deepening opportunities**; picking one _generates an idea_ you can take into the main workflow at `/oms-documented-interview`. It's the survey that finds the candidates; **`/oms-codebase-design`** (below) is the bench you design the chosen one on.
- **`/oms-perfect-docs`** takes a library's docs site to its target state: quick starts first, then Learn, Guides and Reference, every export covered, every example checked against the source, and every moved URL redirected. Reach for it when the docs have drifted from the code, or as the optional polish after `/oms-review`.
- **`/oms-perfect-comments`** audits the comments themselves: delete tautologies and stale notes, turn excuses into issues, move durable decisions into ADRs, and keep the **contract** comments code cannot replace. It finishes with a ratchet so new comments must earn their place, and leaves a repo-local `/oms-delete-comment` skill so later scoped passes start from the repository's settings instead of rerunning the whole audit. Reach for it when comments have become narration, or when a codebase has never gated its comments.

## Vocabulary underneath

Two model-invoked references that run *beneath* the other skills, each the single source of truth for its vocabulary. Reach for them directly when the **words**, not the process, are the problem; or let the skills above pull them in.

- **`/oms-domain`**: sharpen the project's *domain* language: challenge a fuzzy term, resolve an overloaded word ("account" doing three jobs), record a hard-to-reverse decision as an ADR. It's the active discipline `/oms-documented-interview` drives to keep `GLOSSARY.md` a clean glossary.
- **`/oms-codebase-design`** is the deep-module vocabulary (module, interface, depth, seam, adapter, leverage, locality) for designing a module's *shape*: a lot of behaviour behind a small interface at a clean seam. `/oms-tdd` and `/oms-improve-codebase-architecture` both speak it.

## Phase boundaries

A **phase** is a chunk of work inside a session: the structured interview, the implementation, the QA. At the **boundary** between two of them you have five options, and picking between them is the fuzziest decision in this whole map:

- **Continue**: stay put. Costs nothing, loses nothing.
- **`/clear`**: empty the window, when nothing here matters to what's next.
- **`/oms-handoff`** writes a portable markdown file. Narrow: only for a **new harness**, a **new directory**, a **colleague**, or forking a side task **mid-phase**. What it buys is portability.
- **Subagent**: send a tightly-scoped task to its own window and get a report back.
- **`/compact`** compresses this context and seeds a fresh session with it. The **default**, at the bottom of the tree rather than the first reach.

Read [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) for the ordered tree: the five questions, the reasoning behind each branch, and why the primary-source cost makes **Continue** the one to rule out first. Make the decision **at** a boundary; mid-phase, continue or split the rest into subagents.

## Standalone

Off the main workflow entirely.

- **`/oms-build`** is the workflow's build phase but does not need the interview, spec, or tickets skills, or anything those skills produce. Call it with a request, a pasted spec, tickets, or a ticket reference; with no ticket graph it builds solo. Skip `/oms-documented-interview`, `/oms-spec`, and `/oms-tickets` when you already know what to build.
- **`/oms-ad-hoc-interview`**: the same relentless interview as `/oms-documented-interview`, but **stateless**: it saves nothing locally and builds no `GLOSSARY.md`. Reach for it when you are **not working in a working directory** (sharpening a plan, a design, a piece of writing, anything with no repo under it). If you are in a working directory, use `/oms-documented-interview` instead: it runs the same interview and leaves a paper trail, so it is strictly the better one.
- **`/oms-structured-interview`** is the interview primitive itself: rounds, the frontier, facts are the agent's job and decisions are yours. `/oms-ad-hoc-interview` and `/oms-documented-interview` are the two named ways in, and `/oms-triage`, `/oms-wayfinder` and `/oms-improve-codebase-architecture` all run it internally. Reach for it directly only when you want the interview with no wrapper around it.
- **`/oms-prototype`** is a small, throwaway program that answers one design question: does this state model feel right, or what should this UI look like. Throwaway is a constraint on how the code is written, not a promise to destroy it: the answer folds into the real code, and the prototype itself is kept as a **primary source** on a `prototype/<name>` branch out of main, pointed at from the implementation issue. It's the detour in step 2 of the main workflow, but reach for it any time a design question is hard to settle on paper.
- **`/oms-research`**: delegate reading legwork to a **background agent**: it investigates a question against **primary sources**, then leaves a cited Markdown file in the repo. Keep working while it reads. The file it produces is something to take *into* the main workflow at `/oms-documented-interview`, since research feeds the thinking rather than replacing it.
- **`/oms-questionnaire`** comes in when the thing blocking you isn't in your head or the codebase but in **someone else's**, and it writes them a questionnaire to fill in. It's the inverse of `/oms-ad-hoc-interview`: instead of interviewing you about the subject, it interviews you about the **send** (who it's going to, what you need back) and aims the questions at the gap. What comes back is material for `/oms-documented-interview` or `/oms-spec`.
- **`/oms-wizard`** is for the steps only a **human** can take: provisioning infrastructure, setting up credentials or CI secrets, clicking through an unfamiliar third-party dashboard, running a one-off migration or cutover. It generates an interactive bash script that opens each URL, captures each value, and writes it into `.env` and GitHub secrets, so the procedure stops being something you re-explain to an agent every time. Model-invoked, so the agent reaches for it the moment it hits a wall only you can pass. If the agent could just do it itself, it should; this is for where a human is genuinely in the loop.
- **`/oms-rephrase`** is the corrective for a message that didn't land. Use it mid-conversation, inside any other skill, and the agent re-pitches what it just said with the context you were missing, in plain English, using the `GLOSSARY.md` vocabulary. It works after the fact; `/oms-documented-interview` is the upfront cure, because a shared language agreed early is what stops the jargon arriving at all.
- **`/oms-teach`**: learn a concept over multiple sessions, using the current directory as a stateful workspace.
- **`/oms-writing`** is the reference for writing documents agents consume: skills, AGENTS.md, pointed-at docs.

## Precondition

**`/oms-setup`**: run before your first engineering workflow to configure the issue tracker, triage labels, and doc layout the other skills assume. Custom issue trackers also work.

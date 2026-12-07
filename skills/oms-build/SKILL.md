---
name: oms-build
description: "Build work from a request, ticket, or spec, under the ub-mode quality gates; works without the interview, spec, and tickets skills or their output. Always asks solo or swarm, which branch to build on, and whether to open a PR."
disable-model-invocation: true
---

Build the work described by the user, however it arrives: a pasted spec, tickets, a ticket reference, or a request made directly in this session. The skill stands alone and works outside `/oms`: it does not need the `oms-structured-interview`, `oms-spec`, or `oms-tickets` skills, nor any output from them; a work description is enough. It asks for whatever it needs before the first edit.

## Choose the mode

Two modes share one set of quality gates:

- **Solo** — a specific ticket, an effort that has only one ticket, or one small change, built here in the current context.
- **Swarm** — the whole spec: every ticket in its task graph, built on one integration branch with an implementer subagent per ready ticket.

Always ask which mode before the first edit and let the user choose the path; do not infer it from the input. Recommend the mode that fits what they passed:

| Input | Recommend |
| --- | --- |
| A spec, or every ticket in a set with blocking edges | Swarm |
| A specific ticket reference, the only ticket in the effort, or one small change | Solo |

The only time you skip the question is when the user named `solo` or `swarm` in the invocation: that is an explicit choice, not an inference.

Swarm is only for implementing the whole spec, all its tickets at once. Never offer it for a single ticket; solo is the mode when the work is one ticket, whether the user named it or it is the only one there is.

Before offering swarm, check its prerequisites: the repo is configured (`/oms-setup`), the tickets and their blocking edges are readable, and the harness can run subagents in the background. If one is missing, name it and offer solo instead.

When you ask, give the tradeoff in one line and name your recommendation: solo builds one ticket with you in control; swarm builds the whole graph in parallel on one integration branch. Wait for the answer. Every question here — the mode, the branch and delivery, an ambiguous reference — goes through the harness's interactive question capability when available; plain text otherwise.

If the user passes a ticket reference, fetch it from the issue tracker and state its title before starting. If the reference is ambiguous, ask.

For solo, follow **Solo build** below. For swarm, read `SWARM.md` in this skill's folder and follow it.

## Choose the branch and delivery

Ask before the first edit, in both modes, in one form:

1. Build on the current branch, or on a new branch cut from HEAD? Show the current branch (`git branch --show-current`) and the name you would give a new one.
2. Deliver as a pull request, or just commit to the branch?

Wait for the answers. Put the questions through the interactive question capability when available; plain text otherwise. If the repo only closes work through PRs, say so when asking.

- **Solo** — commit to the chosen branch. With a PR, the branch must differ from the base: when the current branch is the base, a new branch is required. Write the body with the Skill tool `oms-pr`, then open the PR from that branch with the tracker's PR operation.
- **Swarm** — the chosen branch is the integration branch: cut it from HEAD when new, use it as it stands when current. With a PR, open a draft after the first merge (a branch with no commits ahead of the base cannot open one), using a body from `oms-pr`, marked as closing the spec and its tickets; mark it ready after review. If the current branch is a shared or protected one, name that risk once, then follow the user's choice.

## Quality gates (ub-mode)

These gates govern how you write the code in either mode; the mode procedures are the mechanics. They are the reduced principles of Uncle Bob's `ub-mode` (MIT), inlined here so a build never runs without them. The `crapper`, `dryer`, and `mutator` tools are optional and recommended; use them when the project has them installed.

### First make it work

**Laziness protocol**

- One decision lives in one place.
- Ship the smallest edit that solves the problem.

**Foundational thinking**

- Get the data shape right before you write the logic.
- Do first whatever helps every later phase.
- If a concurrent writer would matter, do not share state.

**TDD**

- Write the failing test before you change the code.
- See it fail for the reason you expect.
- Make the smallest change that makes it pass.
- If an honest test is impractical, do not write a bad one.

**Redesign from first principles**

- Do not bolt a new requirement onto the old design.
- Ask what you would have built if it had been there from the start, think that through, and deliver it in pieces.

**Attack the premise**

- When two fixes that share one premise fail the same gate, write that premise in one sentence and count which actors hold the imbalance.
- Remove the assignment.
- Do not start another fix until you have done that.

**Subtract before you add**

- Take complexity out before you add anything.

**Outcome-oriented execution**

- Aim at the end state you can check.
- A break in the middle is allowed when you planned it and can undo it.

**Build the lever**

- If the work is not obvious at a glance, build the tool that does it.
- Do one unit by hand, then make the tool match that unit.

**Architecture**

- **Model the domain.** Put the domain in a structure that makes the illegal states impossible. Maintain a glossary of domain terms. If the code is already clear and local, leave it.
- **Boundary discipline.** Check the data where it enters. Inside, trust it. Keep the business logic in a pure function.
- **Type-system discipline.** Make the illegal value impossible to write. Parse outside data once, where it comes in. Do not silence the compiler.
- **Make operations idempotent.** Running it twice, or running it after a crash halfway through, ends in the same state.
- **Separate before serializing shared state.** If they do not need the same mutable thing, give each its own. If they do, allow one writer, and enforce that in the structure.

### Then make it right

- **Fix root causes.** Reproduce it. Fix the cause. A guard that only hides the crash is not a fix.
- **Sequence work into verifiable units.** Finish one small unit and check it. Then start the next.
- **Test behavior, not implementation.** The test calls the code the way its user does and checks the result that user would see. If the test would still pass when every function returned nothing, throw it out.
- **Crapper** (optional tool). Reduce each function under CRAP 10 by splitting it, by testing it, or both. Consider whether case statements are worth reducing.
- **Dryer** (optional tool). Eliminate duplication that ranks 0.8 or above.
- **Mutator** (optional tool). Cover the uncovered. Kill the survivors. Delete dead code.
- **Refactoring.** Pin what the code does. Change the structure. Prove the behavior did not change.

### Practice

- **Keep a log.** Keep a log of every action you take and the reason you took it. Report that log on completion.
- **Guard the context window.** Keep the main thread small. Send the bulk elsewhere, and keep the summary.
- **Worktree cleanup.** Find what is safe to remove, confirm nothing still in use needs it, then reclaim the disk. Uncommitted work waits for a decision.
- **Commit and push.** Commit often, in small ordered commits. Each commit says why, what changed, and how you proved it. Push the branch you worked on at the end.
- **Branch lifetime.** A branch outlives the merge. The PR host deletes a merged PR's remote head branch only when the repo enables it; nothing deletes local branches, worktrees, or branches that never had a PR. The closing gate names what remains and offers to remove it.

## Track the work

When the harness has a todo list capability (a `todo` tool, `TodoWrite`, or a task panel), create the list before the first edit:

- **Swarm** — one item per ticket, then one for the code review and its fixes.
- **Solo** — one item per verifiable unit of the ticket, then one for the code review and its fixes.

Mark an item done as soon as its check is green: the ticket when its work lands on the integration branch, the unit when its test passes, the review item only after every fix it raised. Update as each one lands, not in one sweep at the end. Where the harness has no such capability, keep the same list in the build log from **Practice** and update it there.

## Solo build

Work one ticket at a time. If the input is a spec or a ticket set, state the ticket you are taking before starting, then tell the user to clear the context before the next one.

1. Call the Skill tool with "oms-tdd" where possible, at pre-agreed seams.
2. Run typechecking regularly, single test files regularly, and the full test suite once at the end.
3. Commit your work to the branch chosen in **Choose the branch and delivery**.
4. Call the Skill tool with "oms-review" to review the work. Commit any fixes on top, then mark the review item done.
5. If the user chose a PR, call the Skill tool with "oms-pr" to write the body, then open the PR from the chosen branch with the tracker's PR operation. Otherwise stop at the committed branch.

## Stop after the build

When the ticket (solo) or the integration branch (swarm) is built, reviewed, and reported, stop and ask once, naming the best next step:

> Build complete: <what landed> on `<branch>`. Best next step: `oms-perfect-docs` where the change touches a docs site or public exports; you run `/oms-perfect-comments` yourself where it added or changed comments; then you run `/oms-retro` yourself in this session if the effort is done; otherwise you run `/oms-build` yourself on the next ready ticket from a clean context. Run the polish, `/oms-retro`, start the next ticket, or stop?

Name the branch and where it ends up. When the user chose no PR, or the tracker doc reports head-branch deletion off, add one line to that question: the branch stays after the merge, and they can ask for `<branch>` to be deleted locally and on the remote once it is merged. Delete only after they confirm the merge. A squash or rebase merge leaves the branch tip outside the base's ancestry, so `git branch -d` refuses even though the work landed: check the PR's merged state, then use `-D`.

Put it through the interactive question capability when available, and wait. Call `oms-perfect-docs` yourself if the user picks it; you cannot invoke the user-invoked skills: print the exact command for `/oms-perfect-comments`, `/oms-retro`, or `/oms-build` and tell the user to run it themselves.

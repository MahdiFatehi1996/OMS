---
name: swarm
description: "Build the result of /spec and /tickets in code: one integration branch, an implementer subagent per ticket, ub-mode quality gates in every brief."
disable-model-invocation: true
---

You have been provided a spec. This spec should have tickets associated with it, describing how to build the spec.

The issue tracker should have been provided to you. If not, tell the user to run `/setup`.

The goal is the entire spec implemented on a single **integration branch**, with every ticket resolved the way the issue tracker closes work.

The tickets are not a list of steps. They are a **task graph** with blocking relationships between them. This means there is always a **frontier** of tickets which are ready to be grabbed.

Start every subagent with a fresh context window.

Communication to and from subagents should be sparse. Communicate primarily through **context pointers**: to the spec, tickets, research notes, and previous commits. Don't duplicate information already available via pointers.

**Implementer subagents** should be run in the background where possible for maximum concurrency.

Every implementer works under the quality gates below. Include them in each implementer's brief; the subagent does not inherit this skill's body otherwise.

## Quality gates (ub-mode)

These gates govern how every ticket is written. They are the reduced principles of Uncle Bob's `ub-mode` (MIT), inlined here so no speaker of this skill runs without them. The `crapper`, `dryer`, and `mutator` tools are optional and recommended; use them when the project has them installed.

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
- **Commit and push.** Commit often, in small ordered commits. Each commit says why, what changed, and how you proved it. Push to the main line at the end.

## Steps

1. Read the spec and tickets to understand the task graph.

2. (optional) Use an **exploration subagent** to conduct any exploration required by the tickets - relevant codebase files or external documentation. Ensure the exploration subagent can save files - it should save its markdown notes in a directory outside the repo, accessible by all future subagents. This lets **implementer subagents** focus on implementation rather than exploration.

3. Create the integration branch. If the issue tracker closes work through PRs, or the user asks for one, open a draft PR after the first merge in step 5 (a branch with no commits ahead of main can't open one), marked as closing the spec and tickets.

4. Use a fresh **implementer subagent** for each ticket, each in its own worktree on its own branch. Each implementer subagent:
   - confirms its worktree is based on the integration branch before starting, and resets onto it if not;
   - receives the Quality gates section above verbatim in its brief;
   - calls the Skill tool with `tdd` to build the ticket;
   - merges the integration branch tip into its own branch before reporting done

5. Once an **implementer subagent** completes, merge its work to the integration branch with a **merger subagent**.

6. If this changes the **frontier** of available tickets, kick off more **implementer subagents** to work on the new tickets. This allows for maximum concurrency.

7. Once all tickets are complete, call the Skill tool with `review` on the integration branch. Fix all issues raised by the code review in a single fresh **implementer subagent**.

8. If a draft PR exists, comment the code review's reports on it and mark it ready for review. Otherwise, resolve each ticket the way the issue tracker closes work, and report the integration branch.

9. Clean up all **implementer subagent** worktrees.

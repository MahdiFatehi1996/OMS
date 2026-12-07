# Swarm build

The parallel mode of `oms-build`. Read this after the mode question chose swarm.

The input is a spec with tickets on the configured issue tracker. If the tracker is not configured, tell the user to run `/oms-setup` and stop.

The goal is the entire spec implemented on a single **integration branch**, with every ticket resolved the way the issue tracker closes work.

The tickets are not a list of steps. They are a **task graph** with blocking relationships between them. This means there is always a **frontier** of tickets which are ready to be grabbed.

Start every subagent with a fresh context window.

Communication to and from subagents should be sparse. Communicate primarily through **context pointers**: to the spec, tickets, research notes, and previous commits. Don't duplicate information already available via pointers.

**Implementer subagents** should be run in the background where possible for maximum concurrency.

## Quality gates

Every implementer works under the gates in `SKILL.md`. Read that section and paste it verbatim into each implementer's brief; a subagent does not inherit this skill's body otherwise.

## Steps

1. Read the spec and tickets to understand the task graph. Create the todo list from **Track the work** in `SKILL.md`: one item per ticket, then one for the review and its fixes.

2. (optional) Use an **exploration subagent** to conduct any exploration required by the tickets - relevant codebase files or external documentation. Ensure the exploration subagent can save files - it should save its markdown notes in a directory outside the repo, accessible by all future subagents. This lets **implementer subagents** focus on implementation rather than exploration.

3. Create the integration branch chosen in `SKILL.md` **Choose the branch and delivery**: a new branch cut from HEAD, or the current branch when the user chose it. If the user chose a PR, open a draft PR after the first merge in step 5 (a branch with no commits ahead of the base can't open one), using a body from the Skill tool `oms-pr`, marked as closing the spec and tickets.

4. Use a fresh **implementer subagent** for each ticket, each in its own worktree on its own branch. Each implementer subagent:
   - confirms its worktree is based on the integration branch before starting, and resets onto it if not;
   - receives the **Quality gates** section from `SKILL.md` verbatim in its brief;
   - calls the Skill tool with `oms-tdd` to build the ticket;
   - merges the integration branch tip into its own branch before reporting done

5. Once an **implementer subagent** completes, merge its work to the integration branch with a **merger subagent**, then mark that ticket's todo item done.

6. If this changes the **frontier** of available tickets, kick off more **implementer subagents** to work on the new tickets. This allows for maximum concurrency.

7. Once all tickets are complete, call the Skill tool with `oms-review` on the integration branch. Fix all issues raised by the code review in a single fresh **implementer subagent**, then mark the review item done.

8. If the user chose a PR, comment the code review's reports on it and mark it ready for review. Otherwise, resolve each ticket the way the issue tracker closes work, and report the integration branch.

9. Clean up all **implementer subagent** worktrees and their local branches; each was merged into the integration branch. Leave the integration branch and any pushed implementer branch alone: the remote copy belongs to the PR host or the user. Then stop at the closing gate in `SKILL.md`: do not start `/oms-retro` or a new effort on your own.

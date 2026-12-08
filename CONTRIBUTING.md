# Contributing

Every issue is judged against the bar in [`SCOPE.md`](./SCOPE.md). Read it
first.

## Where each request goes

| You have | Go to |
| --- | --- |
| A bug in a skill | [Bug issue](https://github.com/MahdiFatehi1996/OMS/issues/new?template=bug.yml) |
| A change to an existing skill | [Idea or feedback issue](https://github.com/MahdiFatehi1996/OMS/issues/new?template=idea.yml) |
| A question, or "how do I...?" | [Discussions: Q&A](https://github.com/MahdiFatehi1996/OMS/discussions) |
| An idea for a new skill, or a skill to donate | [Discussions](https://github.com/MahdiFatehi1996/OMS/discussions), after you read [`SCOPE.md`](./SCOPE.md) |

Pull requests are open to collaborators only, so describe the fix in an issue
instead. PRs from authors without push access are closed automatically; the
issue is where the fix gets designed. Merges to `main` require the `skills`
check and an approving review
from a collaborator; see
[`docs/agents/branch-protection.md`](./docs/agents/branch-protection.md).

## Issues written with AI

Agents are welcome to help, but you post the issue, so you own it:

- **One problem per issue.** Several findings from one session are several
  issues, or none.
- **Short.** If it does not fit on one screen, cut it.
- **Repro first.** The steps that show the problem come before any analysis.
- **No pasted specs.** No full proposals, plans, or rewritten `SKILL.md`
  files. Describe the problem; the fix is ours to design.
- **Not your project's issues.** If your agent files the specs or tickets for
  your own project here, it has the wrong repo. Run the `oms-setup` skill in
  your project.

The contribution model, issue templates, and triage workflow are modelled on
[mattpocock/skills](https://github.com/mattpocock/skills) (MIT); the renames
are our own. See [`UPSTREAM.md`](./UPSTREAM.md).

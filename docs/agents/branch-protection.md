# Branch protection for `main`: maintainer provisioning

Direct push to `main` is blocked for everyone, including the maintainer:
every change lands through a pull request whose required status check is
green. This page is the record of the flip and the checklist for redoing it.
It lives under `docs/agents/` and stays repository-only (the docs site does
not publish agent-facing pages).

## Applied 2026-12-06

The rule was applied through the branch-protection API on `main`, with the
check name observed on main's own runs — the **job** name, `build` (GitHub
exposes a workflow's check name as the workflow name, `Site check`, or as
`<workflow> / <job>`; on this repo it reports the job name).

| Setting | Value |
| --- | --- |
| Required checks | `build` (the `Site check` job) |
| Required approvals | none |
| Include administrators | on |
| Force pushes / deletions | off |
| Linear history | not required |

Notes:

- **Include administrators: on.** The maintainer ordered direct push
  restricted for everyone; a direct push now fails with
  `GH006: Protected branch update failed` (verified with a throwaway push).
- **Required approvals: none.** A required approval cannot be self-served on
  a solo repo — nobody can approve their own PR — so it would lock all
  merges. The status check is the gate.
- **No paths filter on pull requests.** `site-check.yml` runs on every pull
  request: a release-please PR (which changes only `CHANGELOG.md` and
  version files) would otherwise never report the required check and could
  never merge. The paths filter stays on pushes to `main` only.
- **Only `build` is required.** `Release Please` runs on pushes to `main`
  only, so it can never appear on a pull request and cannot be required.

### Record: auto-merge enabled (2026-12-07)

`allow_auto_merge` was flipped on through the repository API (Settings →
General → Pull Requests → "Allow auto-merge"). Before it, `gh pr merge
--auto` was rejected with `Auto merge is not allowed for this repository
(enablePullRequestAutoMerge)`, so every merge needed a hand-rolled
watch-and-merge loop. With it on, `gh pr merge <n> --auto` queues the merge
and GitHub merges the pull request itself once the required `build` check
goes green. The required check stays the gate; nothing in the rule above
changed.

## Rollout order (if the rule is ever recreated)

1. The CI workflows must exist on `main` and have run at least once there;
   the UI's required-check picker only offers names GitHub has observed.
2. Read the **actual check names** off a recent PR's Checks list — do not
   trust names written on this page.
3. Apply the settings above.

## Maintenance

- Renaming the `Site check` workflow or its `build` job changes the observed
  check name. Update the required check in Settings, the header comment in
  `site-check.yml`, and this page in the same PR, and verify once green on
  `main`.
- Any new workflow whose check must block merges is added to the required
  checks after it has run green on `main` at least once.
- Including administrators (no admin bypass) is a recorded decision. Going
  back to an admin bypass is a maintainer decision to be recorded here.

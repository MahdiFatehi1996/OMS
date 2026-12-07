# Branch protection for `main`: maintainer provisioning

Changes land on `main` through a pull request. The rule includes
administrators, so the maintainer has no bypass either; it blocks force pushes
and branch deletion. Required approvals are off: nobody can approve their own
PR on a solo repository.

No status check currently gates `main`. The last one was the `Site check`
workflow's `build` job, cleared when the public docs site was removed
(ADR-0008). Re-add a check once a workflow runs green on `main` at least once.

## Applied 2026-12-06

| Setting | Value |
| --- | --- |
| Require a pull request | on |
| Required checks | `build` (the `Site check` job) |
| Required approvals | none |
| Include administrators | on |
| Force pushes / deletions | off |
| Linear history | not required |

Notes:

- **Include administrators: on.** A direct push fails with
  `GH006: Protected branch update failed` (verified with a throwaway push).
- **Required approvals: none.** A required approval cannot be self-served on
  a solo repo; the status check was the gate.
- **No paths filter on pull requests.** `site-check.yml` ran on every pull
  request because a release-please PR changes only `CHANGELOG.md` and version
  files; a paths-filtered required check would never report and the PR could
  never merge.

### Record: auto-merge enabled (2026-12-07)

`allow_auto_merge` was flipped on through the repository API. With it on,
`gh pr merge <n> --auto` queues the merge and GitHub merges once the required
checks go green. The checks stay the gate.

### Record: the docs site and its required check are removed (2026-12-07)

ADR-0008 removed the VitePress site, `site-check.yml`, and `site-deploy.yml`.
The branch-protection API cannot keep a required check whose workflow no
longer exists: every PR would stay blocked on an `Expected` check. The
`build` check was cleared in the same change that deletes the workflow. The
pull-request requirement, admin inclusion, and force-push and deletion blocks
are unchanged.

The repository now has no pull-request CI. When a workflow is added that should
gate merges, let it run green on `main` once, read its observed check name from
a pull request's Checks tab, and add it to the required checks in the same
format as the history above.

## Rollout order (if the rule is ever recreated)

1. Merge the workflows to `main` and let them run at least once there; the
   required-check picker only offers names GitHub has observed.
2. Read the **actual check names** off a recent PR's Checks list — do not
   trust names written on this page.
3. Apply the settings above, with the observed check names.

## Maintenance

- Renaming a workflow or its job changes the observed check name. Update the
  required check in Settings and this page in the same PR, and verify once
  green on `main`.
- Any new workflow whose check must block merges is added to the required
  checks after it has run green on `main` at least once.
- Including administrators (no admin bypass) is a recorded decision. Going
  back to an admin bypass is a maintainer decision to be recorded here.

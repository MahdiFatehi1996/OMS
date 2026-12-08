# Branch protection for `main`: maintainer provisioning

Changes land on `main` through a pull request. Contributors other than the
maintainer need a green `skills` check **and one approving review**; the
maintainer bypasses review (administrators are not enforced) and self-merges as
before. Force pushes and branch deletion stay blocked. Consequence of the
bypass: the maintainer is also exempt from the PR requirement and the required
check, so the PR flow is a convention for the maintainer, not an enforcement.

## Applied 2026-12-08

| Setting | Value |
| --- | --- |
| Require a pull request | on |
| Required checks | `skills` (the `Skills check` workflow's job) |
| Required approvals | 1 |
| Include administrators | off (maintainer bypasses) |
| Force pushes / deletions | off |
| Linear history | not required |

On 2026-12-08 the protection recorded on 2026-12-07 was found absent
(`Branch not protected`); it had not survived the repository rename. The rule
was recreated with the new approval policy above.

## Applied 2026-12-07

| Setting | Value |
| --- | --- |
| Require a pull request | on |
| Required checks | `skills` (the `Skills check` workflow's job) |
| Required approvals | none |
| Include administrators | on |
| Force pushes / deletions | off |
| Linear history | not required |

The `skills` check runs `scripts/check_skills.py`: one skill per folder, folder
name equals the frontmatter `name`, no nested `SKILL.md`, and
`agents/openai.yaml` mirrors the invocation choice.

### History

- **2026-12-06: first rule.** Required check `build` from `Site check`, plus
  the pull-request requirement with no approvals and administrators included.
  A direct push fails with `GH006: Protected branch update failed`.
- **2026-12-07: auto-merge enabled.** `gh pr merge <n> --auto` queues the
  merge; the required check stays the gate.
- **2026-12-07: docs site removed (ADR-0008).** `site-check.yml` and
  `site-deploy.yml` were deleted and the dead `build` check cleared. For a
  short window `main` had no required check.
- **2026-12-07: skills check added.** `skills-check.yml` runs on every pull
  request and on pushes to `main`; its `skills` job is the required check.

## API commands

Add or change a required check without deleting the protection object:

```bash
gh api -X PATCH repos/MahdiFatehi1996/OMS/branches/main/protection/required_status_checks \
  -F strict=false \
  -f 'contexts[]=skills'
```

If that returns `Required status checks not enabled`, create the object with a
full protection update instead:

```bash
gh api -X PUT repos/MahdiFatehi1996/OMS/branches/main/protection --input - <<'JSON'
{
  "required_status_checks": {"strict": false, "contexts": ["skills"]},
  "enforce_admins": true,
  "required_pull_request_reviews": {"required_approving_review_count": 0},
  "restrictions": null,
  "required_linear_history": false,
  "allow_force_pushes": false,
  "allow_deletions": false
}
JSON
```

Do **not** use `DELETE .../required_status_checks` to change a check: it removes
the whole protection object. Never clear a required check to merge a PR. If the
check has not appeared, diagnose the workflow first.

## After renaming the repository

GitHub's pull-request and push events can stop reaching Actions after a rename
even though the workflows remain `active`. Before merging anything:

1. Push a commit to a probe branch and open a PR.
2. Confirm `gh run list --branch <branch>` and `gh pr checks <n>` show a run.
3. If they do not, toggle Actions off and on
   (`gh api -X PUT repos/OWNER/REPO/actions/permissions -F enabled=false`, then
   `true`), push again, and wait for the event queue.
4. Merge only after the required check runs green on the PR's head commit.

## Rollout order (if the rule is ever recreated)

1. Merge the workflow to `main` and let it run at least once there; the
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

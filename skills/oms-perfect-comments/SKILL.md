---
name: oms-perfect-comments
description: "Audit every code comment: delete tautologies and stale notes, replace excuses with issues, move decisions to ADRs, and keep the comments code cannot replace."
disable-model-invocation: true
---

# Perfect comments

A comment earns its place only when it carries information the code cannot. Audit every comment in scope, delete the ones that do not, and make the survivors enforceable.

## 1. Pin the scope

Default to the whole repository. If the user names a path, package, or diff, use that instead.

Exclude generated, vendored, minified, and fixture files. State the exclusions.

**Done when** every file that can contain comments is either in scope or on the exclusion list.

## 2. Inventory and classify

Read every comment in scope. Assign each exactly one category:

- **Tautology**: restates what the code already says.
- **Excuse**: explains away a hack, workaround, or weak design.
- **Stale**: describes code, behavior, or a dependency that no longer exists.
- **Decision record**: records a non-obvious, durable decision.
- **Contract**: carries information code cannot: a legal or license header, a public API contract, a tool directive, or a constraint imposed by an external system.

When a comment fits two categories, pick the one that decides its action. A stale excuse is stale. A decision record that restates the code is a tautology.

Keep the inventory in the reply, or in the OS temp directory when the codebase is large. If the user asked for a dry run, stop here and report it.

**Done when** every comment has one category and a one-line reason.

## 3. Act on each category

- **Tautology** and **stale**: delete the comment.
- **Excuse**: delete the comment and file one issue per excuse with the hack, the risk it carries, and the fix. Use the configured tracker. With no tracker, write the issue under `.scratch/perfect-comments/` and say where.
- **Decision record**: move it to the repository's ADR directory (`docs/adr/` by default), following the format the repository already uses. If the decision is local and a type, test, assertion, or lint can carry it, encode it there and delete the comment instead. Add an ADR only when the decision is durable and cross-cutting.
- **Contract**: keep it. A suppression survives only when the rule is wrong or the constraint is external and still true. Verify the constraint before keeping it. Delete a stale suppression.

**Done when** every inventory row has its action applied, and every excuse has an issue.

## 4. Ratchet the survivors

Add a check that fails when a new comment appears without earning its place. Prefer the repository's existing linter or CI. If it has none, add a small diff-only script and wire it into the same path the repository runs its other checks.

The check must:

- fail on a newly added comment line,
- admit contract comments through a reviewed allowlist entry that names the file and the reason,
- exclude generated, vendored, and minified files,
- pass on the comments that remain after this change.

Do not ban comments globally. A blanket rule deletes legal headers and public API contracts, and it cannot express an external constraint that is still true.

**Done when** the check fails on a comment added for the test, passes after the allowlist, and runs in the repository's normal check path.

## 5. Leave a repeatable skill

Write a project-local `oms-delete-comment` skill into the repository's skills root so the next run starts from this repository's settings instead of rediscovering them.

- Use the root the repository already uses: `.claude/skills/`, `.codex/skills/`, `.agents/skills/`, `.cursor/skills/`, `.grok/skills/`, or a plain `skills/`.
- If no root exists, ask which harness the repository targets, through the harness's interactive question capability when available; plain text otherwise. If the user does not care, create `.agents/skills/oms-delete-comment/` and say so.
- Copy this procedure into `oms-delete-comment/SKILL.md`. Replace the generic scope, exclusions, ADR path, tracker, and ratchet command with the values this run used. In the copy, replace this step with: "This file is the repository's snapshot. A scoped pass does not rewrite it; rerun `/oms-perfect-comments` to refresh it or to sweep the whole repository." Also drop the new-skill bullet from the copy's report step.
- Give it `name: oms-delete-comment`, `disable-model-invocation: true`, and a one-line human-facing description.
- Record the ratchet command and the path to its allowlist.
- Add `agents/openai.yaml` with `allow_implicit_invocation: false` when the repository uses Codex or its skill check expects one.

The copy is a snapshot for later scoped passes: give it a path or diff and it starts from this repository's settings. Rerun `/oms-perfect-comments` only for a repo-wide sweep, or to refresh the copy when the procedure or the repository settings change.

**Done when** the file exists in the repository's skills root, its name matches its folder, it points back here instead of repeating this step, and its scope, exclusions, ADR path, tracker, and ratchet command match this run.

## 6. Verify and report

Run the repository's check command. If a deletion breaks the build or a test, restore the comment, reclassify it, and run again.

Report:

- comments deleted, by category,
- issues filed, with links,
- ADRs written, with paths,
- comments kept as contracts, with the reason,
- the ratchet check and its result,
- the path to the new `oms-delete-comment` skill,
- estimated lines removed, counted from the deleted comment lines. Label it an estimate.

**Done when** the check path is green and every count in the report comes from the diff.

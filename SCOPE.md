# Scope

What this repository is for, and what issues belong here.

## The bar

A good issue names a concrete failure in a skill as it ships: a step the skill
gets wrong, a rule that contradicts another, output that does not match the
catalogue entry in `README.md`. If the skill works as written and you want it
to work differently, that is an idea, not a bug — route it accordingly and keep
it short.

## What belongs here

- Agent skills, one per folder under `skills/<name>/`, installable by folder
  copy or `npx skills`.
- Skills that are self-contained: their assets, templates, and formats live
  inside their own folder and are reached by skill invocation, never by path.
- Attribution for anything vendored: `LICENSE`, `NOTICE`, and `UPSTREAM.md`.

## What does not

- A packaging layer: no plugin manifests, no root `package.json`, no install
  script. Installation stays a folder copy or `npx skills`.
- Project-specific agents or workflows: these skills are generic; customizing
  them for your project happens in your project.
- Feature requests for the harnesses the skills run in (Claude Code, Codex,
  Cursor, ...). Those belong to the harness maintainers.
- Rewritten `SKILL.md` files pasted into issues. Describe the problem; the fix
  is ours to design.

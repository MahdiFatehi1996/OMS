# OMS

A public collection of agent skills. `README.md` is the catalogue and the install guide; this file is the contract for working on the repo.

## Repo conventions

- **One skill per folder.** `skills/<name>/SKILL.md`, never nested deeper. Harnesses and users copy single folders.
- **Name equals folder.** The frontmatter `name` and the folder name must agree.
- **Invocation is deliberate.** `disable-model-invocation: true` means user-invoked: only a human can start it. Omit it for model-invoked skills. `agents/openai.yaml` mirrors the choice for Codex with `policy.allow_implicit_invocation`.
- **Dependencies are tool calls, not paths.** Another skill is reached with `Call the Skill tool with "name"` (twice, for two names). Never link into another skill's folder.
- **Self-contained.** Assets, templates, and formats live inside the skill's own folder.
- **ub-mode lives once.** The quality gates live in `skills/oms-build/SKILL.md`; `skills/oms-build/SWARM.md` points at them, so edit the gates in one place.
- **No packaging layer for skills.** No plugin manifests, no root `package.json`, no install script. Installation is a folder copy or `npx skills`. The docs site is the sole exception: it carries its own manifest and lockfile under `docs/` (ADR-0006).
- **Attribution is a file.** `LICENSE`, `NOTICE`, and `UPSTREAM.md` record provenance; update them when vendoring or replacing an upstream skill.

## Agent skills

### Issue tracker

Issues live in GitHub Issues at MahdiFatehi1996/OMS, via the `gh` CLI. See `docs/agents/issue-tracker.md`.

### Triage labels

Five canonical labels: needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root GLOSSARY.md + docs/adr/. See `docs/agents/domain.md`.

### Branch protection

`main` takes no direct push from anyone: changes land through a PR with a green `Site check` (`build`). See `docs/agents/branch-protection.md`.

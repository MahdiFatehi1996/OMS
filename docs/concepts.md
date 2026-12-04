---
title: Concepts
description: The vocabulary behind OMS — skill, harness, invocation, workflow, phase, gate, and tracker — plus answers to common objections.
---

# Concepts

OMS is a set of skills for coding agents, arranged as one workflow. These are the terms the site, the README, and the skills themselves use.

## Vocabulary

### Skill

A folder containing a `SKILL.md`, discovered by a harness. The folder name and the skill name match; the Markdown file holds the instructions.

### Harness

The agent runtime that discovers and invokes skills, such as Claude Code, Codex, omp, Cursor, or Grok. Each harness reads its own skills directory; the [install page](/install) lists the paths.

### User-invoked

A skill only a human can start. It is marked `disable-model-invocation: true`, so the agent will not begin it on its own.

Avoid "manual skill".

### Model-invoked

A skill the model may call on its own or on a human's request.

Avoid "auto skill".

### Workflow

The main path through the skills: `oms-documented-interview` → `oms-spec` → `oms-tickets` → `oms-build` (solo or swarm) → `oms-review` → optional polish → `oms-retro`. The user-invoked [`oms`](/skills/oms) skill walks it one phase at a time, and every phase ends at its own boundary.

### Phase

One chunk of the workflow inside a session. The phase boundary is where the next move is chosen — by the human: a phase skill stops there and hands back rather than starting the next phase itself.

### Gate

The question a skill asks at its phase boundary, naming the best next step and waiting for the answer. It uses the harness's interactive question form when there is one, and plain text otherwise.

### Tracker

The issue tracker configured by `oms-setup`: GitHub Issues, GitLab Issues, local markdown, or a described alternative.

Avoid "backlog".

## FAQ

### Is OMS a plugin?

No. OMS has no plugin manifest, package, or install script. A skill is a folder containing a `SKILL.md`; `npx skills` reads the repository's `skills/` folders directly, and you can copy a folder by hand. See [Install](/install).

### How do updates work?

`npx skills@latest update` updates the skills you installed. Re-run `add` to pick up skills added since. If you copied folders, replace them with the current versions. Because `npx skills` reads the repository directly, an update reflects what the repository contains now rather than a packaged release.

### Must I install every skill?

No. Each phase skill runs on its own, so install the ones you will use. Install [`oms`](/skills/oms) when you want the coordinator to walk the workflow, and the phase skills it names for the phases you want to run. `--skill <name>` installs one at a time; the [catalogue](/skills/) lists them all.

### What do I run first?

Run [`/oms-setup`](/skills/oms-setup) once per repository, then [`/oms`](/skills/oms) to walk the workflow. If you only want to build one ticket, [`/oms-build`](/skills/oms-build) runs without the earlier phases.

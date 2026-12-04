---
title: Install
description: Install the OMS skills with npx skills or by copying a skill folder into the directory your harness scans.
---

# Install

OMS is distributed as skill folders in the repository's `skills/` directory. A skill is a folder containing a `SKILL.md`. Install it with `npx skills`, or copy the folder into the directory your harness scans.

Not sure what a harness is? [Concepts](/concepts) defines the terms.

## With npx skills

`npx skills` reads the `skills/` folders in the repository directly. Each folder with a `SKILL.md` is one skill. It installs those folders into the skills directory your harness reads; there is nothing to build or publish first.

The general command detects your agents and asks which skills to install:

```bash
npx skills@latest add MahdiFatehi1996/OMS
```

### Target a harness

`-a` selects the harness to install for instead of letting `npx skills` detect it:

```bash
npx skills@latest add MahdiFatehi1996/OMS -a claude-code
npx skills@latest add MahdiFatehi1996/OMS -a codex
npx skills@latest add MahdiFatehi1996/OMS -a cursor
```

### Install for your user

`-g` installs for your user instead of the current project:

```bash
npx skills@latest add MahdiFatehi1996/OMS -g
```

### Install one skill

`--skill <name>` installs a single skill:

```bash
npx skills@latest add MahdiFatehi1996/OMS --skill oms-build
```

Browse the [skill catalogue](/skills/) for the names.

## By copying

A skill is a folder containing a `SKILL.md`. Copy the folder into the skills directory your agent reads.

```bash
git clone https://github.com/MahdiFatehi1996/OMS.git
cp -r skills/oms-build ~/.claude/skills/oms-build
```

| Harness | User | Project |
| --- | --- | --- |
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.codex/skills/` | `.codex/skills/` |
| omp | `~/.agents/skills/` | `.agents/skills/` |
| Cursor | `~/.cursor/skills/` | `.cursor/skills/` |
| Grok | `~/.grok/skills/` | `.grok/skills/` |

Use whichever directory your harness scans; the folder shape is the contract.

## From a raw file

You can also point an agent at the raw instructions file:

```text
https://raw.githubusercontent.com/MahdiFatehi1996/OMS/main/skills/oms-build/SKILL.md
```

## There is no installer

OMS ships no plugin, package, or install script. The skills are plain folders. `npx skills` reads the `skills/` folders directly, and copying a folder still works. The site under `docs/` has its own build toolchain; it is not part of installing a skill.

## Updates

`npx skills@latest update` updates the skills you installed. Re-run `add` to pick up skills added since. If you copied folders, copy the new versions into place.

`npx skills` reads the repository directly, so an update reflects what the repository contains now rather than a packaged release.

## Next

Run [`/oms-setup`](/skills/oms-setup) once per repository, then start the [workflow](/skills/oms) with `/oms`. The [concepts page](/concepts) explains phases and gates.

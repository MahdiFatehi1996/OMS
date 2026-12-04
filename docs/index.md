---
layout: home
description: OMS is a workflow of engineering skills for coding agents — interview, spec, tickets, gated build, review, and retro. Install with npx skills or copy a folder.
hero:
  name: OMS
  text: Engineering skills for coding agents
  tagline: Sharpen the problem in an interview, write the spec, slice it into tickets, build under quality gates, review, and retro.
  image:
    src: /monogram.svg
    alt: OMS monogram
  actions:
    - theme: brand
      text: Install
      link: /install
    - theme: alt
      text: View on GitHub
      link: https://github.com/MahdiFatehi1996/OMS
features:
  - title: One workflow, seven phases
    details: The /oms skill walks interview, spec, tickets, build, review, optional polish, and retro — and stops at every phase boundary.
  - title: Built for real engineering
    details: Test-first builds, quality gates, specs and tickets on your tracker, and a review that checks both standards and the spec.
  - title: A folder, not a package
    details: A skill is a folder with a SKILL.md. Install with npx skills or copy it; there is no plugin, package, or installer.
---

<main id="main-content">

## The workflow

<WorkflowDiagram />

Read the [workflow guide](/workflow) for each phase's output, who starts it, and the gate that ends it.

Every phase ends at its own boundary: the agent hands back and asks before starting the next one. `/oms` coordinates the whole path; each phase skill also runs on its own. `/oms-build` in particular needs none of the earlier skills or their output: hand it a request, a pasted spec, or tickets and it asks mode, branch, and PR.

New to the terms? [Concepts](/concepts) defines skill, harness, user-invoked, model-invoked, workflow, phase, gate, and tracker.

## Install {#install}

```bash
npx skills@latest add MahdiFatehi1996/OMS
```

`npx skills` detects your agents and asks which skills to install. The [install page](/install) covers the harness variants, `-g` and `--skill`, copying a folder, and updates.

## What you get

- **A gated workflow** — seven phases, each one stopping for your decision.
- **Quality gates** — make it work, make it right, then practice.
- **Review** — Standards and Spec findings, fixed before polish.
- **No lock-in** — plain Markdown skill folders, MIT licensed.

Browse the [skill catalogue](/skills/) and [install page](/install), or read the [README](https://github.com/MahdiFatehi1996/OMS#readme) for the source tables. Attribution and provenance live in [NOTICE](https://github.com/MahdiFatehi1996/OMS/blob/main/NOTICE), [UPSTREAM](https://github.com/MahdiFatehi1996/OMS/blob/main/UPSTREAM.md), and the [LICENSE](https://github.com/MahdiFatehi1996/OMS/blob/main/LICENSE).

</main>

# Flat skill tree, copy-to-install

Context: upstream ships bucketed `skills/<bucket>/<name>/` plus Claude Code and Codex marketplace manifests, so install depends on a plugin manager. We want one artifact that works in any harness, including one that scans a single level under its skills root. Decision: every skill is `skills/<name>/SKILL.md`, flat, and installation is copying a folder into the harness's skills directory. No manifests, no npm package, no install script.

**Considered options**: keep the bucket layout (loses skills in one-level scanners, and forces a manifest to enumerate them); ship marketplace catalogs (works for four harnesses, adds per-harness files that must be kept in sync, and still leaves the others on a manual path).

**Consequences**: no managed updates and no discovery surface; the README carries the install instructions. Adding a skill means adding a folder and a README row, nothing else.

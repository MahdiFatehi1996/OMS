# Build carries solo and swarm modes

> Superseded in part by ADR-0005: `build` is model-invoked to let `embedded-build` hand off.

Context: `build` and `swarm` were separate user-invoked skills, which duplicated the ub-mode gates and made the user pick a skill name before knowing which kind of build they needed. Decision: one user-invoked `build` asks solo or swarm when both are viable, keeps the gates once in `SKILL.md`, and discloses the parallel procedure in `SWARM.md`.

**Considered options**: keep two skills and have `build` tell the human to run `/swarm` (a user-invoked skill cannot call another, so the handoff is a dead end); make `build` model-invoked so it can call a user-invoked `swarm` (surrenders the deliberate-invocation guard on a heavy phase).

**Consequences**: swarm is a build mode, not a separate entry point. The gate text has one home. Deleting `swarm` breaks any external reference to `/swarm`, so the README, `ask-mahdi`, and `workflow` name `/build` only.

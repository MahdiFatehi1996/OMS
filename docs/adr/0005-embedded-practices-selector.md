# Embedded practices go through a selector

Context: ten embedded best-practice skills would add noise if every build loaded them, while detection has to work from the repo or the ticket. `build` was user-invoked, and a user-invoked skill cannot call another skill.

Decision: `embedded-build` is model-invoked. It maps work signals to the ten `emb-<topic>-best-practices` skills, calls only the matches, and reports one `Embedded practices:` line. `build` calls it before choosing a mode and reuses that line. Direct `/embedded-build` loads the selection and calls `build`. To make that call possible, `build` is model-invoked, with its description restricted to explicit build requests; `workflow` calls `build` instead of handing over `/build`.

**Consequences**: the deliberate-invocation guard moves from the flag to `build`'s description. Adding a practice skill means updating the selector table and `docs/embedded-skills.md`. This supersedes the build-invocation choice in ADR-0003 and ADR-0004.

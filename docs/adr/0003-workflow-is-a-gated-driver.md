# Workflow is a gated driver, not an auto-router

Context: the workflow is six phases plus an intake check, and four of the phase skills are user-invoked (`spec`, `tickets`, `build`, `retro`), so another skill cannot call them. Decision: `workflow` is user-invoked, calls the model-invoked phases directly (`structured-interview`, `domain`, `review`), hands the exact command to the human for the user-invoked ones, and stops at every phase boundary with a three-line checkpoint.

**Considered options**: remove `disable-model-invocation` from the four phase skills so `workflow` can drive them end to end (lets the model fire heavy phases on its own, which is the failure the flags exist to prevent); make `workflow` a router like `oms-help` (loses the checkpoints and the single-command entry).

**Consequences**: `workflow` is a coordinator, not an autopilot; the human starts four of the phases: `/spec`, `/tickets`, `/build`, `/retro`. Each phase skill holds the same boundary on its own: `documented-interview` and `ad-hoc-interview` stop at the shared understanding, `spec` at the published spec, `tickets` at the published tickets, `build` at its report, `review` at its findings, `retro` at its candidates, so entering a phase directly does not advance the pipeline. State lives in the conversation, so a compacted session resumes by re-reading the checkpoint, not a state file.

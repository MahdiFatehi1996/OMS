# OMS is a gated driver, not an auto-router

Context: the workflow is seven phases plus an intake check, and five of the phase skills are user-invoked (`oms-spec`, `oms-tickets`, `oms-build`, `oms-perfect-comments`, `oms-retro`), so another skill cannot call them. Decision: `oms` is user-invoked, calls the model-invoked phases directly (`oms-structured-interview`, `oms-domain`, `oms-review`, `oms-perfect-docs`), hands the exact command to the human for the user-invoked ones, and stops at every phase boundary with a three-line checkpoint.

**Considered options**: remove `disable-model-invocation` from the five phase skills so `oms` can drive them end to end (lets the model fire heavy phases on its own, which is the failure the flags exist to prevent); make `oms` a router like `oms-help` (loses the checkpoints and the single-command entry).

**Consequences**: `oms` is a coordinator, not an autopilot; the human starts five of the phases: `/oms-spec`, `/oms-tickets`, `/oms-build`, `/oms-perfect-comments`, `/oms-retro`. Each phase skill holds the same boundary on its own where it owns one: `oms-documented-interview` and `oms-ad-hoc-interview` stop at the shared understanding, `oms-spec` at the published spec, `oms-tickets` at the published tickets, `oms-build` at its report, `oms-review` at its findings, `oms-retro` at its candidates, so entering a phase directly does not advance the pipeline. The polish skills report and return; `oms` owns their boundary. State lives in the conversation, so a compacted session resumes by re-reading the checkpoint, not a state file.

**Renamed from `workflow`**: the skill now carries its role, and `workflow` stays the name of the path it walks.

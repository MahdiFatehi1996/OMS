# MF mode is a gated driver, not an auto-router

Context: the main flow is six phases, and five of the phase skills are user-invoked (`spec`, `tickets`, `build`, `swarm`, `retro`), so another skill cannot call them. Decision: `mf-mode` is user-invoked, calls the model-invoked phases directly (`structured-interview`, `domain`, `review`), hands the exact command to the human for the user-invoked ones, and stops at every phase boundary with a three-line checkpoint.

**Considered options**: remove `disable-model-invocation` from the five phase skills so `mf-mode` can drive them end to end (lets the model fire heavy phases on its own, which is the failure the flags exist to prevent); make `mf-mode` a router like `ask-mahdi` (loses the checkpoints and the single-command entry).

**Consequences**: `mf-mode` is a coordinator, not an autopilot; the human presses enter at four of the six boundaries. State lives in the conversation, so a compacted session resumes by re-reading the checkpoint, not a state file.

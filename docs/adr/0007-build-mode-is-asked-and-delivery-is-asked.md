# Build mode is always asked, and delivery is asked up front

Context: `oms-build` inherited "ask solo or swarm when both are viable", and a later rule let the input pick the mode. Swarm only pays for its parallel agents when the target is the whole spec, but the user still wants the final say on which path runs, and the branch and PR delivery were implicit.

Decision: always ask whether to build solo or swarm before the first edit, recommending from the input (whole spec → swarm; one ticket, the only ticket, or a small change → solo), and treat a mode named in the invocation as the answer. Never infer the mode silently. Before the first edit, also ask in one form: build on the current branch or on a new branch cut from HEAD, and deliver a PR or commit only. PR bodies come from `oms-pr`; swarm opens its draft PR after the first merge and marks it ready after review.

**Considered options**: infer the mode from the input (no question, but the user loses the path choice); ask only when the input is ambiguous (swarm then never runs on a spec unless the user volunteers it).

**Consequences**: every build starts with an explicit mode choice; swarm is never offered for one ticket. The branch and PR answers drive the solo close and swarm steps 3 and 8. A PR needs a head branch other than the base, so current-branch plus PR forces a new branch. `oms-build` needs none of the interview, spec, or tickets skills or their output; a direct request runs the same path. ADR-0004's one-skill decision stands.

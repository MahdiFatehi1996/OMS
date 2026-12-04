# Build mode follows the scope, and delivery is asked up front

Context: `oms-build` inherited "ask solo or swarm when both are viable", but a swarm only pays for its parallel agents when the target is the whole spec; offering it for one ticket adds overhead for no concurrency. The branch the build lands on and whether it ships as a PR were also implicit, left to the tracker's closing convention.

Decision: the input picks the mode. A spec, or every ticket in a set with blocking edges, is swarm. A specific ticket reference, an effort with only one ticket, or one small change is solo. Ask only when a ticket set does not say whether the whole spec or one ticket is meant. Before the first edit, ask in one form: build on the current branch or on a new branch cut from HEAD, and deliver a PR or commit only. PR bodies come from `oms-pr`; swarm opens its draft PR after the first merge and marks it ready after review.

**Considered options**: keep asking the mode whenever both are viable (the user picks a mode they often do not care about, and swarm gets offered for single tickets); infer delivery from the tracker's PR convention (the repo may allow both, and the user may want a branch without a PR).

**Consequences**: swarm is never offered for one ticket. The branch and PR answers drive the solo close and swarm steps 3 and 8. A PR needs a head branch other than the base, so current-branch plus PR forces a new branch. ADR-0004's one-skill decision stands; its "when both are viable" clause is superseded.

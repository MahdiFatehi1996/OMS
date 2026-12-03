# Skills

The vocabulary this repo uses for its skills, its flow, and the things it produces.

## Language

**Skill**:
A folder containing a `SKILL.md`, discovered by a **harness**.
_Avoid_: Plugin, extension, command

**Harness**:
The agent runtime that discovers and invokes skills, such as Claude Code, Codex, omp, Cursor, or Grok.

**User-invoked**:
A skill only a human can start. Marked `disable-model-invocation: true`.
_Avoid_: Manual skill

**Model-invoked**:
A skill the model may call on its own or on a human's request.
_Avoid_: Auto skill

**Main flow**:
`documented-interview` → `spec` → `tickets` → `build` or `swarm` → `review` → `retro`.

**Phase**:
One chunk of the **main flow** inside a session. The **phase boundary** is where the next move is chosen.

**Frontier**:
The work that is ready now: in an interview, the decisions whose prerequisites are settled; in `swarm`, the tickets with no open blocker.

**Structured interview**:
The interview primitive: numbered rounds, the **frontier**, recommendations from the agent, decisions from the human.
_Avoid_: Grilling

**Documented interview**:
A **structured interview** that also writes the project's `GLOSSARY.md` and ADRs as decisions land.
_Avoid_: Grill with docs

**Ad hoc interview**:
A stateless **structured interview** for a plan that has no repo under it.

**Spec**:
A synthesized plan published to the **tracker**, with problem, solution, stories, decisions, testing, and out-of-scope.
_Avoid_: Design doc

**Ticket**:
A tracer-bullet vertical slice that can land green, with its blocking edges declared.
_Avoid_: Task, subtask, issue

**Swarm**:
The parallel build over a **ticket** graph: one integration branch, an implementer subagent per ready **ticket**.

**MF mode**:
The optional coordinator that walks the **main flow** one **phase** at a time and stops at every boundary.

**Quality gates**:
The three ub-mode phases inlined in `build` and `swarm`: first make it work, then make it right, then practice.

**Tracker**:
The issue tracker configured by `setup`: GitHub Issues, GitLab Issues, local markdown, or a described alternative.
_Avoid_: Backlog

**Install**:
Copying a **skill** folder into the skills root the **harness** reads. There is no installer.

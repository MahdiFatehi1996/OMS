# Skills

The vocabulary this repo uses for its skills, its workflow, and the things it produces.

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

**Workflow**:
The main path through the skills: `oms-documented-interview` → `oms-spec` → `oms-tickets` → `oms-build` (solo or swarm) → `oms-review` → optional **polish** → `oms-retro`. The user-invoked `oms` skill walks it one **phase** at a time, and every **phase** ends at its own boundary.

**OMS**:
The user-invoked `/oms` skill that walks the **workflow** one **phase** at a time, stopping at every **phase boundary**.

**Phase**:
One chunk of the **workflow** inside a session. The **phase boundary** is where the next move is chosen — by the human: a phase skill stops there and hands back, rather than starting the next phase itself.

**Gate**:
The question a skill asks at its **phase boundary**, naming the best next step and waiting for the answer. It uses the harness's interactive question form when there is one, and plain text otherwise.

**Polish**:
The optional **phase** between `oms-review` and `oms-retro` where `oms-perfect-docs` and `oms-perfect-comments` run. **OMS** offers it at its **gate** only when it applies to the effort.

**Frontier**:
The work that is ready now: in an interview, the decisions whose prerequisites are settled; in a swarm build, the tickets with no open blocker.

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
The parallel mode of `oms-build` over a **ticket** graph: one integration branch, an implementer subagent per ready **ticket**.

**Solo build**:
The single-context mode of `oms-build`: one **ticket** built test-first by the current agent.

**Quality gates**:
The three ub-mode authoring phases inlined in `oms-build`, shared by solo and swarm: first make it work, then make it right, then practice. They are discipline for writing code, not a requirement to run the repo's heavy gates (for example coverage, CRAP, duplication or mutation) on every branch commit; the repo's hooks run those at push and merge.

**Tracker**:
The issue tracker configured by `oms-setup`: GitHub Issues, GitLab Issues, local markdown, or a described alternative.
_Avoid_: Backlog

**Install**:
Copying a **skill** folder into the skills root the **harness** reads. There is no installer.

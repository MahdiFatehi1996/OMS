---
name: ad-hoc-interview
description: A relentless, stateless interview that sharpens a plan or design without writing any docs.
disable-model-invocation: true
---

Call the Skill tool with "structured-interview".

When you have a question for the user, put it through the harness's interactive question capability if one exists (an `ask` tool, a form, a multiple-choice prompt): one form per round, a control group per question, your recommended answer preselected, free text for anything a control can't capture. Fall back to plain numbered text only when the harness offers none.

## Stop at the interview

The interview is the whole job. When you reach a shared understanding, stop and wait. Do not start `spec`, `tickets`, or `build` on your own: do not call them, and do not print their commands as the obvious next step. Move on only when the user says to, in whatever words: "write the spec", "make tickets", "jump to build".

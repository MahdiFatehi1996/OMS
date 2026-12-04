---
name: documented-interview
description: A relentless, documented interview that sharpens a plan or design while writing its ADRs and glossary as you go.
disable-model-invocation: true
---

Call the Skill tool twice, for "structured-interview" and "domain".

When either skill has a question for the user, put it through the harness's interactive question capability if one exists (an `ask` tool, a form, a multiple-choice prompt): one form per round, a control group per question, your recommended answer preselected, free text for anything a control can't capture. Fall back to plain numbered text only when the harness offers none.

## Stop at the interview

The interview is the whole job; the only artifact you write beyond the shared understanding is the GLOSSARY/ADR updates. When you reach it, stop and wait. Do not start `spec`, `tickets`, or `build` on your own: do not call them, and do not print their commands as the obvious next step. Move on only when the user says to, in whatever words: "write the spec", "make tickets", "jump to build".

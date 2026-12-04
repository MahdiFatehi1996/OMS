---
name: oms-documented-interview
description: A relentless, documented interview that sharpens a plan or design while writing its ADRs and glossary as you go.
disable-model-invocation: true
---

Call the Skill tool twice, for "oms-structured-interview" and "oms-domain".

When either skill has a question for the user, put it through the harness's interactive question capability if one exists (an `ask` tool, a form, a multiple-choice prompt): one form per round, a control group per question, your recommended answer preselected, free text for anything a control can't capture. Fall back to plain numbered text only when the harness offers none.

## Stop at the interview

The interview is the whole job; the only artifact you write beyond the shared understanding is the GLOSSARY/ADR updates. Reaching it is the boundary: do not call `oms-spec`, `oms-tickets`, or `oms-build`, and do not begin their work yourself.

Close with one explicit question, naming the best next step:

> Shared understanding reached; GLOSSARY and ADRs are up to date. Best next step: run `/oms-spec` yourself — it turns this thread into a spec on the tracker. Proceed, adjust something, or stop?

Put it through the interactive question capability when available, and wait. You cannot invoke `/oms-spec`: when the user says to, in whatever words: "write the spec", "make tickets", "jump to build", print the exact command and tell them to run it themselves.

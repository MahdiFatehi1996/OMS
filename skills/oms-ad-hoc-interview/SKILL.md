---
name: oms-ad-hoc-interview
description: A relentless, stateless interview that sharpens a plan or design without writing any docs.
disable-model-invocation: true
---

Call the Skill tool with "oms-structured-interview".

When you have a question for the user, put it through the harness's interactive question capability if one exists (an `ask` tool, a form, a multiple-choice prompt): one form per round, a control group per question, your recommended answer preselected, free text for anything a control can't capture. Fall back to plain numbered text only when the harness offers none.

## Stop at the interview

The interview is the whole job. When you reach a shared understanding, stop and wait: do not call `oms-spec`, `oms-tickets`, or `oms-build`, and do not begin their work yourself.

Close with one explicit question, naming the best next step:

> Shared understanding reached. Best next step: run `/oms-spec` yourself — it turns this thread into a spec on the tracker; if a working directory now exists, run `/oms-documented-interview` yourself first. Proceed, adjust something, or stop?

Put it through the interactive question capability when available, and wait. You cannot invoke the next skill: when the user says to, in whatever words: "write the spec", "make tickets", "jump to build", print the exact command and tell them to run it themselves.

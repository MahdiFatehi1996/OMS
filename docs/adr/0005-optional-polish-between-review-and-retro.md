# Polish runs between review and retro, and is optional

Context: `oms-perfect-docs` and `oms-perfect-comments` improve what a change leaves behind, but neither fits every effort: a diff with no comments has nothing for the comment audit, and a repo without a docs site has nothing for the docs target. Decision: `oms` adds one optional gate after `oms-review` and its fixes, before `/oms-retro`. It checks applicability, offers the applicable skills in one form, calls `oms-perfect-docs` directly, hands `/oms-perfect-comments` to the human, and moves on to `/oms-retro` on request or when neither applies.

**Considered options**: run both after every build (wastes a heavy audit on changes that cannot use it); leave them off the main path entirely (the path then never says when to run them, and `oms-build`'s gate points straight at `/oms-retro`); make polish mandatory (turns an upkeep audit into a tax on every change).

**Consequences**: the main workflow is `oms-review` → polish → `oms-retro`, with polish skippable. Polish never starts on the model's own. `oms-perfect-comments` stays user-invoked, so `oms` hands its command to the human like `oms-spec`, `oms-tickets`, `oms-build`, and `oms-retro`.

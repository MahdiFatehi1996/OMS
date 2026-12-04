# Standalone vendored derivative, not a fork

Context: the skills come from `mattpocock/skills` (MIT) and `unclebob/ub-mode` (MIT), and this repo renames nearly all of them. A GitHub fork would imply upstream merges and PR-ability that the renames destroy. Decision: standalone public repo, MIT with all upstream copyright lines retained, `NOTICE` and `UPSTREAM.md` pinning the source commits and recording every rename and structural change. Syncing is a manual, reviewed port.

**Considered options**: a fork (keeps the network link and merge base, but every file differs after the rename, so merges are noise); a private copy (not shareable, and the user asked for public).

**Consequences**: upstream improvements arrive by hand, not by merge. Any future change to the ub-mode gates is a one-place edit in `skills/oms-build/SKILL.md`, shared by the solo and swarm modes.

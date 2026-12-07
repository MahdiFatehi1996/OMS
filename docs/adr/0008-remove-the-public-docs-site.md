# The public docs site is removed

Context: ADR-0006 shipped a VitePress site under `docs/`, built per-skill pages
from `skills/*/SKILL.md`, and deployed it to GitHub Pages on every release. The
site duplicated the README catalogue and the Markdown pages that already live
in the repository, while adding a Node toolchain, a second manifest and
lockfile, a deploy workflow, a site-check workflow, and a required status check
that had to stay green for every pull request. The README and GitHub's Markdown
view already serve both audiences: a prospective user deciding whether to
install, and an installed user looking up a skill.

Decision: remove the public docs site and everything that exists only to build
or deploy it: `docs/.vitepress/`, `docs/scripts/`, `docs/public/`, the
generated `docs/skills/` pages, `docs/package.json` and its lockfile,
`site-check.yml`, `site-deploy.yml`, the Pages environment, and the
release-please dispatch to the deploy workflow. Keep the documentation as plain
Markdown under `docs/`, linked from the README, and treat `docs/agents/` and
`docs/adr/` like every other repository document. Do not publish them.

**Considered options**: keep the site (rejected: it duplicates the README and
costs a toolchain plus two workflows); generate static HTML without npm
(rejected: custom routing, search, and Markdown rendering for pages GitHub
already renders); delete the curated pages along with the site (rejected:
`install.md`, `workflow.md`, `concepts.md`, and the ADRs carry information the
README does not).

**Consequences**: the "no packaging layer" rule applies to the whole
repository again; there is no `package.json` anywhere and no npm install. The
site URL stops resolving once Pages is disabled. Documentation changes ship
with the commit that changes them instead of waiting for a release. ADR-0006 is
superseded. The `build` required status check is cleared because its workflow
no longer exists; `main` stays protected by the pull-request requirement and
the admin-inclusive rule, but a replacement check must be added when another
workflow starts running on pull requests.

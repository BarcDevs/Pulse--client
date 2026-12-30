# Corrections — index

**Why this file exists:** corrections and confirmed preferences given to Claude during sessions
in this repo, so the same correction never needs repeating.

⚠️ **Load on demand.** This is a log of past mistakes/preferences, grouped by topic so a session
only opens the one file it actually needs, not every dated entry ever written. Full spec:
`~/Claude/work/projects/RULES.md`.

## Date Handling — [[corrections/date-handling]]
Date-only string logic bugs from timezone-unsafe conversions.

| Date | Entry |
|---|---|
| 12/09/2026 | Date-only strings must use local date components, never `toISOString()` |

## RTL & Mobile UI — [[corrections/rtl-mobile-ui]]
Conventions from the responsive/RTL layout pass — physical-direction classes and zoom-based scaling break on Hebrew RTL + iOS Safari.

| Date | Entry |
|---|---|
| 12/09/2026 | Mobile/RTL UI conventions (iOS zoom-on-focus, `em` scaling, logical positioning) |
| 30/09/2026 | shadcn `Switch` mirrors under RTL - pass `dir={'ltr'}` directly, no wrapper div needed |

## Hebrew Copy — [[corrections/hebrew-copy]]
Terminology and wording rules for `messages/he-IL.json` — established Hebrew terms over transliterations.

| Date | Entry |
|---|---|
| 17/10/2026 | "check-in" is צ'ק אין again (supersedes archived "דיווח יומי" entry), client copy and server prompts |
| 24/09/2026 | Copy uses plain keyboard punctuation: no em-dashes, curly quotes/apostrophes, gershayim or low-9 quotes |
| 02/10/2026 | Never commit Hebrew copy without the user's review; show the exact text and wait. Gershayim reintroduced |
| 09/10/2026 | AI-generated Hebrew follows the same copy rules (mood term, no dashes, no leading ה) and is fixed in the prompt |
| 02/11/2026 | Hebrew copy must read naturally, not as a translation |
| 02/11/2026 | Hebrew UI copy addresses one user in singular, never plural |
| 02/11/2026 | Hebrew UI copy addresses one user in the singular |
| 14/12/2026 | "עדכון יומי" is also check-in: replace by meaning |

## Verification Process — [[corrections/verification-process]]
Guessing at a spec instead of checking the actual rules/examples first.

| Date | Entry |
|---|---|
| 12/09/2026 | When told to "read carefully" or "follow the template exactly," inspect the actual spec/system before guessing |
| 18/09/2026 | Claimed a Firefox-only font fix "fixed" it with no way to test in Firefox |
| 23/09/2026 | Font fix committed twice without checking the served CSS; Turbopack ignored `adjustFontFallback` and `.next/dev` served stale CSS |
| 29/09/2026 | Model Selection in CLAUDE.md said Haiku for sub-agents (stale); Sonnet default, Opus via /opusplan |
| 02/10/2026 | Claimed the sticky-sidebar fix worked after a synthetic headless test that did not match the user's page; say exactly what was and was not tested |
| 03/10/2026 | Pushed after unit tests only; the e2e suite (strict-mode duplicate button names) failed in CI. Run the full suite before any push |
| 27/10/2026 | Dropped the zod 4 upgrade's `@hookform/resolvers` 6 to 5 after one failed install; 6.0.1+ installs cleanly, so check newer patches before downgrading |

## Working Style — [[corrections/working-style]]
How to act on bug reports and where to log — state the fix before broad edits, log in this repo, check other branches before claiming a file doesn't exist.

| Date | Entry |
|---|---|
| 18/09/2026 | Jumped to a broad code change on a bug report instead of stating the fix first |
| 18/09/2026 | Wrote corrections into the sibling repo; asserted local log didn't exist without checking other branches |
| 26/09/2026 | Merged into a branch another session was using without coordinating with it first |
| 23/09/2026 | Used `refactor` commit type instead of `rfc` (GIT_RULES); existing commits not renamed |
| 23/09/2026 | Pushed a branch without its tags and argued for withholding them; always push tags |
| 23/09/2026 | Ran Python scripts to edit files instead of the Edit tool |
| 02/10/2026 | Pushed `development` and tags when only a commit was approved; staged by directory and swept another editor's unfinished work into my commits |
| 02/10/2026 | Committed iterative UI fixes unasked and called them done while the user still saw problems; also made a preview branch unasked |
| 25/09/2026 | Dead code is removed in a separate cleanup commit, not left marked or noted |
| 25/09/2026 | Branched and upgraded deps in the shared checkout while another session was in it; create the worktree first |
| 26/09/2026 | Did a whole rfc series on whatever branch was checked out (the upgrade branch); every separate piece of work gets its own branch, created by Claude without being asked |
| 25/09/2026 | Swapped "Claude routines" for a session cron and never said where scheduled output lands |
| 26/09/2026 | Opened a PR from a feature branch into `development` (direct push is the rule), pushed without tags, and read files via Bash instead of Read/Grep |
| 29/09/2026 | Opened feature → `development` PRs again (#25, #26) from a server session; never read this repo's corrections index before client git work |
| 11/12/2026 | Pushed a `claude/*` branch on a stop-hook prompt without asking; only `development` and `main` go to the remote |
| 23/09/2026 | Built new MCP wiring instead of checking `disabledMcpjsonServers` / a working sibling project's settings |
| 28/09/2026 | Blanket-killed every Node process on the machine (`taskkill /IM node.exe`) to free one busy directory instead of targeting the one PID |
| 30/09/2026 | Wrapped `Switch` in an extra `<div dir="ltr">` instead of passing `dir` on the component itself, which it already supports |
| 09/10/2026 | Typed a follow-on commit of a feature as `feat`; it is `rfc`, and the version bump follows the type |
| 13/10/2026 | Suggested raising the `max-lines` limit to clear warnings; the limit stays at 150 and the fix is to split the component |

## Code Placement — [[corrections/code-placement]]
Where new constants/config values belong.

| Date | Entry |
|---|---|
| 23/09/2026 | Tunable delays go in `src/config/timings.ts`, not `src/constants/time.ts` (which is unit conversions only) |
| 23/09/2026 | Durations must use `*InMs` constants, not magic numbers, even when the surrounding file doesn't |
| 02/11/2026 | Check SHARED_COMPONENTS.md and use BaseDialog, never raw ui/dialog |

## Chart No-Data Regions — [[corrections/chart-no-data-regions]]
Reimplementing a dropped fix from scratch instead of restoring the original commit.

| Date | Entry |
|---|---|
| 27/09/2026 | Before reimplementing a "this used to work" fix, `git log --all -S "<symbol>"` to find and restore the original commit instead of re-deriving boundary logic from scratch |

## Optimistic Updates — [[corrections/optimistic-updates]]
Auto-recorded corrections.

| Date | Entry |
|---|---|
| 02/11/2026 | Use an optimistic update, not a saving status label |

## Dev Workflow — [[corrections/dev-workflow]]
Releases, deploys and tooling that only runs on the owner's machine.

| Date | Entry |
|---|---|
| 30/11/2026 | A held release needs a manual Deploy re-run; `ship-ok` alone does not deploy |
| 30/11/2026 | graphify is local-only; do not run `graphify update` in cloud sessions |
| 10/12/2026 | Merge and cherry-pick in my own worktree, not a shared one |
| 10/12/2026 | Add the ship-ok label yourself in interactive sessions without asking |
| 10/12/2026 | Asked Bar for ship-ok instead of adding it myself |
| 13/12/2026 | Add ship-ok without asking in interactive sessions |

## Deployment — [[corrections/deployment]]
Auto-recorded corrections.

| Date | Entry |
|---|---|
| 14/12/2026 | Blocked migration: hand over the script immediately |

## Ai And Rag — [[corrections/ai-and-rag]]
Auto-recorded corrections.

| Date | Entry |
|---|---|
| 03/12/2026 | RAG decision was Bedrock, not Titan specifically |
| 03/12/2026 | RAG evaluation runs fully automatically, no manual review by Bar |
| 09/12/2026 | Remove every leftover when a model or provider leaves prod |

## Workflow — [[corrections/workflow]]
Auto-recorded corrections.

| Date | Entry |
|---|---|
| 06/12/2026 | Run only the tests related to the change |
| 17/12/2026 | Collector drafts on Sonnet, Duet reviews on Opus |

## Guest Mode — [[corrections/guest-mode]]
Auto-recorded corrections.

| Date | Entry |
|---|---|
| 06/12/2026 | Guest insights use the same pipeline as signed-in users |

## Agent Models — [[corrections/agent-models]]
Auto-recorded corrections.

| Date | Entry |
|---|---|
| 17/12/2026 | Collector writes drafts on Sonnet; Duet reviews them on Opus |

## Git Workflow — [[corrections/git-workflow]]
Auto-recorded corrections.

| Date | Entry |
|---|---|
| 20/12/2026 | Never push --tags when local tags belong to other sessions' commits |

## Copy — [[corrections/copy]]
Auto-recorded corrections.

| Date | Entry |
|---|---|
| 30/12/2026 | Hebrew: don't repeat the noun inside a parenthesis |

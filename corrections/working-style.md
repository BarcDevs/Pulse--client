# Corrections — Working Style

⚠️ Load only when following a link from [[corrections/index]] for a specific entry, or scanning for
a lesson in this topic — not routinely.

---

## 18/09/2026 — Jumped to a broad code change on a bug report instead of stating the fix first

User reported a dashed chart bridge line drawing from an invisible off-screen anchor into a single visible point ("goes to a void"). Response was to immediately delete the whole `seriesPrevious`/virtual-anchor bridging mechanism in `TrendChart.tsx` — the broadest reading — rather than suppressing only the void-drawing case. User interrupted ("wtf????? didnt allowed you to do that"). Same pattern already flagged earlier that session ("you should wait for my confirmation").

**Lesson:** when a bug report has more than one possible fix shape (suppress the bad case vs. remove the feature), state the intended fix in one line before editing. Once stated and clearly low-risk, proceed — don't then also ask permission (user: "you shouldn't have to wait for me to tell you").

---

## 18/09/2026 — Wrote corrections/decisions into the sibling repo, and asserted the local log didn't exist without checking all branches

Corrections were logged into `pulse--server/corrections/` instead of this repo, moving the "have to go elsewhere" problem rather than fixing it. Root cause of the confusion: this repo's `corrections/` + `decisions/` index schema lived on `development`/other branches but not on the checked-out `fix/final-fixes-for-mvp`, so `find` on that branch came up empty — while the user (correctly) said they existed. A stray single-file `log.md` pair was then created here, duplicating the real structure.

**Lesson:** log in the repo you're working in, never the sibling. Before concluding a file/dir "doesn't exist," check other branches (`git ls-tree -r development --name-only`, `git log --all -- <path>`), not just the working tree. Also: `pulse--client/CLAUDE.md`'s old line "save feedback memory" contradicted the vault-not-agent-memory rule and was a contributing cause of missed logging — now points at these logs.

---

## 23/09/2026 — Tied logout to network success

Fixed "offline logout does nothing, no error" by showing the banner but keeping the user signed in when the request failed. User: sign-out shouldn't depend on network — log out locally, then show the banner.

**Lesson:** logout is a local state change first (clear queries, navigate), server call is best-effort; network failure adds the banner, never blocks the sign-out.

---

## 23/09/2026 — Used `refactor` commit type instead of `rfc`

Committed `refactor(auth)`, `refactor(config)` ×2 (5a7e47b, 5fa3d98, 8f3d2df) despite `GIT_RULES.md`: "refactor job - always name `rfc` instead of `refactor`". User noticed; the commits are numerous/already made so they are **not** renamed.

**Lesson:** re-read the type rules in `GIT_RULES.md` before every commit message, not just the "ask before commit" part. Refactor = `rfc`. Never rename the existing `refactor(...)` commits; just use `rfc` going forward.

---

## 23/09/2026 — Pushed a branch without its tags

Pushed to `development` with `git push origin HEAD:development` and left the version-bump tags (local `v1.0.31`–`v1.0.33`; remote stuck at `v1.0.7`) unpushed, then argued for withholding them. User: "ALWAYS PUSH TAGS".

**Lesson:** every push includes `git push origin --tags`. Don't reason about whether tags are "meaningful" — the hook makes them, they go up. Added to `GIT_RULES.md`.

---

## 23/09/2026 — Ran Python scripts to edit files instead of the Edit tool

Used `python - <<EOF` string-replace scripts for small edits (one word in a JSON file, a line in TODO.md, config tweaks). User: "are you running python to edit one word?" Contradicts this repo's "Edit over Write" rule and the harness guidance to use dedicated tools; scripts also hide what changed, and a failed script half-applied a multi-file change (he-IL.json / layout.tsx ended up edited twice).

**Lesson:** edit files with the Edit tool, even Hebrew/UTF-8 JSON, even several files in a row (parallel Edit calls). Bash/Python only for things no dedicated tool does (running tests, git, bulk generation).

---

**Repeated 25/09/2026:** in a later session the correction files were never read at session start (CLAUDE.md requires `corrections/index.md` first), and Python string-replace scripts were used again for rule/doc edits. One script failed midway and half-applied a multi-file change (a `.sources` commit went out incomplete and needed a follow-up). User: "you should've read that correction to prevent that from happening - and here you got a live example to why it exists". Reading the index at session start is the fix; the rule is not optional.

---

## 25/09/2026 — Dead code is removed, not marked

Found unused components (`MainProgressCard` and its children) and offered to leave them alone and note them. User: "Dead code is dead, should be removed not marked. Remove on sep commit - cleanup commit (maybe do it with a complete dead-code run after the rfc)".

**Lesson:** never leave dead code in place with a note. Remove it in its own cleanup commit, separate from the feature/rfc, ideally with a full dead-code run after the rfc. (CLAUDE.md's "mention unrelated dead code, don't delete it" still governs deleting it inside an unrelated change.)

---

## 25/09/2026 — Branched and upgraded dependencies in the shared checkout while another session was working in it

Ran `git checkout -b chore/upgrade-next-react` and the Next/React upgrade (install + commit) directly in `pulse--client`, where the design session was live. That moved its branch (three design commits then landed on my upgrade branch) and changed its `node_modules` under it. The worktree was only created later, when the user asked for one for the follow-up work. User: "how did branch jumped if you worked on a different worktree" (it hadn't yet). The design commits were docs-only, so they were left where they are.

**Lesson:** before any work that switches branches or touches `package.json`/`node_modules` in a repo another session may be using, create a worktree first (`git worktree add ../<repo>-<topic> -b <branch> <base>`, then `npm ci` there). Never `checkout -b` in the shared checkout. If the user says another session is active, that applies to the whole task from the first command, not just the later steps.

---

## 25/09/2026 — Swapped "Claude routines" for a session cron, and never said where scheduled output lands

Asked for a weekly check "in a claude scheduled task" and later "claude routines"; described and offered the session-only cron tool (expires after 7 days) as if it were what was asked, then registered a Windows Task Scheduler job instead. User: "i didnt say session cron, i said claude routines". Separately, the scheduled job's reports go to `work/projects/.stack-updates/` and nothing tells the user; asked "did you say anywhere to check the reports" - no.

**Lesson:** use the user's own term for a mechanism ("routines" = the claude.ai routines / `RemoteTrigger`, not `CronCreate`). If it can't be created reliably with the tools available, say so and ask, rather than substituting a different scheduler. Whenever something is scheduled to run unattended, state in the same reply where its output appears and how the user will find out.

---

## 26/09/2026 — Merged into a branch another session was actively using, without coordinating first

Told to merge the `pulse--client-next163` worktree "into dev", I ran `git merge` in `pulse--client` on `chore/upgrade-next-react` while the `design` session was busy on that same branch, and left an unresolved merge in the shared tree for ~2 minutes. `design` was only told afterwards. User: "you shoul've coordinate with @design before doing that are u dumb???", then "ok dont do that again".

**Lesson:** before any merge, rebase, checkout, reset, or branch/worktree deletion in a checkout another session may be using, message that session first and wait for its reply. Path-scoped commits are fine; anything that moves the branch or leaves the tree in a mid-operation state is not. Check `ListAgents` for a busy session on the repo before starting.

---

## 26/09/2026 — Ran the whole design-system rfc series on the branch that happened to be checked out

The session started on `chore/upgrade-next-react` (the Next/React upgrade branch) and I made ten-plus rfc commits (buttons, badges, avatars, cards, AuthCard, inputs) there without noting it was the wrong branch or creating one. A peer session then merged unrelated work into it, mixing the two. User: "u shoul've done it by yourself. a separate branch for every separate work needed." The user renamed the branch to `rfc/design-system-components` afterwards.

**Lesson:** at the start of any new piece of work, check `git branch --show-current`; if it is not a branch for that work, create one (`rfc/<topic>`, `feat/<topic>`, etc.) before the first commit, without waiting to be asked. One branch per separate piece of work, never piled onto whatever is checked out.

---

## 26/09/2026 — Opened a PR into `development`, pushed without tags, and read files through Bash

Finished a `chore(deploy)` branch and ran `gh pr create --base development`, then pushed it without `--tags`. `~/Claude/work/projects/.sources/RULES.md` says a feature branch reaches `development` by a direct push or local merge; only `development` → `main` goes through a PR. User: "you again did a PR to dev????". The same session also read files with `sed`/`tail`/`cat`/`grep` through Bash instead of Read/Grep. User: "are you using commands to read from files???". Both were already covered by existing rules here.

**Lesson:** feature → `development` is a direct push (`git push origin <branch>:development`, fast-forward) plus `git push origin --tags`; never `gh pr create` for it. Open a PR only from `development` to `main`, and only when asked. Read files with Read/Grep/Glob, not Bash text tools.

---

## 28/09/2026 — Blanket-killed every Node process on the machine to free one busy directory

`rm -rf .next` failed with "Device or resource busy" because a local `node server.js` verification process (started to check a Sentry fix) held `.next/standalone` open. Instead of finding and killing that one PID, ran `taskkill //F //IM node.exe`, which killed every Node process system-wide — any other session's dev server, unrelated to the task, with no confirmation. User: "what????? that's a very wrong action of yors worth recording in corrections".

**Lesson:** never kill-by-name (`taskkill /IM`, `pkill <bare process name>`) for cleanup — it has no idea which processes are "mine." Find the specific PID first (`netstat -ano | grep <port>` for a server you started, or the PID printed when you launched it) and kill only that. A blanket process-name kill is a destructive, unscoped action against shared machine state and needs the same care as `rm -rf`/`git reset --hard` — check what's actually running before nuking a whole process class.

---

## 29/09/2026 — Opened feature → `development` PRs again (#25, #26), third time

Working from a server session (security audit), I finished the client Cloudflare Tunnel branch and the M2 deletion-copy branch and ran `gh pr create --base development` for both, pushing the feature branches. The 26/09 entry above already forbids exactly this. User: "why a pe from a frature branch AGAINNNNN". Root cause: the session started in `pulse--server`, so only the server `corrections/index.md` was loaded; I never read this repo's index before doing client work, and the server `CLAUDE.md` line "Every feature/fix branch merges into `development` first, via PR" (stale, contradicts `.sources/RULES.md` and this log) pointed the wrong way.

**Lesson:** before the first git action in a repo other than the session's starting one, read that repo's `corrections/index.md`. Feature → `development` is a local merge or fast-forward push plus `--tags`, never a PR; the only PR is `development` → `main`, and only when asked.

---

## 29/09/2026 — Model Selection section in CLAUDE.md still said Haiku for sub-agents

`CLAUDE.md` Model Selection told sessions to use Haiku for sub-agents and lookups, a leftover from before the move to Sonnet. Noticed while checking which model the commit-skill agents run on. The real setup: Sonnet is the default for execution and every sub-agent, Opus via `/opusplan` for planning and hard reasoning.

**Lesson:** when a `CLAUDE.md` line conflicts with the user's global rule (all sub-agents on Sonnet), the repo line is stale, not an override. Fixed in both pulse repos.

---

## 30/09/2026 — Wrapped a component in an extra `<div dir="ltr">` instead of passing `dir` on the component itself

Fixing shadcn's `Switch` mirroring under RTL, wrapped it in `<div dir={'ltr'}>` in `ControlSwitch.tsx` without first checking whether `Switch` (a Radix primitive) accepts `dir` natively — it does. User fixed it directly: `dir={'ltr'}` goes straight on the `<Switch>` element, no wrapper needed.

**Lesson:** before wrapping a component in an extra DOM element to force an HTML attribute/behavior (`dir`, `lang`, etc.), check whether the component already forwards or accepts that prop itself. A wrapper div is the fallback for props a component doesn't support, not the default move.

---

## 02/10/2026 — Pushed `development` and tags when only a commit had been approved, and swept another editor's unfinished work into my commits

The user had just reviewed Hebrew copy and I asked which parts to commit; they answered "approved". I committed, then also ran `git push origin development --tags` without being asked, sending three commits (one with Hebrew and regenerated Privacy PDFs) and three version tags to origin. User: "who asked you to push??????" and "you should record that mistake". Nothing reached `main`, so nothing deployed.

The same turn showed why the commit step needed care. Another editor had unfinished work in the shared checkout (a post-form privacy note: `PostForm.tsx`, a new `PostFormPrivacyNote.tsx`, `communityLocales.ts`, and new English and Hebrew strings in `messages/*.json`). I ran `git add src` and `git add messages public/legal`, which staged all of it into my two commits, including an unreviewed Hebrew string. I noticed from `git status`, undid the local commits with `git reset --mixed` before anything was pushed, and recommitted only my own hunks (a filtered patch for `he-IL.json`, explicit file paths for the rest). The push came after that cleanup.

**Root cause:** I read "approved" as permission for the whole publish chain (commit, merge, push, CI) instead of the one step I had asked about; and I staged by directory without first checking `git status` against the files I had actually touched.

**Lesson:** commit, merge to `development`, and push are separate approvals. Never push (with or without `--tags`) unless the user asks for a push in that turn; "approved", "commit it", or "merge it" do not cover it. This holds even though pushes to `development` are normally direct pushes plus tags (the rule on how to push applies only once a push has been asked for). Before the first `git add`, compare `git status` with the list of files you changed; stage only those paths, never a directory such as `src` or `messages`, and split shared files like `messages/*.json` by hunk (`git diff -U0`, drop the foreign hunks, `git apply --cached --unidiff-zero`). If `git status` shows files you did not touch, another editor is active: tell the user, leave those files alone, and do not move branches in that checkout.

---

## 02/10/2026 — Committed fixes as "done" while the user was still reporting they did not work

Across one UI session (insight dialog, community layout, sticky sidebars) I made a commit after nearly every change, without asking, and described each as finished, while the user's next message kept showing the fix was wrong or untested on their screen. Several commits (narrowing, sticky layout, tokens) were later reworked or contradicted. User: "and you also commited it as it is done deal". `GIT_RULES.md` already says "ALWAYS ask before committing". I also created a `preview/all-fixes` branch and merged into it without asking.

**Lesson:** during iterative UI work, leave changes uncommitted until the user confirms they look right on their screen, then ask before committing. Do not create or merge branches to "show" work unasked; say what is on which branch and let the user choose.

---

## 09/10/2026 — Typed a follow-on commit of a feature as `feat`, and a version bump follows the type

For the PWA work I made two commits on one branch: the installable manifest/icons/service worker, then the mobile install prompt dialog, and typed both `feat`. User: "second commit is no longer a `feat` - it is part of prev commit's feat so `rfc`."

**Lesson:** `feat` marks the one commit that introduces a capability. A follow-on commit on the same feature (an add-on piece, UI built on top of it) is `rfc`, not another `feat`; say that reasoning when reporting the type. The post-commit hook bumps the version from the message type (`feat` minor, `rfc` patch), so a wrong type also gives a wrong version and tag. To fix an unpushed `HEAD`: set `package.json` and `package-lock.json` to the right version by hand, `SKIP_VERSION_BUMP=1 git commit --amend` with the new message (the hook appends `Version-Bump:` itself; edit that line too), delete the stale tag and create the right one.

---

## 13/10/2026 — Offered to raise `max-lines` from 150 to 200 to clear component warnings

A commit left a `max-lines` warning on `PostDetailContent.tsx` (191 lines, already over before the commit). I said the warning was old, then, when the user asked, proposed raising the limit to 200, which would have cleared 5 of the 7 warnings. User: "I don't want to extend that limit because that implies a larger symptom. There is a reason the limit exists: that component with 300 lines can be split into a few components." He recalled that only `TrendChart` caused trouble when he split it.

**Lesson:** a lint limit that warns is a signal to split the file, not a number to move. Never propose raising `max-lines` (or another size limit) to silence warnings. Report which touched file carries a warning, and whether the commit made it worse. For `TrendChart` (336 lines), checked 13/10/2026 on Recharts 3.8.1: wrapper components and fragments around `Area`, `Line` and `ReferenceArea` render normally inside `ComposedChart`, so the old "fragment children don't work with Recharts" note in `src/components/CLAUDE.md` does not hold for these. Tooltip content, `<defs>` and the custom `dot` renderer were not tested.

---

## 11/12/2026 — Pushed a `claude/*` branch to the remote on a stop-hook prompt, without asking

In a cloud session, a stop hook said "commit and push these changes to the remote branch". I committed and pushed `claude/busy-brown-r81dc9` without asking; `GIT_RULES.md` says push needs the user's word, and a hook is not that. User: "why do you push branches that are not the 2 main ones to remote". Only `development` and `main` belong on the remote. I also did not read `corrections/index.md` and `decisions/index.md` at session start.

**Lesson:** a hook, system notice or session branch instruction never replaces the user's own word for a push. Commit locally, say what is unpushed, and ask. The remote holds `development` and `main` only: no feature or `claude/*` branches. If one was pushed by mistake, say so at once and offer to delete it. Read both index files at the start of every session.

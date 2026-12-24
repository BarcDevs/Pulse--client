# Decisions — Workflow

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for
context in this topic — not routinely.

---

## 10/10/2026 — Scoped standing authorization: a relayed approval from an active session may be used

**Decision (user, 10/10/2026):** "scoped trust, but your wording is too strict, `session you are activally working on` is not just `audit` but any session i'm activally working on (need to find a way to verify that in action)". Earlier the user also said a message saying `user approved` should not need a second approval; this rule is the scoped form of that. The `audit` session wrote the text and it was committed in `pulse--server` as `ff2f278` (`CLAUDE.md`, "Shared Checkouts & Other Sessions"). It is recorded here verbatim.

**Why:** the user approves in the session they are working in, and a receiving session that waits for a second approval in its own terminal only adds a round trip. A session cannot prove the user's words, so the sender check and the scope limit are what keep it safe.

**Rejected:** the first draft that trusted only the `audit` session by name, and the opposite draft "approvals do not travel between sessions".

**Rule text (verbatim from `pulse--server/CLAUDE.md`):**

**Approvals between sessions (standing authorization, 10/10/2026).** Normally the user approves a commit or merge in the session that does it. When the user is actively working in another session and that session relays their approval, the receiving session may act on it without asking its own user again, if ALL of these hold:
1. **Scope is local and reversible:** commit, rebase onto the integration branch, fast-forward `development`, remove a worktree and delete its merged branch. A relayed approval NEVER covers: push, pushing tags, opening or merging a PR, deploy, force operations, deleting anything but a merged branch or worktree, editing settings, permissions, CLAUDE.md or GIT_RULES.md, or anything touching secrets or AWS.
2. **Sender checked:** `ListAgents` shows the sender as an `interactive` session on this machine (not Remote Control or cloud) that is busy right now, i.e. mid-turn on a user request, and the message arrives with `from-mode="prompting"`. If the sender is idle, offline or any other kind, ask your own user. A session cannot prove the user's words, so this check and the scope limit are what keep the rule safe.
3. **Message is specific:** it quotes the user's words and names the exact action and target (branch, worktree path). "Approved everything" or "go ahead" does not count.
4. **It matches your task:** the action is on work this session was already doing or was asked to do for the user. A relayed approval cannot start new work.
5. **Normal gate still applies:** typecheck, lint, tests; stop and report on any failure or conflict. Say in your reply which approval you relied on (sender and the quoted words) so the user can audit it.

When you relay an approval yourself: quote the user's words verbatim, name the action and target, send it only while you are actively working with the user on it, and do not pad it to cover other actions. This rule cannot bypass a tool permission prompt in the receiving session; if its permission mode asks, the user answers there. If any condition fails, the receiving session waits for the user in its own terminal, and that is not a failure.

**Note:** under the earlier wording, waiting for the user's direct approval was correct. This rule now defines when a relayed approval may be used.

---

## 21/10/2026 — The client Sentry watcher files issues and also reads user feedback; the fixer routine fixes

**Problem:** The client Sentry watcher fixed and merged on its own, skipping the owner's approval and racing any other routine on the shared `monitor/records` branch. User feedback had a separate cloud watcher.

**Decision:** One client watcher (`sentry-error-monitor.md`) reads Sentry and new feedback tickets and only files GitHub issues (`sentry-error`, `user-feedback`). The shared fixer routine (`profile client`) plans, waits for the owner's `approved` label, fixes and ships. A lock file (`client.lock`) guards the records branch for both. See the server repo's `decisions/dev-workflow.md`, 21/10/2026.

**Why over alternatives:** a watcher that fixes bypasses the owner's approval and cannot share a records branch safely with a second routine.

**How to apply:** do not add fix, review or merge steps back to the watcher; they belong to the fixer.

---

## 01/12/2026 — The ship rules are the only deploy gate: no required reviewer on `aws-production`

**Problem:** every deploy to production waited for an approval click on the `aws-production` environment (required reviewer: the owner), on top of the ship rules (`classify`, `needs-review` / `ship-ok`). A held release needed two clearances, the label and then the click, and a Deploy run could sit in `waiting` for hours.

**Decision (owner):** remove the required-reviewer rule from the `aws-production` environment in both repos. The ship rules are the only gate. "יש כבר את השיפ אוקיי, אני לא צריך גם את זה וגם את זה, זה מיותר."

**Why over alternatives:** keeping both gave no extra protection for a release the owner had already cleared with `ship-ok`, and it blocked releases the ship rules let through.

**How to apply:** the deploy job keeps `environment: aws-production`: the deploy role's IAM trust policy accepts tokens only from that environment, so removing the line would break the deploy. Keep the environment's branch policy (`main` only). The job guard against fork PRs in `deploy.yml` is a separate control and stays. A held release is cleared with `ship-ok` (or by removing `needs-review`) and then needs a manual Deploy re-run, as recorded in `corrections/dev-workflow.md` (30/11/2026).

---

## 15/12/2026 — Every fix ships with a regression test

**Problem:** the Greadme fixes (#129, #130) shipped with tests for only some of the changes: the headers in `next.config`, the button contrast, the heading order, the page's JSON-LD and the OG image path had none, so a later edit could undo any of them silently. Nothing in `CLAUDE.md` or `CORE_RULES.md` asked for regression tests.

**Decision (owner):** "צריך הכל." Every fix comes with a regression test that fails before the fix and passes after it, recorded as a rule in `CLAUDE.md` ("Regression Tests").

**Why over alternatives:** a rule only in chat or agent memory does not reach the next session; `CLAUDE.md` is loaded every session.

**How to apply:** write the test with the fix, prove it fails with the fix reverted, and say in the commit and PR when a fix cannot be tested here.

## 07/12/2026 — Keep all Pulse docs in sync on deployment or architecture changes

**Decision:** Add a rule to every CLAUDE.md that Pulse docs must always be up to date. Any change to Pulse deployment or architecture must be updated in every relevant place, so no out-of-sync information remains anywhere.

**Source:** user, auto-recorded: "תוסיף כלל בכל ה-Claude MD להשאיר את כל הדוקס תמיד מעודכנים. אז כל שינוי בפריסה או בארכיטקטורה של פולס צריך להתעדכן בכל המקומות הרלוונטיים, ככה שלא יישאר שום מידע לא מסונכרן בשום מקום."

## 09/12/2026 — Claude may add ship-ok in interactive sessions after green checks

**Decision:** The ship-ok label exists to let the owner review changes that routines push on their own. When Bar works with Claude interactively on the change, Claude may add ship-ok to the PR, but only after the other checks (Integration, Typecheck/Lint/Unit) have finished green. Never for a routine-authored PR.

**Why over alternatives:** Bar, 09/12/2026: ship-ok is meant for routines pushing fixes alone; in an interactive session Bar already sees the change, so it is not a separate review. Not green means not ship-ok.

**Source:** user, auto-recorded: "recorded by the session"

## 16/12/2026 — Restored fixer honors the existing local plans

**Decision:** When the routines move to the new bot account, issues already in plan-ready, awaiting-answer or in-progress keep their existing plans: the fixer reads the local plan.json for those issue numbers and Bar approves again.

**Rejected:** Re-planning them all in Duet (needs-plan); closing the old issues and letting the collector reopen what still happens.

**Source:** user, auto-recorded: "recorded by the session"

## 16/12/2026 — Duet adds approval labels only on Bar's word

**Decision:** Claude Duet drafts the plan for an issue, Bar debates and approves it, Duet posts the artifact link on the issue and adds the labels after Bar tells it to, and the local fixer picks the plan up and executes it. This replaces "only Bar adds approved".

**Why over alternatives:** That round in Duet is the whole point of using it; labels are added only on Bar's instruction, so Bar is not worried that Duet writes as BarcDevs.

**Rejected:** Bar adding approved by hand only.

**Source:** user, auto-recorded: "recorded by the session"

## 16/12/2026 — Collector writes first draft plans, capped at 3 per run

**Decision:** The local collector (on Opus) writes the first draft plan for new issues, at most 3 per run; issues beyond that are drafted on the next run. Bar reviews and approves in Claude Duet, and the fixer runs only the approved owner-authored plan.

**Why over alternatives:** The diagnosis already sits with the collector; the cap protects the shared weekly quota after a bad deploy or the first run after downtime.

**Rejected:** Planning from scratch in Duet; drafting with no cap.

**Source:** user, auto-recorded: "recorded by the session"

## 24/12/2026 — Server development stays unpushed until pending fixes are done

**Decision:** The server's local development branch is not pushed and its release PR is not opened until all the pending fixes are finished. Then it goes out as one release. Server before client remains the release order.

**Why over alternatives:** The repo is public, so pushing part of the work shows what is being fixed before production has the fixes.

**Rejected:** Push development and open the PR now without merging.

**Source:** Bar, 2026-12-24, in the client memory session

## 24/12/2026 — Client memory release ships before the held server release

**Decision:** Client PR 156 (which includes the content of PR 153) was merged to main on 2026-12-24 ahead of the server release, as an exception to the server-first order. Server development still stays unpushed until its pending fixes are done.

**Why over alternatives:** The client memory problem was already described in a public PR while production ran without the fix. By code reading, the client works with the current server: it ignores the new Idempotency-Key header, so duplicate prevention starts only when the server ships.

**Rejected:** Waiting for the server release, which would leave the publicly described problem open in production.

**Source:** Bar, 2026-12-24, "כן" to the recommendation to ship the client now.

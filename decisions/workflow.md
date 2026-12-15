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

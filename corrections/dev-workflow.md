# Corrections — Dev Workflow

⚠️ Load only when following a link from [[corrections/index]] for a specific entry, or scanning for
a lesson in this topic — not routinely.

---

## 30/11/2026 — A held release needs a manual Deploy re-run; `ship-ok` alone does not deploy

**Correct fact:** Claude merged the server's release PR (migration, schema, routes) to `main` without the fixer, so it had no `needs-review` label and the merge was not blocked. The Deploy workflow's `classify` job then held the release and skipped the rollout. Adding `ship-ok` afterwards does nothing by itself: Deploy only starts from a finished CI run on `main` (`workflow_run`) or `workflow_dispatch`, never from a label. The owner had to re-run the Deploy workflow by hand. In the normal flow the fixer labels a sensitive PR `needs-review`, `Held release check` blocks its merge, the owner clears it, and only then does the merge deploy by itself.

**Lesson:** before merging a PR that touches held areas (migrations and schema, routes, auth, config, the deploy path, the lockfile; see the server's `docs/DEPLOYMENT.md`), tell the user it will be held and ask them to clear it first; if it is merged held anyway, say upfront that clearing needs a manual Deploy re-run and give the run link. Do not describe `ship-ok` as the whole step. A green Deploy run is not proof of a rollout: check that the `Build, push, and roll out` job ran and that `Verify live` passed.

**Source:** user: "אני צריך גם להריץ את הדפלוי ידנית? ... אם הדפלוי חסום אני צריך להריץ אותו בנוסף ל-ship-ok", then asked to record it as a correction in both repos.

---

## 30/11/2026 — graphify is local-only; do not run `graphify update` in cloud sessions

**Correct fact:** `CLAUDE.md` says to run `graphify update .` after changing code, but the graph lives on the owner's machine. In a cloud session (Claude Code on the web) it is not run.

**Lesson:** skip the post-change graphify step when the session runs in the cloud; mention it only if asked. Do not list it as an open item.

**Source:** user: "גרפיפיי זה עניין לוקאלי זה לא אמור להתבצע על הענן".

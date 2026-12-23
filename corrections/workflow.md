# Corrections — Workflow

⚠️ Load only when following a link from [[corrections/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 06/12/2026 — Run only the tests related to the change

**Correct fact:** Do not run the whole unit suite (about 2700 tests) on every change. Run only the tests that touch the changed files (jest --findRelatedTests or the named files). Run the full suite only before a merge when it is really needed.

**Lesson:** Bar: 90% of the 2700 tests are irrelevant to a forum or RAG change, and the load likely caused the integration timeouts I saw.

**Source:** user, auto-recorded: "recorded by the session"

## 17/12/2026 — Collector drafts on Sonnet, Duet reviews on Opus

**Correct fact:** The collector writes the first draft plans on Sonnet, not Opus. Claude Duet reviews them with Opus, then Bar approves.

**Lesson:** Claude misread the earlier message: the Opus mentioned there is Duet's, not the collector's.

**Source:** user, auto-recorded: "recorded by the session"

# Review Suggestions Log

Non-blocking findings from review agents that were not fixed in the change they were found in. Nothing
here blocked a merge; the log exists so a later focused pass can fix them in one go. Rule: `CLAUDE.md`
§ "Review Suggestions Log".

- Newest row at the bottom. One row per finding, short summary only (no exploit paths, secrets or log data).
- Severity as the review agent reported it: `LOW`, `MEDIUM`, `INFO`. HIGH/CRITICAL never land here.
- Status: `open` until fixed, then `done (<commit hash>)`. Keep done rows; they show what was handled.

| Date | Severity | File | Suggestion | Found in | Status |
|---|---|---|---|---|---|
| 31/12/2026 | INFO | src/context/AuthProvider.tsx | Match protected routes on a path boundary, like isProtectedHref does | security-scanner, single check-in page | open |
| 31/12/2026 | LOW | e2e/real/helpers.ts | Signup helper waits for a button that is gone after the redirect to login; wait for the login URL | real-server run, single check-in page | open |
| 31/12/2026 | LOW | e2e/real/profile.spec.ts | Save button stays disabled, the test fails on development too | real-server run, single check-in page | open |

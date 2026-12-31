# Decisions — Routing

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for
context in this topic — not routinely.

---

## 31/12/2026 — /check-in/new is the only check-in page

**Problem:** the server PRD names `/check-in/new`, while the app had two check-in pages, `/check-in` and `/daily-checkin`, and linked to both.

**Decision (owner):** the code follows the PRD, the PRD is not edited. `/check-in/new` renders `CheckInPageContent` (with the old `/check-in` heading and submitted message), the two old addresses redirect to it temporarily (`next.config.ts`), and every link uses `ROUTES.CHECK_IN_NEW`. Signed-out visitors stay blocked through the `/check-in` entry in `protectedRoutes`.

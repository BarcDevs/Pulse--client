# Decisions — Analytics

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 14/12/2026 — Referral dashboard hides test and check sources

**Decision:** The referral dashboard filters out test sources, those named with "test" or "check" (selftest, deploy-check, guest-check), so they do not pollute the funnel numbers.

**Why over alternatives:** These sources are created by our own smoke and verification runs.

**Source:** user, auto-recorded: "recorded by the session"

## 14/12/2026 — Guest screens: no banner, sample week behind today's point

**Decision:** The guest check-in drops the top guest-mode banner and promises an instant reflection; the result chart shows today's point with a greyed, labelled sample week and one save button. Replaces the earlier "not now" on first-screen copy changes (2026-12-14).

**Why over alternatives:** A single point on an empty chart gives no reason to save; showing what tomorrow adds should raise signup from the guest screen.

**Source:** user, auto-recorded: "recorded by the session"

## 14/12/2026 — Guest save dialog never opens by itself

**Decision:** The 5.5s auto popup on the guest result screen is removed; the save dialog opens only from the save button or the guest check-in cap. The button reads "שמור את המעקב", without "in one tap". The saveDialog funnel step now means the guest asked to save.

**Why over alternatives:** The timer covered the chart before an older user could read it, and "one tap" was untrue because terms must be accepted first.

**Source:** user, auto-recorded: "recorded by the session"

## 30/12/2026 — /start funnel counts anonymous events for every guest

**Decision:** The `/start` steps (formShown, sliderMoved, submitted, submitFailed) are stored as anonymous rows (type, link label, time, no user id) in `StartFunnelEvent`, sent through POST /referral/events once per page load, and shown on /admin/funnel as totals without test and check sources.

**Why over alternatives:** The existing referral steps are stored on UserReferral, so they only count visitors who came through a link; every guest who reaches /start must be counted.

**Rejected:** Marking steps on UserReferral (misses direct visitors); storing a user or visitor id (not needed for totals).

**Source:** Session task from Bar's UX report comment, 2026-12-30; design chosen by Claude.

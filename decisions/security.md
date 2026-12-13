# Decisions — Security

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 13/12/2026 — Server asks Launch Mailer before storing a launch code

**Decision:** pulse--server stores an `lm` code (open, guest, registration) only after GET https://launch.bardevs.com/api/funnel-codes/<code> answers issued true, using LAUNCH_FUNNEL_SECRET. Any other answer than an explicit yes or no counts as a failure: nothing is stored and the cookie is kept.

**Why over alternatives:** The open endpoint and the launch cookie are under the visitor's control, so made-up codes could be stored (Dizzy Security finding). Asking the issuer keeps links already sent working.

**Rejected:** HMAC-signed codes (Codex preferred it: no runtime dependency, but links already sent would stop counting or need an open grace period); filtering only in Launch Mailer (leaves junk rows in Pulse).

**Source:** user, auto-recorded: "recorded by the session"

# Decisions — Guest Mode

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 06/12/2026 — Guest English deferred; plan to carry language with check-in

**Decision:** Guest mode stays Hebrew-only for now (99% of visitors are Israeli). When English is added to guest mode, the guest's language travels with the check-in so the insight returns in English, the UI language is kept in localStorage until signup, and on signup the language carries over to the new user's profile.

**Why over alternatives:** Guest insights are written in the profile language (default he) and the guest-create call sends no language; a UI-only switch would show a Hebrew insight inside an English screen.

**Source:** Bar, 2026-12-06, guest-mode text session

## 06/12/2026 — Guest sees real personal support, not generic, on hard check-ins

**Decision:** A guest's hard check-in (severity high, any first check-in) gets the real personalized support message written by the AI from what they entered, replacing the generic baseline card; it does not depend on check-in history. A fixed, owner-approved hotline block is appended after the AI text, chosen by the user's timezone (Israel or abroad) and language (Hebrew or English, two variants each). Numbers come from the chat service's crisis resources, never invented by the model.

**Why over alternatives:** The guest result is the preview of the real app; a generic card makes users think it is hollow and they do not sign up. A model can alter or invent a digit, so the numbers are appended from a fixed list.

**Rejected:** Two separate cards (tone clash, double AI cost); one merged prompt (safety text inside AI output); a fixed canned support text instead of AI (feels generic, hurts signup).

**Source:** Bar, 2026-12-06, guest-mode text session; Opus review recommended replace-on-high

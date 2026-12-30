# Decisions — Guest Onboarding

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 02/11/2026 — Guest onboarding: server-side guest account, email+password at save step

**Decision:** Visitors land on a public /start check-in as a server-side guest account (cookie session), see the real chart and AI insight, then are asked for email and password to save. Upgrade converts the same user row. Guest sees only check-in then result; capped at 3 check-ins; unconverted guests deleted after 30 days.

**Why over alternatives:** Cuts first-visit friction: value shown before signup. A server guest keeps the real insight pipeline working with no data migration. The Launch Mailer lm token carries no email, so everyone gets email+password.

**Rejected:** LocalStorage plus a public stateless insight endpoint (history-based insights would not work); full app as guest (too wide, conflicts with the 30/09 sign-in-for-community decision); asking only for a password using the lm token (token has no email).

**Source:** user, auto-recorded: "recorded by the session"

## 02/11/2026 — Guest accounts live about a week, not 30 days

**Decision:** The server deletes unconverted guests once they are older than the token lifetime plus one day (8 days in production). The privacy page says guests are kept "up to a week" instead of a fixed number, and the README states the exact server rule. This supersedes the 30 days in the guest-onboarding decision.

**Why over alternatives:** The server's review pass shortened guest retention. A fixed "30 days" on the privacy page would state a longer retention than the server applies, and "up to a week" stays true if the exact lifetime shifts by a day or two.

**Rejected:** "Up to 8 days" (exact today but wrong again if the token lifetime changes); keeping "30 days" (inaccurate).

**Source:** user, auto-recorded: "recorded by the session"

## 01/12/2026 — Guest cleanup job never deletes guest or referral rows

**Decision:** The daily cleanup job must not delete expired guest accounts or their referral rows. Every user who reached guest mode, with or without a referral, stays in the table. This refines the guest-lifetime entry: a guest's access still expires after about a week, but the record is kept.

**Why over alternatives:** Future features will contact users who started but did not finish registration, with reminder emails or feedback requests.

**Source:** user, auto-recorded: "The user answered: 'היום guest שנכנס דרך לינק ולא נרשם נספר כ-guest רק עד שג'וב הניקוי היומי מוחק אותו (אחרי תפוגת הטוקן ועוד יום), והמחיקה מוחקת גם את שורת ה-referral שלו. איך לשמור שהוא הגיע ולא נרש"

## 30/12/2026 — Guest and signed-in check-in forms stay separate components

**Decision:** The guest (/start) and signed-in check-in forms remain two separate components that share ScoreSlider, useCheckInForm and the server submit layer. No merge into one component.

**Why over alternatives:** The two screens look and behave completely differently.

**Rejected:** One shared check-in component for guest and app.

**Source:** Bar, 2026-12-30, after asking why the two forms do not use the same component.

## 30/12/2026 — Guest check-in cleanup does not wait for release

**Decision:** The cleanup of useChosenScores and initialScore is done now, on a new worktree from development, instead of after the production release. Supersedes the 30/12/2026 entry "Clean up leftover guest check-in duplication after the release"; the two forms still stay separate components.

**Why over alternatives:** Having the shortened check-in on development is enough to base the cleanup on; no need to wait for main.

**Source:** user, auto-recorded: "recorded by the session"

## 30/12/2026 — Optional check-in details start folded, guests included

**Decision:** Energy, activities and the note sit in one section that always starts folded, also when today's entry already has them, in both the signed-in and guest check-in. The guest form gets the same section, so guests can add activities.

**Why over alternatives:** Opened details lose the point of a short check-in; folded details were born as a guest-mode idea.

**Rejected:** Opening the section when details were already saved; no activities for guests.

**Source:** Bar, 2026-12-30, relayed by the parent session

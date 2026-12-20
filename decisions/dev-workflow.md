# Decisions — Dev Workflow

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 17/12/2026 — Local dev server uses Docker Postgres, not Neon

**Decision:** The local development server should connect to a Postgres instance running in local Docker, not the Neon database. Neon is for staging only, since staging cannot run a local Docker container.

**Why over alternatives:** Running the local dev server against Neon keeps its compute awake all day and burns the Neon compute-hour quota.

**Source:** user, auto-recorded: "The user answered: 'איך נמשיך עם בעיית Neon?'='תבדוק איזו מגבלה נפגעה, וגם תוריד postgres בדוקר, כי אין סיבה שאנחנו נריץ את השרת הלוקאלי על neo. אם אנחנו מדברים על שרת ה-Staging, זה הגיוני כי הוא לא י"

# Decisions — Verification Process

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 06/12/2026 — Run only unit tests affected by the change, not the full suite

**Decision:** During development, run only the unit tests for code that actually changed (for example, the forum, RAG, or chat tests when those modules change), not all ~2700 unit tests on every run. This narrows the earlier correction to run the full suite before pushing. The user is also asking to avoid unnecessary test load.

**Why over alternatives:** Most of the full unit suite is unrelated to the change, and running it each time adds time and load, which the user suspects contributed to the earlier timeouts.

**Source:** user, auto-recorded: "את החיתוך עדיף לעשות לפי פסקאות, כלומר שלא יהיה לי חיתוך באמצע פסקה, באמצע הנושא. ואז כמובן יהיה את האוברלאפ כדי לקבל קונטקסט לטקסט. ושים לב שאתה לא מריץ את כל היוניט טסט של כל האפליקציה בכל ריצה, אלא"

# Decisions — Ai And Rag

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 03/12/2026 — Pulse RAG embedding model chosen by benchmark, not pre-picked

**Decision:** The Bedrock embedding model is not fixed yet. Benchmark every candidate available in eu-central-1 (Cohere Embed v4, Cohere Embed Multilingual v3, Titan Text Embeddings V2), compare the results, and pick the best, the same way the production model was chosen. Cohere v4 is included, and its inference-profile routing must be checked before any user notes are sent to it. This refines the existing entry 'RAG decision was Bedrock, not Titan specifically'.

**Why over alternatives:** The user wants a like-for-like comparison, as was done for the production model, rather than assuming a model.

**Source:** user, auto-recorded: "reply 1 > ‏‏Cohere v4 לא נכלל בטיוטה ששלחתי ל-Codex, ואוסיף אותו להשוואה. הוא זמין שם רק דרך inference profile, כך שצריך לבדוק לאן הבקשות מנותבות לפני ששולחים אליו הערות של משתמשים. אני רוצה להריץ על "

## 03/12/2026 — Pulse RAG ingestion: periodic scan by the existing worker, not a task queue

**Decision:** Post embeddings are ingested by the existing worker, which periodically scans for posts with no vector or with changed content, instead of routing ingestion through a task queue. This supersedes the earlier 18/11 decision that used the queue. The accepted trade-off is that new posts show up in semantic search after a short delay.

**Why over alternatives:** The user proposed the scan approach and chose it over the queue, accepting the delay in exchange for simpler wiring.

**Source:** user, auto-recorded: "The user answered: 'ההחלטה מ-18/11 אומרת שקליטת הפוסטים תעבור דרך תור המשימות. אני מציע במקום זה שה-worker הקיים יסרוק מדי פעם פוסטים בלי ווקטור או כאלה שהשתנו. איך לקלוט?'=', סריקה תקופתית, ותתעד את "

## 03/12/2026 — RAG post ingest by periodic sweep, not job queue

**Decision:** Forum post embeddings (pulse--server) are ingested by a periodic sweep in the existing worker that picks up posts with no vector or changed content; the same code does the backfill. Trade-off taken knowingly: a new or edited post reaches semantic search after a short delay. Replaces the job-queue ingest step of the 18/11/2026 RAG entry.

**Why over alternatives:** Avoids another queue and write-path change; a short delay is acceptable for recommendations.

**Rejected:** Ingest through the job queue: near-immediate, but needs another queue, a change in the post write path, and still a separate backfill script, with the other costs of that option.

**Source:** Bar, terminal, 2026-12-03

## 03/12/2026 — Model risk flag per forum post, phrases as backup

**Decision:** Add to the RAG plan: a model classifies each forum post once in the sweep and stores a risk flag that the recommendation filter reads; the phrase list stays as a backup.

**Why over alternatives:** The Hebrew phrase list caught only 2 of 30 held-out crisis posts.

**Rejected:** Relying on the keyword list alone.

**Source:** Bar, terminal, 2026-12-03

## 03/12/2026 — Cohere embedding agreements accepted on the AWS account

**Decision:** Bar approved accepting the AWS Marketplace agreements for cohere.embed-english-v3, embed-multilingual-v3 and embed-v4 so the evaluation can compare them with the two Titan models. Usage-based billing, no refunds.

**Why over alternatives:** Checked list prices in eu-central-1 first: Cohere $0.10 to $0.12 per million tokens, below Titan.

**Source:** Bar, terminal, 2026-12-03

## 09/12/2026 — Prod primary model: gpt-6.2-sol replaces gpt-6.1-sol

**Decision:** openaiModel default in config/default.ts is now gpt-6.2-sol; fallback gemini-3.1-flash-lite unchanged. Audit sol62 (8 reps x 11 scenarios, 3 judges): cross-vendor mean 7.39 vs 7.23 (tie), composite 88.7 vs 83.0, about half the cost per request.

**Why over alternatives:** Owner said "אז לעבור" after the audit showed no quality loss and far fewer output tokens; 50% discount until 15/01/2027. Risk: 5 calls over 15 s (p95 15.1 s) fall to the fallback.

**Rejected:** Moving to AWS Bedrock (no advantage, global inference profiles only, more complexity); staying on 6.1.

**Source:** user, auto-recorded: "recorded by the session"

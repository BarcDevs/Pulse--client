# Decisions — Ai

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 03/12/2026 — Embedding model: Cohere Multilingual v3, tie goes to cheaper

**Decision:** When two candidates score almost the same overall, take the cheaper one; with no difference, take Cohere. Applied to the RAG embedding eval (Titan V2 65.9, Cohere Multilingual v3 64.9): cohere.embed-multilingual-v3. "Almost the same" is read as 2 points of 100 or less (Claude's number).

**Why over alternatives:** A one-point gap is noise at this sample size (Titan ranks first in only 66% of resamples), and v3 costs half per token.

**Rejected:** Titan V2: top overall score by 1 point, twice the token price.

**Source:** user, auto-recorded: "recorded by the session"

## 03/12/2026 — RAG similarity threshold picked by best top 5, 0.30

**Decision:** The cosine threshold is the one whose pipeline top 5 scores best on the calibration queries (nDCG@5). For cohere.embed-multilingual-v3 it is 0.30.

**Why over alternatives:** The max-F1 rule let only 12-31% of relevant posts through and filled slots with weak keyword matches.

**Rejected:** Max-F1 threshold on all query-post pairs.

**Source:** user, auto-recorded: "recorded by the session"

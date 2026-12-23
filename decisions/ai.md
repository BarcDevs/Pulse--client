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

## 06/12/2026 — Long posts are embedded in overlapping chunks

**Decision:** A post longer than about 1500 characters is split into chunks of about 1500 characters with a small overlap, each chunk gets its own vector, and a post scores by its best chunk. Replaces cutting at the first 2048 characters.

**Why over alternatives:** Bedrock rejects texts over 2048 chars and a post body can reach 10000, so cutting would make the end of a long post invisible to search. Bar: "פוסטים גדולים אנחנו יכולים לעשות להם צ'אנקינג".

**Rejected:** Keep the 2048-character cut for the first version (my recommendation, overruled by Bar).

**Source:** user, auto-recorded: "recorded by the session"

## 06/12/2026 — Chunks break at paragraphs, not mid-topic

**Decision:** Long posts are split at paragraph boundaries so no chunk cuts a paragraph in the middle, with an overlap between neighbouring chunks to keep context. Supersedes the plain character windows (1500 chars, 200 overlap) that cut at spaces.

**Why over alternatives:** Bar: "החיתוך עדיף לפי פסקאות, שלא יהיה חיתוך באמצע פסקה, באמצע הנושא", with overlap kept for context.

**Source:** user, auto-recorded: "recorded by the session"

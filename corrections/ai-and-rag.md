# Corrections — Ai And Rag

⚠️ Load only when following a link from [[corrections/index]] for a specific entry, or scanning for a lesson in this topic — not routinely.

---

## 03/12/2026 — RAG decision was Bedrock, not Titan specifically

**Correct fact:** Bar chose Bedrock as the embedding platform, not the Titan model. The 18/11/2026 entry in pulse--server decisions/ai-and-rag.md that names Titan Text Embeddings is wrong on that point; the model is still open (Bedrock runs several) and is picked by the Hebrew/English evaluation.

**Lesson:** A model name was written into a decision record that the owner never chose. Record only what was said, and do not present a model as decided from the log alone.

**Source:** Bar, terminal, 2026-12-03

## 03/12/2026 — RAG evaluation runs fully automatically, no manual review by Bar

**Correct fact:** The RAG embedding evaluation must be fully automatic: Bar does not review labels, approve term lists or pick the model by hand. Blind judges label by majority and a fixed rule picks model and threshold.

**Lesson:** Bar rejected plan steps that routed manual checks through them; build verification into the pipeline instead.

**Source:** Bar, comment on the plan artifact, 2026-12-03

## 09/12/2026 — Remove every leftover when a model or provider leaves prod

**Correct fact:** When a provider or model is taken out of production, grep all three Pulse repos, the deploy script, docs and the pulse-deploy skill for it and remove every reference in the same change. Do not leave unused secrets reads, env vars or docs behind.

**Lesson:** Anthropic left the prod chain on 10/10/2026 but ec2-redeploy.sh still fetched pulse/app/ANTHROPIC_API_KEY under set -e, so deleting the secret (which costs money) would have failed every deploy. Found only when Bar scheduled the secret for deletion.

**Source:** user, auto-recorded: "recorded by the session"

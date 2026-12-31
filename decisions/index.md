# Decisions — index

**Why this file exists:** architecture/technical decisions made during sessions in this repo,
with reasoning, so they don't need re-deriving or re-explaining in a future session.

⚠️ **Load on demand.** This is a log grouped by topic so a session only opens the one file it
actually needs, not every dated entry ever written. Full spec: `~/Claude/work/projects/RULES.md`.

## Performance — [[decisions/performance]]
Dev-server / build performance root causes and fixes.

| Date | Entry |
|---|---|
| 11/06/2026 | Dev-server OOM root cause: Next.js dev-server HMR module-instance retention, not Turbopack |
| 24/12/2026 | Server query client never arms gcTime timers |
| 24/12/2026 | Client container runs with a 512m memory limit |

## Workflow — [[decisions/workflow]]
How Claude sessions coordinate with each other.

| Date | Entry |
|---|---|
| 10/10/2026 | Scoped standing authorization: a relayed approval from an interactive, busy local session counts for local reversible git work only (verbatim rule) |
| 21/10/2026 | The client Sentry watcher files issues and also reads user feedback; the shared fixer routine plans, waits for approval and fixes |
| 01/12/2026 | The ship rules are the only deploy gate: no required reviewer on `aws-production` |
| 15/12/2026 | Every fix ships with a regression test that fails without the fix (rule in `CLAUDE.md`) |
| 07/12/2026 | Keep all Pulse docs in sync on deployment or architecture changes |
| 09/12/2026 | Claude may add ship-ok in interactive sessions after green checks |
| 16/12/2026 | Restored fixer honors the existing local plans |
| 16/12/2026 | Duet adds approval labels only on Bar's word |
| 16/12/2026 | Collector writes first draft plans, capped at 3 per run |
| 24/12/2026 | Server development stays unpushed until pending fixes are done |
| 24/12/2026 | Client memory release ships before the held server release |

## Dashboard — [[decisions/dashboard]]
What the dashboard cards show and when.

| Date | Entry |
|---|---|
| 10/10/2026 | Sidebar insight card shows a check-in prompt, never the previous check-in's insights; server drops stale insight types on regenerate |

## Observability — [[decisions/observability]]
Error tracking and performance-monitoring tooling decisions.

| Date | Entry |
|---|---|
| 12/09/2026 | Sentry (`@sentry/nextjs`) added for error tracking + perf monitoring |
| 27/09/2026 | EC2 deploy wired to the real Sentry DSN; session replay left off in prod pending a privacy review |
| 28/09/2026 | Client-side Sentry was dead code (never wired into the bundle) regardless of the DSN — fixed via `instrumentation-client.ts` |
| 30/09/2026 | Sentry Error Watch moved from cloud to a local routine; `claude.ai Sentry` connector no longer needed |
| 30/09/2026 | Feedback Watch routine needs `docs.google.com` + `*.googleusercontent.com` allowed in its cloud environment |
| 02/10/2026 | Production client DSN moved from the `javascript-react` project to `pulse-client`, the one the watcher and docs name |
| 30/09/2026 | Sentry watcher records move to `docs/sentry-errors/` (index + files) on a local `monitor/records` branch, shipped only with a fix |
| 12/10/2026 | Sentry watcher gets a checkpoint in an untracked file (no gaps between runs) and searches production events only |
| 16/12/2026 | Close the Feedback Watch routine; the feedback form is no longer used |

## Charts & RTL — [[decisions/charts-and-rtl]]
Trend-chart ordering and no-data rendering rules.

| Date | Entry |
|---|---|
| 18/09/2026 | Trend charts never reverse day order by locale |
| 18/09/2026 | No-data days: grey fill for leading/trailing gaps; dashed bridge only between two visible points |

## Error Handling — [[decisions/error-handling]]
How network/unexpected errors surface to the user.

| Date | Entry |
|---|---|
| 23/09/2026 | Network errors never redirect to `/network-error`; use the gentle network bar |

## Design System Components — [[decisions/design-system-components]]
How design-system elements are built as components.

| Date | Entry |
|---|---|
| 31/12/2026 | Dark mode (#150): same token names, fill vs gradient text, two steps with a flag |
| 25/09/2026 | Every design-system element is a component: base + type components, variants as a style object, buttons first |
| 25/12/2026 | Light-mode contrast to WCAG AA: darken in the same hue, tokens keep their names, one `ui/tabs.tsx` exception |

## Privacy & Consent — [[decisions/privacy-and-consent]]
Cookie/storage consent and privacy-disclosure decisions.

| Date | Entry |
|---|---|
| 23/09/2026 | No cookie/cache consent popup — no non-essential storage written; disclose on the Privacy page |
| 30/09/2026 | Community pages require sign-in (reverses the June semi-public decision) |
| 02/10/2026 | Vercel Analytics removed — it never loaded on EC2; analytics sentence dropped from the Privacy page |
| 02/10/2026 | Replies on other users' posts survive account deletion, shown as "Deleted user"; deletion copy updated |

## Dependency Security — [[decisions/dependency-security]]
`npm audit` findings and whether/how they're addressed.

| Date | Entry |
|---|---|
| 02/10/2026 | `quill` XSS (GHSA-v3m3-f69x-jf25) accepted, not force-downgraded — no upstream fix exists, and all render paths already sanitize via DOMPurify |
| 27/10/2026 | zod 4 and `@hookform/resolvers` 6 adopted to close GHSA-mrhx-c7xc-m3w5; not reproducible locally |
| 04/11/2026 | `dompurify` and `follow-redirects` patched; `quill` acceptance reassessed and stands (every render path still sanitizes via DOMPurify) |

## Agent Models — [[decisions/agent-models]]
Which model each custom agent runs on, and why.

| Date | Entry |
|---|---|
| 26/09/2026 | style-enforcer runs on Sonnet, not Haiku |

## Dashboard UI — [[decisions/dashboard-ui]]
Dashboard cards, chart size and how dashboard screenshots for outside use are made.

| Date | Entry |
|---|---|
| 09/10/2026 | The dashboard insight card lists insights in full (no clamp, no "read more") |
| 09/10/2026 | The dashboard trend chart plot is taller (about h-56) so trends are not flat |
| 09/10/2026 | Product screenshots for outside use come from the real UI with a mocked API |
| 09/10/2026 | Dashboard insight items clamp at two lines, not one and not full; read-more stays |

## Guest Onboarding — [[decisions/guest-onboarding]]
Auto-recorded decisions.

| Date | Entry |
|---|---|
| 02/11/2026 | Guest onboarding: server-side guest account, email+password at save step |
| 02/11/2026 | Guest accounts live about a week, not 30 days |
| 30/12/2026 | Guest and signed-in check-in forms stay separate components |
| 30/12/2026 | Optional check-in details start folded, guests included |
| 30/12/2026 | Guest check-in cleanup does not wait for release |

## Security — [[decisions/security]]
Auto-recorded decisions.

| Date | Entry |
|---|---|
| 13/12/2026 | Server asks Launch Mailer before storing a launch code |

## Ai And Rag — [[decisions/ai-and-rag]]
Auto-recorded decisions.

| Date | Entry |
|---|---|
| 03/12/2026 | Pulse RAG embedding model chosen by benchmark, not pre-picked |
| 03/12/2026 | Pulse RAG ingestion: periodic scan by the existing worker, not a task queue |
| 03/12/2026 | RAG post ingest by periodic sweep, not job queue |
| 03/12/2026 | Model risk flag per forum post, phrases as backup |
| 03/12/2026 | Cohere embedding agreements accepted on the AWS account |
| 09/12/2026 | Prod primary model: gpt-6.2-sol replaces gpt-6.1-sol |

## Ai — [[decisions/ai]]
Auto-recorded decisions.

| Date | Entry |
|---|---|
| 03/12/2026 | Embedding model: Cohere Multilingual v3, tie goes to cheaper |
| 03/12/2026 | RAG similarity threshold picked by best top 5, 0.30 |
| 06/12/2026 | Long posts are embedded in overlapping chunks |
| 06/12/2026 | Chunks break at paragraphs, not mid-topic |

## Verification Process — [[decisions/verification-process]]
Auto-recorded decisions.

| Date | Entry |
|---|---|
| 06/12/2026 | Run only unit tests affected by the change, not the full suite |

## Guest Mode — [[decisions/guest-mode]]
Auto-recorded decisions.

| Date | Entry |
|---|---|
| 06/12/2026 | Guest English deferred; plan to carry language with check-in |
| 06/12/2026 | Guest sees real personal support, not generic, on hard check-ins |
| 01/12/2026 | Guest cleanup job never deletes guest or referral rows |

## Analytics — [[decisions/analytics]]
Auto-recorded decisions.

| Date | Entry |
|---|---|
| 14/12/2026 | Referral dashboard hides test and check sources |
| 14/12/2026 | Guest screens: no banner, sample week behind today's point |
| 14/12/2026 | Guest save dialog never opens by itself |
| 30/12/2026 | /start funnel counts anonymous events for every guest |

## Community Tags — [[decisions/community-tags]]
Auto-recorded decisions.

| Date | Entry |
|---|---|
| 14/12/2026 | Users create forum tags; pending tags get needs-translation flag |

## Dev Workflow — [[decisions/dev-workflow]]
Auto-recorded decisions.

| Date | Entry |
|---|---|
| 17/12/2026 | Local dev server uses Docker Postgres, not Neon |

## Goals — [[decisions/goals]]
Auto-recorded decisions.

| Date | Entry |
|---|---|
| 23/12/2026 | AI suggests a goal's steps, user edits and approves |
| 23/12/2026 | Hebrew naming: goal is מטרה, milestone is יעד |

## Routing — [[decisions/routing]]
Which address each screen lives at.

| Date | Entry |
|---|---|
| 31/12/2026 | /check-in/new is the only check-in page; the two old addresses redirect |

# Decisions — Performance

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for
context in this topic — not routinely.

---

## 11/06/2026 — Dev-server OOM root cause: Next.js dev-server HMR module-instance retention, not Turbopack

`next dev` OOM'd ("JavaScript heap out of memory") mid-session despite 8GB, on Next 16.2.9. Each recompile re-instantiates the whole module graph and retains every prior generation — ~1,150 module records leaked per recompile (proven via node-heap diff: `module.hot.*` API strings + `synthetic`/`Context`/`FeedbackCell`/module source all grow linearly), ~+10MB retained/recompile. Confirmed NOT Turbopack (webpack leaks worse) and NOT browser DOM/Maps (wrong process — browser heap ~100MB, OOM is the Node process). Leak rate scales with modules recompiled, so editing shared roots (`layout.tsx`, globals, providers) leaks far more than editing leaf components. This is an upstream Next dev HMR bug; app-side changes only buy headroom. Highest-leverage fix applied: `experimental.optimizePackageImports: ['radix-ui']` in `next.config.mjs` (the `radix-ui` umbrella barrel across 18 `ui/*` primitives was the one heavy barrel not in Next's default optimize list — lucide-react/date-fns/recharts were already covered). Otherwise: avoid frequent shared-file edits, restart periodically, report upstream. Full writeup: `docs/memory-leak-findings.md`; repro tooling: `.devtools-snapshots/{cdp,diff,analyze}.mjs`.

## 24/12/2026 — Server query client never arms gcTime timers

**Decision:** On the server, getQueryClient forces gcTime to Infinity for every query, including hooks that set their own. Browser values are unchanged.

**Why over alternatives:** A finite gcTime arms a timer on every server render, and the timer holds the request and its rendered page (about 0.4 MB) for 10 to 15 minutes. A scanner burst on 2026-12-24 took production to about 1 GB; a synthetic scanner-like mix locally crashed the old image and peaks at 290 MB with the fix.

**Rejected:** Changing only the default gcTime (useGetMe's own value still arms a timer); a helper at each gcTime site (a new hook can forget it).

**Source:** Claude, memory investigation session, reviewed by Codex; Bar asked for the root-cause fix and approved the merge, 24/12/2026

## 24/12/2026 — Client container runs with a 512m memory limit

**Decision:** ec2-redeploy.sh starts every pulse-client container with --memory 512m, as a safety net on top of the gcTime fix. It ships with that fix, never before it.

**Why over alternatives:** V8 sizes its heap from the limit and collects garbage earlier. Locally, the fixed image after 1,500 mixed requests settled at 172 MB with the limit and 242 MB without it, and a second 1,500 did not raise either.

**Rejected:** A limit alone (does not fix the cause, and the old image crashed under 640m); forcing garbage collection on a timer (once no timer holds a page, normal collection keeps memory flat).

**Source:** Bar asked for the limit alongside the root-cause fix, 24/12/2026; the 512m value is Claude's, from the measurements

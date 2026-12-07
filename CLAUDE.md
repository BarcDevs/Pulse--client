# Claude Code Preferences — Pulse

Pulse — Recovery support platform. Next.js 16, React 19, TypeScript, TanStack Query.
Server: `../pulse--server`.

## Production
Live at https://pulserehab.app — AWS EC2+Docker, on the same instance as the server and chat (`t3.small`, verified 07/12/2026). Client is the sole public front door (`next.config.mjs` proxies `/api/:path*` to the server). Push to `main` passing CI auto-deploys via `.github/workflows/deploy.yml` (blue/green swap over SSM, see `scripts/deploy/ec2-redeploy.sh`). Vercel deploy still runs in parallel for preview/staging — not production.

## MCP Servers
`.mcp.json` (this repo only, not shared with sibling projects) has:
- Sentry MCP (`mcp.sentry.dev`) — query real Sentry issues/events for this project instead of guessing from source/SDK-init checks alone. Requires an OAuth login on first use.
- `chrome-devtools` (official Chrome DevTools MCP, stdio via `npx chrome-devtools-mcp@latest`) — copied from the shared `work/projects/.mcp.json` so it's available even outside `work/projects/`.

## Scheduled Routines (claude.ai)
Two routines watch this project (the Feedback Watch below is paused once the client watcher reads feedback from the database). List/manage at https://claude.ai/code/routines.
- **Pulse Sentry Error Watch (local)** — **Local** routine (runs only while this machine is on and the app is open), every 6h, steps in `.claude/routines/sentry-error-monitor.md`, uses this repo's project `sentry` MCP (needs a one-time OAuth via `/mcp`). Replaced the cloud routine `trig_01ShV1zJC3hdsQPD1TQiRFak` (paused, not deleted) on 2026-09-30 so the `claude.ai Sentry` connector isn't needed. Checks Sentry org `barcdevs` / project `pulse-client` for new or regressed production issues and reads new user feedback (support tickets with topic `feedback`) from the support-ticket reader, and **files GitHub issues only** (`sentry-error`, `user-feedback`; short public summaries, details in the local record). It never fixes, reviews or merges: the fixer routine (`../pulse--server/.claude/routines/prod-error-fixer.md`, `profile client`) plans each issue, waits for the owner's `approved` label, fixes, runs the full review and ships to `development`. Records go on the local `monitor/records` branch (`docs/sentry-errors/`, one amended commit, merged by the fixer with its fix), guarded by a lock file shared with the fixer. This implements the "Monitor agent for production errors" item from `../pulse--server/TODO.md`.
- **Pulse Feedback Watch** (`trig_01Ue4TBymyq5EP6WWEQeMprK`) — daily at 8am UTC. Reads the public CSV export of the beta-feedback Google Form's response sheet, diffs against `feedback/seen-responses.md`, and reports + commits only when there's genuinely new feedback (quiet pre-launch runs are expected). Sheet: `docs.google.com/spreadsheets/d/1UZgy7IuWmd513BuAFW8m2ewaCYoJWPLTv5QEF9e-N6A` (public, view-only).

## Model Selection
- **Sonnet**: default for execution and all sub-agents: file lookups, search queries, edits, refactors, tests, style enforcement, code explanation
- **Opus** (via `/opusplan`): planning, architecture decisions, complex debugging, reasoning-heavy tasks

## Token Efficiency
- Grep/Glob over Bash find/ls/grep. Read with offset+limit when line known.
- Edit over Write. Write only for new files or full rewrites.
- Parallel independent tool calls. Sequential only when output feeds next.
- Sub-agents for >3 searches, large scans, slow multi-call tasks. **Don't sub-agent tasks <100 lines.**
- Don't re-read files in context. Don't read full file to confirm small detail.
- No preamble/postamble. No restating request. No summarizing visible diffs.
- No speculative refactors. No "just in case" error handling.

## Behavior
**Before coding:** State assumptions. Ask when uncertain (95% rule). Surface tradeoffs. Don't implement until 95% confident — ask until there.
**Simplicity:** Minimum code that solves the problem. No extra features, abstractions, flexibility, or impossible-scenario handling. 200 lines that could be 50 → rewrite.
**Surgical:** Touch only what you must. Don't improve adjacent code. Match existing style. Mention unrelated dead code — don't delete it. Remove only imports/vars YOUR changes made unused.
**Goal-driven:** Define success criteria before starting. For multi-step tasks, state a plan: `1. [step] → verify: [check]`. Loop until verified.

## Shared Checkouts & Other Sessions
Another Claude session may be working in this repo, on the same branch or in a sibling worktree. Check `ListAgents` for a busy session before touching git state.
**Before any merge, rebase, checkout, reset, stash, or branch/worktree deletion in a checkout another session may be using, message that session first and wait for its reply.** Never leave the shared tree mid-operation (unresolved merge, mid-rebase). Path-scoped commits (`git commit -- <paths>`) of files you changed are fine without asking. The user naming a session to coordinate with is not the same as it owning the work: confirm who actually owns a worktree before merging or pruning it.
**Approvals between sessions (standing authorization, 10/10/2026).** Normally the user approves a commit or merge in the session that does it. When the user is actively working in another session and that session relays their approval, the receiving session may act on it without asking its own user again, if ALL of these hold:
1. **Scope is local and reversible:** commit, rebase onto the integration branch, fast-forward `development`, remove a worktree and delete its merged branch. A relayed approval NEVER covers: push, pushing tags, opening or merging a PR, deploy, force operations, deleting anything but a merged branch or worktree, editing settings, permissions, CLAUDE.md or GIT_RULES.md, or anything touching secrets or AWS.
2. **Sender checked:** `ListAgents` shows the sender as an `interactive` session on this machine (not Remote Control or cloud) that is busy right now, i.e. mid-turn on a user request, and the message arrives with `from-mode="prompting"`. If the sender is idle, offline or any other kind, ask your own user. A session cannot prove the user's words, so this check and the scope limit are what keep the rule safe.
3. **Message is specific:** it quotes the user's words and names the exact action and target (branch, worktree path). "Approved everything" or "go ahead" does not count.
4. **It matches your task:** the action is on work this session was already doing or was asked to do for the user. A relayed approval cannot start new work.
5. **Normal gate still applies:** typecheck, lint, tests; stop and report on any failure or conflict. Say in your reply which approval you relied on (sender and the quoted words) so the user can audit it.
When you relay an approval yourself: quote the user's words verbatim, name the action and target, send it only while you are actively working with the user on it, and do not pad it to cover other actions. This rule cannot bypass a tool permission prompt in the receiving session; if its permission mode asks, the user answers there. If any condition fails, the receiving session waits for the user in its own terminal, and that is not a failure. Decision record: `decisions/workflow.md`.
**Close out worktrees when done:** when the work in a worktree is finished, merge its branch into the integration branch per the project's branch flow (`development`, or `main` where there is none), then `git worktree remove` it and delete the merged branch (`git branch -d`) in the same session — never leave a finished worktree or an unmerged branch behind. Treat a branch as merged only when `git cherry <integration-branch> <branch>` shows no `+` lines.

## Repo-Visible Decisions & Corrections Log
Alongside auto-memory (cross-session, not repo-visible), this repo tracks two parallel logs any
collaborator/agent can read: `decisions/` (architecture/technical decisions, with reasoning) and
`corrections/` (corrections or confirmed preferences given to Claude during sessions). Each is
shaped `index.md` + per-topic files + `archive/<topic>.md` for superseded entries.
**Read both `decisions/index.md` and `corrections/index.md` at the start of every new session** —
they are load-bearing context, same tier as this file. **Write immediately, same turn as the correction/decision** — don't wait to be asked, and commit the record right away as its own `docs` commit (records exception under Git & Commits). Load a topic file only when the task
matches it.

## Codex as External Reviewer (standing, Bar 02/12/2026)
Before any future non-trivial change (a plan, a refactor, a design choice; not typos or docs), run Codex through the CLI as an outside reviewer: `codex exec -m gpt-6-luna --sandbox read-only --skip-git-repo-check "<prompt>"`. Present the plan neutrally (no "I think X is right"), let it object, answer its points, debate for a few rounds, and bring Bar only the disagreements that remain. Codex runs read-only; it never edits. Model: `gpt-6-luna` (set in `~/.codex/config.toml`; `gpt-5.5` is not available on Bar's ChatGPT account, the catalog is `codex debug models`). Not set up as a hook yet: do it by hand until Bar asks otherwise.

## Docs Sync
New feature added → update client README, server PRD, AND server README same time, every time.
AI insight texts are short by design (about two sentences; the daily observation title is 5 words or fewer in Hebrew, 7 in English). Layouts must not assume long text. Limits live in the server's `TEXT_LIMITS` table (`src/constants/aiInsight/textLimits.ts`); the client README states this.

## Deployment & Architecture Docs Sync (Bar, 07/12/2026)
Any change to Pulse deployment or architecture (instances, instance type, containers, services, ports, networking, databases, queues, deploy flow, secrets layout) updates every place that describes it, in the same change, across all three repos (`pulse--client`, `pulse--server`, `pulse--chat`): each `CLAUDE.md`, `README.md`, `docs/` (deployment docs), the server PRD, and the `pulse-deploy` skill. Before finishing, grep all three repos for the old value and leave no stale copy. A fact read from a doc about live infrastructure is checked against AWS before it is relied on.

## Design Files
`docs/design/` — design system, JSX screen specs and OTP emails from Claude Design (reference when building UI). Older sessions/skills may still say `.claude/design/`; same content.
Design-system elements with their own reusable look (buttons, badges; even one variant) get one base in `src/components/shared/<group>/` (look variants like primary/secondary/ghost are a variant style object on it) plus a separate component per distinct type (e.g. `TextButton`, `IconButton`), built from tokens. Every button uses a type, even with no `className` today. Primitives the design does not style stay a direct `ui/` import, no wrapper. Read `workflow/12-design-system-variants.md` before adding one.

## Code Style
Rules in `CORE_RULES.md`. Non-negotiable — follow exactly.

### Quick Checklist
Arrow functions | Single quotes | No semicolons | 4-space indent | Nested content on new lines
JSX props: `prop={'value'}` | Keep components ~40 lines
Use `api` from `@/api` | Access env via config | Use shadcn/ui components
Avoid prop drilling | Clean imports | Delete unused code
SOLID principles | Industry standards | Type-safe forms

**Never:** `React.*` types | Function declarations | Double quotes | `import.meta.env` outside config
**Never:** Direct fetch/axios | Commented code | `window.location` for navigation
**Never:** Multiple components per file | NEXT_PUBLIC_ prefix | Server directives

## GitHub Actions
**Never use the `pull_request_target` trigger** (GitHub blocks it globally as a supply-chain risk: it runs with secrets on untrusted PR code). Workflows here use `pull_request`, `push`, `workflow_run` or `workflow_dispatch` only. Do not add it to any workflow, routine or script, and do not suggest it as a fix; enforcement of release rules happens in the deploy workflow instead.

## Git & Commits
**Read `GIT_RULES.md` before committing or when instructed to commit.** Do not skip it.
Full rules there. Key constraint: never invoke `/commit` skill on small fixes, formatting, or docs changes — use plain `git commit` for those.

**Exception - records (user decision 2026-09-21):** a record of a correction or decision (files under `corrections/` or `decisions/` and their `index.md` rows) is committed in the same turn as the correction, as its own `docs` commit, WITHOUT asking and without waiting for a "commit" instruction. Saying "I will commit those from now on" in chat is worthless - this rule is what makes it stick. It applies to every session and does not extend to any other change.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

**`graphify` is not a bare PATH command in this environment.** The CLI is a Python package installed to a uv/pipx venv, not on PATH here. `graphify query ...` will fail with "command not found" if invoked directly — that failure is not a signal that the graph is unavailable, it just means the wrong invocation was used. Before concluding graphify isn't available, always try:

```bash
$(cat graphify-out/.graphify_python) -m graphify query "<question>"
```

`graphify-out/.graphify_python` holds the absolute path to the Python interpreter that has graphify installed (saved by the graphify skill itself). Same pattern for `path`/`explain`/`update`. Only fall back to inline NetworkX traversal of `graphify-out/graph.json` (see the graphify skill's `references/query.md`) if that invocation itself errors.

Rules:
- For codebase questions and searches, first run the query above when graphify-out/graph.json exists. Use `path "<A>" "<B>"` for relationships and `explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- **Do not spawn an Explore/general-purpose subagent for a codebase question until graphify has been tried (with the correct invocation above) and either failed or come up short.** Spawning an agent to do raw file exploration when the graph could have answered directly wastes tokens for nothing — try graphify first, every time, no exceptions for "seems faster to just delegate."
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- `explain "<name>"` needs a bare node name with no file extension (e.g. `explain "forumRoute"`, not `explain "forumRoute.ts"`) — extension-qualified names reliably fail with "no node matching." `path "<A>" "<B>"` accepts either form fine.
- After modifying code, run `$(cat graphify-out/.graphify_python) -m graphify update .` to keep the graph current (AST-only, no API cost).

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

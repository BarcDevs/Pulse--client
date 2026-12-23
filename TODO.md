# Pulse Client — TODO Tracker

MVP-level TODOs only. See `scaling-todo.md` for deferred items.

---

## CRITICAL — Replace Mocks in Active Pages

Replace hardcoded mock data with real API integration for pages with enabled features.

| # | File | Feature | Mock Data | Note |
|---|------|---------|-----------|------|
| ~~1~~ | ~~`src/components/dashboard/community/CommunityActivity.tsx`~~ | ~~forumLinking~~ | ~~`COMMUNITY_ACTIVITY_FEED`~~ | ~~Community activity feed mock — integrate with real forum posts API~~ |
| ~~2~~ | ~~`src/components/dashboard/cards/DailyObservation.tsx`~~ | ~~motivationFeedback~~ | ~~"5 minutes of mindfulness" (hardcoded in messages/en-US.json:306)~~ | ~~Replace hardcoded suggested activity with real API data from activity suggestions endpoint~~ |

---

## CRITICAL — Legal PDFs

| # | File | Note |
|---|------|------|
| ~~1~~ | ~~`public/legal/privacy-he-IL.pdf`, `scripts/generate-legal-pdfs.mjs`~~ | ~~**[Critical, Bug, Bar 10/10/2026]** The published Hebrew privacy PDF has the "החיבור נותק" network-error banner printed at the top of page 1 (the other three PDFs are clean). It was generated from a dev server that could not reach the backend. Regenerate with `npm run legal:pdf` against a client that has a working backend, or make the script robust: hide or mock the connectivity banner before `page.pdf`, and fail the run if the banner is present. Then check all four PDFs visually and redeploy. Needs a dev server run, so it belongs to the client session.~~ Done 11/10 — script now fails the run if the locale's network-error title is on the page; all four PDFs regenerated against the live backend, first-page text checked (no banner). Not yet visually checked (no poppler); deploys with the next push to `main` |

---

## CRITICAL — Privacy Policy Re-acceptance

| # | Scope | Note |
|---|-------|------|
| 1 | Server + client (separate session) | **[Critical, Bar 12/01/2026]** The privacy policy changed with the chat release (chat data flow, location and check-in summary sent to the AI provider; `PRIVACY_UPDATED_DATE` is 2026-11-24). Every user who already has an account must be told the policy changed and must accept it again. Needs a field for the accepted policy date or version on the user, a migration, an endpoint to record the acceptance, and a blocking dialog in the client until the user accepts. Not started; decided to run as its own session |

---

## AI / Reflective Insights

The `DailyObservation` card currently shows a static hardcoded description. This is temporary.

**MVP goal:** Replace with a small AI-generated reflective insight card derived from:
- Deterministic backend signals (top activities, mood trend, streak, check-in frequency)
- Lightweight AI phrasing (short, calm, observational)

Card must stay: **small · passive · reflective · observational · calm**

No recommendations, no "you should", no pseudo-coaching.
The card reflects the user back to themselves — it does not instruct them.

| # | File | Note |
|---|------|------|
| ~~1~~ | ~~`src/components/dashboard/cards/DailyObservation.tsx`~~ | ~~Replace static `observation` with AI-generated reflective insight from backend. Backend derives insight from check-in signals; client renders as-is.~~ |
| ~~2~~ | ~~`src/components/dashboard/cards/DailyObservation.tsx`~~ | ~~**[Bug]** Some activity slugs lack translated label in `checkInLocales.activities.default` and render as raw slug (e.g. `self-care`) instead of friendly name in daily observation card~~ |
| ~~3~~ | ~~`src/components/dashboard/cards/AiInsight.tsx`~~ | ~~**[High, Bug]** RTL layout not applied in insight popup~~ |
| ~~4~~ | ~~`src/components/dashboard/cards/AiInsight.tsx`~~ | ~~**[High, Bug]** "Read more" button in insight popup not visible~~ |
| 5 | `src/components/dashboard/cards/AiInsight.tsx`, `DashboardInsightItem.tsx` | **[Design, Bar 09/10/2026]** Adopt the insight card structure from the landing-page screenshot demo: the card uses its full height and lists the latest insights in full (small title label + full text, drop the `line-clamp-1` in `DashboardInsightItem`), no "Read more" button on the dashboard card. Needs longer, data-grounded insight text from the backend (concrete numbers from the user's own check-ins, locale-style wording) instead of one generic line. Check the card height in the 2/3 column when check-in exists and when it does not, and the popup (`showInsights`) still being reachable from the insights page if the button goes away. |

**Scaling-deferred — do NOT build until data maturity + trust calibration:**

Behavioral intelligence systems require medical/legal caution, behavioral tuning, repetition management, and data maturity. Deferred entirely to scaling phase:
- Recommendation engines
- Predictive suggestions
- Adaptive wellness coaching
- Intervention systems
- Proactive AI guidance
- Emotional diagnosis
- Personalized recovery plans
- Conversational coaching loops

---

## API / Backend

| # | File | Line | Note |
|---|------|------|------|
| ~~1~~ | ~~`src/components/profile/settings/BasicInfoView.tsx`~~ | ~~37–39~~ | ~~Add `dateOfBirth`, `recoveryType`, `careProvider` once API supports them~~ |
| ~~2~~ | ~~`../pulse--server`~~ | ~~—~~ | ~~`GET /forum/recommendations` should always return posts — currently returns empty `posts: []` when `status: "processing"` causing blank community activity card~~ |
| ~~3~~ | ~~`src/context/ForumRepliesContext.tsx`~~ | ~~—~~ | ~~Add reply count to post API response (or dedicated endpoint) so "Show more replies" button can display exact remaining count instead of static label~~ |
| ~~4~~ | ~~`src/components/shared/ErrorBanner.tsx`, `ErrorStateCard.tsx`, `ErrorDisplay.tsx`~~ | ~~—~~ | ~~**[Bug]** "Network error" message shows hardcoded English even when locale is Hebrew — not pulled from translations~~ |
| ~~5~~ | ~~`pulse--server` (Prisma seed script)~~ | ~~—~~ | ~~Add a seed script for a handful of baseline forum tags. A fresh Postgres DB (e.g. `docker-compose.test.yml`'s `postgres-test`) has an empty `tags` table, so the create-post form is unsubmittable through the UI (`TagInput.tsx` only accepts tags that already exist server-side). Related to the "Tag input missing suggestions" entry in Community below. Needed to unblock a real-server e2e spec for the community flow (`e2e/real/`) — done: `prisma/scripts/seedTags.ts` already existed unwired; added `npm run db:seed:tags` in `pulse--server` and documented it in `e2e/real/README.md`~~ |

---

## Profile / Identity

| #     | File                                              | Line   | Note                                                                                                |
|-------|---------------------------------------------------|--------|-----------------------------------------------------------------------------------------------------|
| ~~1~~ | ~~`src/components/profile/RecoveryIdentity.tsx`~~ | ~~66~~ | ~~Show user bio once seeded data replaced with real content~~                                       |
| ~~2~~ | ~~`src/components/profile/RecoveryIdentity.tsx`~~ | ~~67~~ | ~~Fetch available interests via `getProfileOptions` and render selectable options~~                 |
| ~~3~~ | ~~`src/components/profile/info/ProfileCard.tsx`~~ | ~~47~~ | ~~Hide camera upload button behind feature flag (image upload implementation deferred to scaling)~~ |
| ~~4~~ | ~~`src/components/profile/settings/BasicInfoForm.tsx`~~ | ~~—~~ | ~~Add location suggestions in location field via API~~ |
| ~~5~~ | ~~`src/components/profile/settings/`~~                       | ~~—~~     | ~~Add draft system to profile edit like the one in community (persist unsaved edits)~~                  |

---

## Community

| # | File | Line | Note |
|---|------|------|------|
| ~~1~~ | ~~`src/components/community/`~~ | ~~—~~ | ~~Forum tweaks — add author badge next to post author name~~ |
| ~~2~~ | ~~`src/components/community/postDetail/`~~ | ~~—~~ | ~~Limit reply count — use expand button to show remaining replies~~ |
| ~~3~~ | ~~`src/components/dashboard/community/CommunityActivity.tsx`~~ | ~~43–46~~ | ~~**[Bug]** `refetchInterval` polls forever while `status === 'processing'`. If backend never has activity to recommend for a user, status stays `processing` indefinitely and card shows skeleton forever. Cap retries (e.g. stop after N attempts or timeout) and fall back to empty state~~ |
| ~~4~~ | ~~`src/components/community/postDetail/RepliesSection.tsx`~~ | ~~142–154~~ | ~~Replace manual "show more replies" button with infinite scroll — load next page automatically via `IntersectionObserver` when user reaches bottom of `RepliesList`~~ |
| ~~5~~ | ~~`src/components/community/NewPostFloatingButton.tsx`~~ | ~~—~~ | ~~**[High, Bug]** Mobile floating "new post" button should be hidden when user is unauthenticated~~ |
| ~~6~~ | ~~`src/components/community/postForm/TagInput.tsx`~~ | ~~—~~ | ~~**[High, Bug]** Tag input missing suggestions (root cause: empty `tags` table in DB, not client bug)~~ |
| ~~7~~ | ~~`src/constants/footerLinks.ts`~~ | ~~17–18~~ | ~~**[Medium, Bug]** Community forum footer link points to old `/forum` page — update `footerQuickLinks.communityForum` href~~ |
| ~~8~~ | ~~`src/components/community/postForm/PostFormCategoryField.tsx`~~ | ~~—~~ | ~~**[Medium]** Add "shared progress" category to post categories~~ |
| ~~10~~ | ~~`src/components/progress/share/ShareProgressModal.tsx`~~ | ~~—~~ | ~~**[Low]** Open share menu on mobile when sharing progress/post~~ |
| ~~11~~ | ~~`src/components/community/posts/postList/PostActions.tsx`~~ | ~~—~~ | ~~**[Low]** Add share count to posts~~ |
| ~~12~~ | ~~`src/components/community/posts/postList/PostItem.tsx`~~ | ~~—~~ | ~~**[High, Bug]** Optimistic post creation shows "Anonymous" as author until success response returns~~ |
| ~~13~~ | ~~`src/components/progress/share/`~~ | ~~—~~ | ~~**[Low]** Share progress in community — wire share action to community post creation~~ |

---

## Check-In

| # | File | Line | Note |
|---|------|------|------|
| ~~1~~ | ~~`src/components/checkIn/inputs/ActivitySelector.tsx`~~ | ~~—~~ | ~~**[Medium]** Add previously picked activities to suggested activities list~~ |

---

## Guest Onboarding

| # | File | Note |
|---|------|------|
| 1 | server `googleOAuthService.ts` | **[Medium, Bar 03/11/2026]** The "Continue with Google" button in the save dialog goes to the normal Google sign-in, which does not know about guests: it makes a new account and the guest's check-in stays on the guest row. Make the Google callback read the guest cookie and upgrade that same user, like `/auth/guest/upgrade`. Client needs no change. Needs the server session. |

---

## Progress / Goals

| # | File | Line | Note |
|---|------|------|------|
| ~~1~~ | ~~`src/components/progress/ProgressPageContent.tsx`~~ | ~~18~~ | ~~Add error card to Milestones & Achievements section when API errors occur~~ |
| ~~2~~ | ~~`src/components/goals/form/GoalForm.tsx`~~ | ~~—~~ | ~~Replace native date input with shadcn calendar component~~ |
| ~~3~~ | ~~`src/components/shared/`~~ | ~~—~~ | ~~Create reusable `ErrorMessage` component for inline form root errors (currently inlined in `GoalForm`)~~ |
| ~~4~~ | ~~`src/components/progress/cards/StreakCard.tsx`, `StreakBars.tsx`~~ | ~~—~~ | ~~**[Bug]** Streak update isn't optimistic — after check-in, `currentStreak` only updates on refetch. If a check-in breaks the streak (gap day), `getBarColor` still colors it `var(--warning)` (active streak) until data refreshes, showing a broken streak as active~~ |
| ~~5~~ | ~~`src/context/CheckInContext.tsx`~~ | ~~99–126~~ | ~~**[Bug]** `buildOptimisticStats` always increments `currentStreak` by 1 on submit, even when editing existing check-in for today (upsert) instead of creating new — streak gets inflated on edits~~ |
| ~~6~~ | ~~`src/components/shared/inputs/DatePickerInput.tsx`~~ | ~~—~~ | ~~**[Critical, Bug]** Calendar date picker unusable — blocks goal due-date selection~~ |
| ~~9~~ | ~~`src/context/CheckInContext.tsx`~~ | ~~—~~ | ~~**[Bug]** After check-in submit succeeds, optimistic data (today's check-in, streak, chart point) disappears on refetch — dashboard reverts to "no check-in today" state~~ |
| ~~10~~ | ~~`src/components/progress/cards/StreakBars.tsx`~~ | ~~—~~ | ~~**[Bug]** Optimistic streak bar for a new streak (after breaking previous streak) shows previous streak's color instead of active streak color~~ |
| ~~7~~ | ~~`src/components/goals/`~~ | ~~—~~ | ~~**[Medium, Bug]** Goal RTL layout broken (Hebrew)~~ |
| ~~8~~ | ~~`src/components/goals/`~~ | ~~—~~ | ~~**[Low, Bug]** Goal due date and graphs display incorrectly in Hebrew locale~~ |
| ~~11~~ | ~~`src/components/dashboard/charts/HistoryChart.tsx`~~ | ~~—~~ | ~~**[Low]** Color null/no-data days (no dashed line) in graph grey — restored dropped `1e859ee` grey-out fix + lowered bridge-line opacity 0.4→0.2 in `TrendChart.tsx`~~ |
| ~~12~~ | ~~`src/components/progress/cards/StreakCard.tsx`~~ | ~~—~~ | ~~**[Low]** Add hover effect to current streak stat~~ |
| ~~13~~ | ~~`src/context/CheckInContext.tsx`~~ | ~~—~~ | ~~**[Bug]** Streak chart still not updating optimistically after check-in submit — bars don't reflect new streak until refetch~~ |
| ~~14~~ | ~~`src/constants/defaults.ts`, `BasicInfoView.tsx`~~ | ~~—~~ | ~~**[Bug]** Hebrew locale shows date as month-then-day instead of day-then-month (reversed order)~~ |
| ~~15~~ | ~~`messages/he-IL.json`~~ | ~~`progress.stats.streak.personalBest`~~ | ~~**[Bug]** Dash next to `{days}` number broke Hebrew bidi text ordering ("שיא אישי - 1 ימים" rendered reversed) — changed dash to colon~~ |
| ~~16~~ | ~~`src/components/shared/charts/TrendChart.tsx`, `ChartTooltip.tsx`~~ | ~~—~~ | ~~**[Bug]** No-data days (leading/trailing, not between two real check-ins) weren't visually distinguished from real data — added grey `ReferenceArea` fill; also fixed tooltip leaking internal `_tail_`/`_bridge_` keys~~ |
| ~~17~~ | ~~`src/hooks/queries/useCheckInChartData.ts`~~ | ~~—~~ | ~~**[Bug]** Chart data array was reversed for Hebrew locale, making dates run newest→oldest left-to-right inconsistently with English — removed reversal, chronological order (oldest→newest, left-to-right) is now locale-independent~~ |
| 18 | `src/components/goals/`, `src/hooks/mutations/useGoalMutations.ts` | — | **[Feature]** Goal completion gets no feedback: when the last milestone is completed nothing happens. Add a small popup with confetti ("Congratulations, you finished the goal. What next?") with next steps (new goal, back to goals) and a share of the completed goal. Checked 06/12: no confetti or goal-completion UI exists in `src` or `package.json`, and no goal share; `ShareProgressModal`/`ShareProgressCard` exist only on the progress page (`src/components/progress/`), `GoalDetailHeader.tsx` has no share. Needs a design first (Bar's flow: approve, design, ticket) **Design approved 23/12/2026**, in the Pulse design artifact (`goals.jsx`, `GoalCompletePopup` and `Confetti`; Hebrew screens in "Goals AI Suggestions (Hebrew)"): the goal popup has confetti, "what next?", new goal and share; the big confetti is for the goal only. A single milestone keeps its popup without confetti, then a small burst plays around its own checked circle. Hide confetti under reduced motion. Issue: #148 |
| 19 | `src/components/progress/`, `src/components/checkIn/`, server | — | **[Feature, user suggestion from Facebook post, 13/12]** Track physical measurements over time: how long the user can stand / walk / sit / lie, positions, range of motion per exercise (degrees), muscle measurements. Show the trend so small gains (millimeters, a few degrees) are visible on days that feel like nothing moved. Needs product definition and a design first (which metrics, user-defined or fixed, check-in vs. separate screen) |
| 20 | `src/components/goals/`, server `recoveryGoal` + AI service | — | **[Feature]** AI suggests the milestones of a new goal. After a goal is created its page shows a suggestion card (about 4 milestones); the user edits, removes or adds lines and approves them together, or picks "not now" and adds manually. Nothing is saved before approval. Needs: a server endpoint that returns suggestions from title, note, category and target date (Hebrew and English, short titles, medical-safety validation like the insights), a batch create of milestones in one transaction, and loading, error and rate-limit states. The card says the therapist's instructions come first. **Design approved 23/12/2026** in the Pulse design artifact (`goals.jsx`, `GoalSuggestions`). Decision: `decisions/goals.md`. |

---

## Layout / Navigation

| # | File                                                  | Line | Note                                                                                    |
|---|-------------------------------------------------------|------|-----------------------------------------------------------------------------------------|
| ~~1~~ | ~~`src/constants/footerLinks.ts`~~                        | ~~21–22~~ | ~~**[High, Bug]** Insights footer link should be feature-flagged (Insights page is gated)~~ |
| ~~2~~ | ~~`src/config/appSettings.ts`~~                           | ~~8–11~~ | ~~**[Low]** Social links point to placeholder/wrong URLs — add proper social links. Gated behind `FEATURES.socialLinks` (off) until real account URLs are available~~ |
| ~~3~~ | ~~`src/components/layout/mobileNav/MobileNavDrawer.tsx`~~ | ~~—~~ | ~~**[Low, Bug]** Remove redundant close (X) button from mobile side-menu~~                  |
| ~~4~~ | ~~Dashboard~~                                             | ~~—~~ | ~~**[Low, Bug]** AI insight card shown twice when no check-in exists today~~                                 |

---

## Style / Design

| #     | File                                             | Line  | Note                                                               |
|-------|--------------------------------------------------|-------|--------------------------------------------------------------------|
| ~~1~~ | ~~`.claude/design/resources/design-canvas.jsx`~~ | ~~—~~ | ~~Apply Claude Design's style guide to components (low priority)~~ |
| ~~2~~ | ~~`messages/he-IL.json`~~ | ~~`legal.terms`~~ | ~~**[Medium]** Terms of Service Hebrew copy is a placeholder (copied from English) — `legal.privacy` is already translated, `legal.terms` still needs real Hebrew translation~~ |
| 3     | whole app                                        | —     | **[UX pass, 14/12]** Go through the app with the `ux-design` skill and verify that UX works as it should |

---

## Finalising / Deployment

| # | Task | Priority | Note |
|---|------|----------|------|
| ~~1~~ | ~~Buy a domain~~ | ~~Medium~~ | ~~Done — `pulserehab.app`~~ |
| ~~2~~ | ~~Deploy MVP + monitor~~ | ~~High~~ | ~~Done~~ |
| ~~3~~ | ~~Wire up `NEXT_PUBLIC_SENTRY_DSN` for the EC2 client deploy~~ | ~~Medium~~ | ~~Done — set to the same DSN the old Vercel deploy used, hardcoded in `deploy.yml`'s build-args (not a secret — DSNs ship in the client bundle by design). Session replay left at 0% pending a privacy review; see `decisions/observability.md`~~ |
| ~~4~~ | ~~**[Bug]** Raw axios error message (e.g. "Request failed with status code 500") shown in English regardless of active locale~~ | ~~Medium~~ | ~~Not pulled from translations — same class of bug as the ErrorBanner/ErrorStateCard/ErrorDisplay hardcoded-English issue already fixed~~ |
| ~~5~~ | ~~**[Bug]** ECONNREFUSED / 500 from backend being unreachable should render a dedicated "network error / offline" state, not the generic auth/query error~~ | ~~Medium~~ | ~~Currently surfaces as a raw failed-request error instead of a distinct offline UI~~ |
| ~~6~~ | ~~Fix favicon on deployed client (`pulserehab.app`)~~ | ~~Low~~ | ~~Done — icon metadata pointed at four files missing from `public/` (light/dark PNGs, `icon.svg`, `apple-icon.png`) plus a missing `site.webmanifest`; now declares only `/favicon.ico`. Verified on production~~ |
| ~~7~~ | ~~Privacy page~~ | ~~High~~ | ~~Done — `/privacy` exists in en-US and he-IL (9 sections); cookies/storage + service-provider disclosure section added~~ |
| ~~8~~ | ~~Cache consent popup~~ | ~~High~~ | ~~Not needed — we write no non-essential storage (no cache/service worker; Vercel Web Analytics is cookieless, Sentry sets no cookies by default). Disclosure is covered by the Privacy page instead~~ |
| ~~9~~ | ~~**[Bug]** Login page loops (and balloons RAM) when reloaded offline, Chrome + Firefox~~ | ~~Medium~~ | ~~Done — `app/error.tsx` no longer redirects to `/network-error`; shows the network bar and retries every `timings.NETWORK_RETRY_DELAY` (10s). Unit-tested in `app/__tests__/error.test.tsx`; no loop confirmed by user~~ |
| ~~10~~ | ~~Implement support: `/support` and `/contact-support`~~ | ~~Medium~~ | ~~Done — `/support` built from `.claude/design/pages/support/support.jsx` (FAQ + contact form live; search, quick-help cards and topic cards behind `FEATURES.supportSearch/supportQuickHelp/supportTopics`, off until help articles/chat/care team exist). `/contact-support` redirects to `/support#contact`. Form posts to server `POST /support/contact` (public, rate-limited, emails `support@pulserehab.app`). Server side is on `feat/support-contact` — deploy it before the client, or the form returns 404~~ |
| ~~11~~ | ~~Review support page copy~~ | ~~Medium~~ | ~~FAQ answers and the crisis numbers (ERAN 1201, MDA 101, police 100) were written by Claude, not taken from the design (the design's HIPAA/SOC 2/988/"4 hours" claims were removed as untrue). Confirmed by owner~~ |
| 12 | `watch:` Drop the TypeScript 6 alias once typescript-eslint supports TypeScript 7 | Low | `typescript` is aliased to `@typescript/typescript6` and the native compiler is installed as `@typescript/native` because typescript-eslint needs the TS JavaScript API, which TS 7 does not ship (planned for 7.1). Done when `npm view typescript-eslint peerDependencies.typescript` accepts `^7` (or a release note says TS 7 is supported): then set `typescript` back to `^7`, remove `@typescript/native`, and re-run lint. Checked weekly by the `stack-update-check` skill (watchlist) |
| 13 | **[Security · production blocker]** H1: fork PR can trigger a production deploy | High | FIXED 30/09 — job guard + `aws-production` environment (you are the required reviewer) + IAM trust pinned to it; ships with the next push to `main`. Each deploy now waits for your approval click in GitHub Actions. See H1 |
| ~~14~~ | ~~**[Security · production blocker]** M1: security headers + CSP on HTML pages~~ | ~~Medium~~ | Done 30/09 — headers landed by `sec-audit`, CSP enforced with a nonce (`proxy.ts`), merged into `development`. See M1 |
| 15 | **[Security · production blocker]** L1: encode path params in `ENDPOINTS` builders | Low | **Merged into `development` 30/09 (branch `fix/l1-encode-path-params` deleted); ships on next push to `main`.** `src/api/routes.ts` — `encodeURIComponent` every ID segment (posts, replies, goals, milestones). See L1 |
| ~~16~~ | ~~**[Security · production blocker]** L2: per-user drafts, cleared on logout and deactivate~~ | ~~Low~~ | ~~Done — `adab236` (merged `ea62e44`): per-user keys, health fields no longer written, cleared on logout and deactivate, expired drafts swept on start. See L2~~ |
| 17 | **[Security · production blocker]** L3: keep the reset email out of the URL and scrub telemetry | Low | **Merged into `development` 30/09 (branch `fix/l3-reset-email-telemetry` deleted); ships on next push to `main`.** Stop navigating to `/reset-password?email=`; add Sentry `beforeBreadcrumb`/`beforeSend` and Vercel Analytics `beforeSend` query-string scrubbers. Verify on a real Sentry event. See L3 |
| 18 | **[Security · production blocker]** L5: validate the Google OAuth `redirect` on the client | Low | **Merged into `development` 30/09 (branch `fix/l5-oauth-redirect-validation` deleted); ships on next push to `main`.** Pass `getSafeRedirectUrl(redirect, ROUTES.DASHBOARD)` in `redirectToGoogleAuth` / `GoogleLoginButton` / login page. Server already validates it, so not exploitable today. See L5 |
| 19 | **[Security · production blocker]** L6: confirm no seed users in production, move `test-credentials.md` | Low | `src/mocks/test-credentials.md` lists 5 users with a shared password in a public repo. Owner confirmed 30/09: the seed users exist in the dev DB only, not production. Still to do: move the file out of the repo (`sec-audit` session has it) and rotate the shared dev password if the dev DB is reachable from the internet. See L6 |
| 20 | **[Security · production blocker]** L7: upgrade axios + dompurify, tidy dependencies | Low | **Merged into `development` 30/09 (branch `chore/deps-axios-dompurify` deleted); ships on next push to `main`.** `npm i axios@^1.18 dompurify@latest`; move lint/build tooling to `devDependencies`; remove unused `@sentry/react`; watch for a react-quill-new fix. None of the 12 advisories hits an API we use. See L7 |
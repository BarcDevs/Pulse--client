# Pulse — Recovery Support Platform

Recovery is difficult to manage without structure. Pulse provides patients transitioning from hospital or clinical care with daily check-in rituals, progress visibility, and community support.

---

## Problem Statement

Patients leaving hospital or clinical care face a critical gap: the loss of daily medical oversight and structured routine. Between appointments, motivation declines, progress becomes invisible, and recovery drifts without reinforcement. The result is disengagement and setbacks.

Pulse addresses this by creating a structured daily check-in ritual, making recovery progress visible through charts, and providing community connection with others in similar circumstances.

---

## Product Philosophy

**Structure**: Recovery benefits from daily routine. A single check-in per day creates the behavioral anchor needed for consistency.

**Visibility**: Progress is often hard to feel day by day. Charts and trends make recovery visible over time, revealing patterns individual days cannot show.

**Early Detection**: Pattern analysis can identify when engagement or mood is declining, helping catch setbacks early.

**Community**: Connection with others going through recovery reduces isolation during a vulnerable time.

---

## Key Features

**Daily Check-Ins**
Users log mood (1-10), pain level (1-10), energy level (1-10), activities, and notes in a single daily ritual. Only mood and pain are required: they start unset and save waits for both. Energy, activities and notes sit under an "add more" section that always starts collapsed, also when today's entry already has them (the form on `/check-in/new` is filled with today's values; the old `/check-in` and `/daily-checkin` addresses redirect there), and energy that was not chosen is not sent. When energy is reported, the server also uses it for AI insights, the daily observation (`energy_improvement`), recommendations and the chat summary. The system enforces one check-in per calendar day; subsequent submissions update the existing entry.

**Progress Visualization**
Mood, pain and energy charts display trends over time, making recovery visible and tangible.

**Community Forum**
A space for patients to share experiences, ask questions, and connect with others in recovery. Includes posts, replies, voting, and tag-based filtering. Opening a post detail page records a view with a fire-and-forget `POST /forum/posts/:postId/view` (`useRecordPostView`, once per mount per post, errors ignored); the server counts one view per profile per post per rolling 24 h and skips the author. It is a dedicated call because the detail page often seeds from the list cache and makes no `GET /forum/posts/:id`. The post list and the replies list load with keyset paging: the first request sends neither `cursor` nor `page`, and each next request sends `cursor` set to the id of the last item loaded; an empty page ends the list (in cursor mode a full page can be the last one). The `popular` filter stays on `page` numbers, because the server rejects `cursor` with `hot` and `popular`; `GET /forum/posts/saved` takes no cursor. A tag typed in the post form that does not exist yet is created by the server on publish; the form suggests from all tags while typing and from the popular ones when the field is empty. If the server answers `404 Cursor not found` (the cursor item was deleted while scrolling) the list restarts from the first page instead of showing an error (`useResetOnLostCursor`).

### Launch Mailer funnel

Launch emails link to `/?utm_source=launch&utm_campaign=<slug>&lm=<token>`. On landing, on any page, `LaunchOpenTracker` (`useRecordLaunchOpen`) sends `POST /launch-funnel/open` with `{ token }` once per visit (flag in `sessionStorage`); a token that does not match `[A-Za-z0-9_-]{16,128}` is not sent, and failures are ignored. The server sets the `launch_token` httpOnly cookie and records the registration itself on signup, so the client never sends `lm` at signup. The server stores a code only after the Launch Mailer confirms it issued it, so a made-up `lm` is accepted by `/open` (204) but recorded nowhere.

### Referral links

Any link can carry `?ref=<source>`, `utm_source` and `utm_campaign`, each optional and in any mix (e.g. `https://pulserehab.app/?ref=reddit-post1&utm_source=reddit`). On landing, on any page, `ReferralTracker` (`useRecordReferral`) sends `POST /referral` with the valid ones once per visit (flag in `sessionStorage`); each value is trimmed, lowercased and must match `[a-z0-9_.-]{1,60}`, an invalid one is left out, a link with none sends nothing, and failures are ignored. The server keeps them in the `referral_source` httpOnly cookie and stores them with the user id (`UserReferral`) when the first user is created: a guest, a signup or a Google sign-in. The client never sends them at signup. Admins read the counts from `GET /referral/stats`. The admin-only page `/admin/funnel` (`FunnelPageContent`, reads `GET /referral/funnel`) shows the funnel per source: visits, guest sessions, first check-in, save dialog, signup and dashboard with the step-to-step percent, D1/D7 return, Google vs email signup, verified email, median time to signup and a per-referral list (shortened id, never an email). Non-admins see a notice and no request is sent.

Two more funnel steps are reported with `useRecordReferralEvent` (`POST /referral/events`, once per page load (the server keeps the first time), failures ignored): `saveDialog` when `SaveProgressDialog` opens and `dashboard` when `DashboardPageContent` mounts. The server keeps the first time and ignores users with no referral.

The guest page `/start` also reports four anonymous steps through the same call (`useStartFunnelEvents`): `formShown`, `sliderMoved` (first slider move), `submitted` and `submitFailed`, each once per page load. They are counted for every guest, with or without a referral link, and `/admin/funnel` shows their totals in a card (`GET /referral/start-funnel`). A reload counts again, so these are page loads, not unique people.

**What's new popup**
After each release with changes users can see, a small popup (`WhatsNewDialog`, mounted in the root layout) lists them once. `useWhatsNew` calls `GET /changelog/unseen?clientVersion=<build>` once per session, after the terms popup is done; the build version comes from `package.json` through `next.config.ts` (`env.APP_VERSION`, read in `config.appVersion`), so the server never shows an entry for a client that is not live yet. Several missed versions show together, newest first (at most 5). Closing posts the newest shown version to `POST /changelog/seen`; a failed save only means the popup shows again next visit. Each item comes in Hebrew and English and the popup shows the app's language. New accounts never see entries published before they signed up. The entries are written in the server repo (`src/constants/changelogEntries.ts`), after this repo's `feat` commit bumps the version.

Profiles capture bio, location, timezone, and emerging personalization through health interests and activity preferences. These support improved recommendations and community connection.

**Insights**
Lightweight, supportive insights generated from check-in patterns help detect trends and maintain motivation. Insights are explicitly labeled as AI-assisted suggestions, not medical advice. They are kept short (about two sentences; the daily observation title is 5 words or fewer in Hebrew), so layouts should not assume long text. Check-in notes are included in the AI prompt by default; users can turn this off with "Use my notes for insights" in Settings, under App Preferences. Insights are generated by the server after the check-in is saved: the submit returns immediately with `insightsStatus: 'pending'`, and the client polls `GET /check-in?limit=1` every 3 s (up to 60 s, then stops silently) until the status is `'ready'`, then shows the insight toasts (`useCheckInInsightsPolling`, mounted in `CheckInContext`).

**Support**
`/support` is the help center: an FAQ and a contact form (topic + message, plus an email field for logged-out visitors) that posts to `POST /support/contact`, which emails `support@pulserehab.app`. `/contact-support` redirects to the form (`/support#contact`). Search, quick-help cards and browse-by-topic cards are built but hidden behind the `supportSearch`, `supportQuickHelp` and `supportTopics` flags in `src/config/features.ts` until the help articles, chat and care-team features exist.

**Legal Pages**
`/privacy` and `/terms` (English and Hebrew) with a table of contents and a localized last-updated date. Each page has a "Download PDF" button that links to a pre-generated PDF in `public/legal/` (`{privacy,terms}-{en-US,he-IL}.pdf`). The privacy policy discloses the essential cookies, on-device storage and service providers; Pulse sets no tracking cookies, so there is no cookie-consent popup.

**Accessibility**
`/accessibility` is the accessibility statement (Hebrew and English, Israeli Standard 5568 level AA; same legal page layout, no PDF). The coordinator's name and phone come from `appSettings.accessibilityCoordinator` and the email from `appSettings.supportEmail`, filled into the copy through `{coordinatorName}`, `{coordinatorPhone}` and `{supportEmail}` placeholders. Every page has a skip link (`SkipLink`, target `#main-content` on each `<main>`) and an accessibility menu (`AccessibilityMenu`: text size, high contrast, grayscale, highlight links, stop animations) that sits in every header (app, landing, auth, guest; pages with none get one from `AppShell`) and whose choices are stored in one localStorage key, `pulse:accessibility`, and applied to `<html>` (`src/lib/accessibility/applyAccessibilitySettings.ts`). A global `:focus-visible` outline is the fallback focus ring. Client only: no server changes.

**Consent (spam law amendment 40, privacy amendment 13).** The server records when and on which dated versions (`LEGAL_VERSIONS` in `src/constants/legal.ts`: `termsVersion`, `privacyVersion`) a user accepted the terms and privacy policy. Signup, the guest-upgrade dialog and the Google buttons ask for no consent: the popup is the one place for it. An account with `needsTermsAcceptance` (every new account, and every account made before consent was recorded) can look around the whole app. When the server refuses an action with `403` `AUTH_TERMS_REQUIRED`, the client shows a notice with a link that opens the popup (`TermsAcceptanceDialog`, mounted in the root layout): the terms box and a separate, unticked box for reminder emails, posting to `POST /auth/accept-terms`. It can be closed. Guests are not asked: the check-in form says by the send button that sending approves AI use. `/unsubscribe?token=` (`UnsubscribeReminders`) is the public page behind the link in every reminder email: the button posts the token to `POST /auth/reminders/unsubscribe`, so a mail scanner opening the link does not unsubscribe anyone.

**Installable App (PWA)**
Pulse can be installed to the home screen and opens standalone. `src/app/manifest.ts` serves the web app manifest (name, theme color, 192/512/maskable icons); the favicon and WebP apple-touch icon live in `public/`, and `docs/design/pwa/` holds the SVG sources they are rendered from. `public/sw.js` is a deliberately minimal service worker that caches nothing, so no signed-in page is ever stored; it registers in production only. Signed-in phone users see an install dialog (`InstallPromptDialog`): an **Install** button on Android/Chrome (the `beforeinstallprompt` event, captured in `src/lib/installPromptStore.ts`) and Add to Home Screen steps on iOS. It is hidden once installed, and dismissing it snoozes it for 14 days via one localStorage key, disclosed on the Privacy page. No server changes are involved.

---

## Technology Stack

| Layer | Technology                                            |
|---|-------------------------------------------------------|
| **Frontend** | Next.js 16, React 19, TypeScript, TanStack Query      |
| **Styling** | TailwindCSS 4, shadcn/ui                              |
| **Routing** | Next.js App Router (file-based)                       |
| **Forms** | react-hook-form, Zod                                  |
| **HTTP** | Axios with CSRF interceptors                          |
| **State** | TanStack Query, Next.js Context                       |
| **Deployment** | AWS EC2+Docker (production, auto-deploy CI/CD), Vercel (preview/staging) |

**Note**: This is a frontend-only repository. The backend API runs separately.

---

## Local Setup

### Prerequisites
- Node.js 18+
- npm or yarn
- Backend API running on `http://localhost:4001` (optional for development)

### Installation

```bash
# Clone and install
git clone https://github.com/BarcDevs/Pulse--client.git
cd Pulse--client
npm install

# Create environment file
cp .env.example .env.local

# Start dev server
npm run dev
```

### Environment Variables

```env
# Backend API endpoint
NEXT_PUBLIC_API_URL=http://localhost:4001

# Error tracking (optional)
NEXT_PUBLIC_SENTRY_DSN=your-sentry-dsn
```

### Commands

```bash
npm run dev       # Start Next.js dev server (localhost:3000)
npm run dev:all   # Client + Node server + Python chat service (../pulse--server, ../pulse--chat) in one terminal
npm run build     # Production build
npm run start     # Run production server
npm run lint      # Check ESLint violations
npm run lint:fix  # Auto-fix formatting and linting
npm run typecheck # TypeScript type checking
npm run legal:pdf # Regenerate public/legal/*.pdf from the running dev server (localhost:5173)
```

The legal PDFs are generated, not built on the fly. After changing legal copy in `messages/*.json` (or the page layout), start `npm run dev`, run `npm run legal:pdf`, and commit the updated PDFs.

---

## Folder Structure

See [docs/structure.md](docs/STRUCTURE.md) for complete structure.

Key directories:
- **src/app/** — Next.js App Router (file-based routing)
- **src/api/** — API client modules by domain
- **src/components/** — React components (ui, shared, layout, feature-specific)
- **src/hooks/** — Custom React hooks
- **src/services/** — Business logic and utilities
- **src/validations/** — Zod validation schemas
- **src/types/** — TypeScript type definitions
- **src/constants/** — App constants and configuration
- **src/context/** — React Context providers (auth state management)
- **src/config/** — Environment and feature configuration

---

## Architecture & Documentation

[Architecture Diagram](https://www.notion.so/Pulse-structure-diagram-30d9e15469d280468f41e0d8925c6c98?source=copy_link)

See [Technical PRD](https://www.notion.so/Pulse-technical-PRD-3599e15469d280aa940cd64b53b46d38) for:
- System architecture
- Data models
- API specification
- Check-in model and constraints
- User flows

---

## Code Standards

Code follows [CORE_RULES.md](./CORE_RULES.md) conventions:
- TypeScript with strict typing
- React 19 functional components
- Single quotes, no semicolons, 4-space indentation
- shadcn/ui for UI components
- Centralized API client with CSRF protection
- TanStack Query for state management

---

## Authentication

Pulse supports two authentication methods:

**Email & Password**
- Traditional email/password signup and login
- Password reset via email
- Form validation with Zod schemas

**Google OAuth**
- Sign in with Google button on login and signup pages
- Automatic account linking for existing emails
- New account creation if no existing email match
- Seamless session management via HTTP-only cookies

**Guest mode (`/start`)**
- Public entry for the launch link: the visitor does a first check-in with no sign-up, sees the chart and AI insight on `/start/result`, and is only then asked to save
- No score is filled in for the guest: sliders show `?` and the submit button stays off until mood and pain are chosen (the server requires both). Energy, activities and the note line are optional and sit under the same folded "add more" section as the signed-in check-in (`CheckInMoreDetails`); energy is not sent unless chosen
- `POST /auth/guest` (no body, no CSRF) creates a server-side guest account and sets the normal session cookies. It is idempotent per cookie (201 new, 200 existing) and answers 409 when a real account is signed in, which redirects to the dashboard
- A guest can only use check-in, stats, insights, `/auth/me`, `/auth/refresh` and `/auth/logout`. Any other route answers 403, and the client treats a 403 as "show the save prompt"
- A guest is capped at 3 check-ins: `POST /check-in` answers 403 once the cap is reached, which also opens the save prompt
- `POST /auth/guest/upgrade` with `{ email, password }` (CSRF header required) converts the same user row, so check-ins are kept, and re-issues the session cookies. The user lands on the dashboard like a fresh signup, with the email still unverified. 409 means the email is taken
- `User.isGuest` tells the client which state it is in. Unconverted guests are deleted by the server once they are older than the token lifetime plus a day (8 days in production), so do not rely on a guest lasting longer
- Above the check-in form, `GuestSampleBlock` shows a small labelled sample week (a chart of mood, pain and energy with a legend and weekday labels, fixed values in `src/constants/guestChart.ts`, never user data) and one insight line, under 160px so the first slider stays on screen on a phone
- Guest screens have their own components: a check-in field or chart added for signed-in users must be added here too
- The result screen draws one chart with today's mood, pain and energy points, each followed by a dashed, labelled sample week (`GuestSampleWeek`, fixed offsets in `src/constants/guestChart.ts`, never user data), then `GuestNextWeek` (three lines on what an account adds, with a labelled sample insight) and one save button in a sticky bar. The save dialog never opens by itself: only that button, or the check-in cap, opens it. The check-in screen keeps the login link under the submit button
- Code: `src/hooks/useGuestSession.ts`, `src/components/start/`, `createGuest` and `upgradeGuest` in `src/api/auth.ts`

Both methods use the same session system:
- JWT stored in HTTP-only `accessToken` cookie (auto-sent on requests)
- CSRF token in `_csrf` cookie (read and sent as `x-csrf-token` header for mutations)
- React Context (AuthContext) with TanStack Query manages authenticated user
- Auto-refresh of auth state on app mount and periodic validation

---

## Error Handling & Localization

**Failed writes are not retried automatically.** Creating a post, reply, goal, milestone or support message sends an `Idempotency-Key` header (`src/api/postOnce.ts`): sending the same content again after a failure reuses the key, so the server creates it only once.

The server is language-agnostic and always returns English `message` text (diagnostics only —
logs/dev display). Every error response also carries a stable `code` plus optional `params`,
meant for the client to drive its own translation table:

```jsonc
{
  "message": "Post not found! please check your inputs and try again!",
  "error": [
    {
      "statusType": "Not Found",
      "statusCode": 404,
      "code": "NOT_FOUND",
      "params": { "resource": "Post" },
      "error": "Post not found! please check your inputs and try again!"
    }
  ]
}
```

Codes are fixed per server error-factory method (not per resource) — e.g. `NOT_FOUND` covers
every resource type via `params.resource`, so new server-side resources never require a new
client translation entry. Full code list and shapes: server `README.md` → Error Responses
(`../pulse--server/README.md#error-responses`).

**To build the client translation table:** map each `code` in `src/constants/errorCodes.ts`
(server repo) to a localized string per supported language, interpolating any `params` values
into the message. Never localize by parsing the English `message` string — it's not stable and
not meant for that.

---

## Security

- CSRF protection via Axios interceptors
- XSS prevention via HTML sanitization (DOMPurify)
- Open redirect validation
- HTTP-only JWT cookies
- Type-safe forms with Zod validation
- OAuth state validation to prevent CSRF attacks
- Account deletion (Settings, Security) is confirmed with a 6-digit code emailed to the account, for password and Google users alike, so a stolen session alone can't delete it

---

## Deployment

Production runs on **AWS EC2+Docker** at https://pulserehab.app, on a separate instance from the server (blast-radius isolation). The client is the sole public front door — `next.config.ts` proxies `/api/:path*` to the server over a private VPC connection, so browsers only ever talk to one origin (no CORS).

**Ingress** — Cloudflare reaches the box only through a Cloudflare Tunnel (the `cloudflared` compose service on the app box, outbound-only, token in Secrets Manager `pulse/app/CLOUDFLARE_TUNNEL_TOKEN`; the deploy script no longer starts it). The app binds to `127.0.0.1:80` and the security group has no public HTTP/HTTPS ingress, so the origin can't be hit directly.

**CI/CD** — every push to `main` that passes CI (`.github/workflows/ci.yml`) triggers `.github/workflows/deploy.yml`:
1. Build the `runner` Docker target, tag with the commit SHA, push to ECR (`pulse-client-app`).
2. Trigger `scripts/deploy/ec2-redeploy.sh` on the EC2 box via AWS SSM (no SSH/git access needed on the box).
3. Blue/green swap: new image starts on a staging port, health-checked (`GET /`), then swapped onto port 80. Failed health check rolls back to the previous container automatically.
4. Verify the live site (`/` and `/api/status`) before the workflow reports success.

Can also be triggered manually: `gh workflow run deploy.yml --ref main`.

**Static files** — `public/logos/` and `public/assets/` are sent with `Cache-Control: public, max-age=31536000` (`next.config.ts`), so browsers keep them a year. Never replace one of those files in place: give the new version a new file name, or returning visitors keep the old one. Other `public/` files (favicon, `sw.js`) keep Next's default `max-age=0`.

Also mirrored to **Vercel** at https://pulse-rehab.vercel.app (automatic builds from `main`) for preview/staging convenience — not the production origin.

---

## Staging Environment

Every push to `development` auto-deploys a staging build, isolated from production.

| Property | Value |
|---|---|
| URL | [staging.pulserehab.app](https://staging.pulserehab.app) |
| Branch | `development` |
| Host | Vercel (production runs on AWS — staging stays on Vercel) |
| Vercel Authentication | Disabled (publicly reachable) |

**Branch-scoped env vars** — `NEXT_PUBLIC_SERVER_URL` is overridden for `preview` + `development` branch only (`vercel env ls preview`), pointing at the staging server. All other preview branches fall back to the default value.

**Backend URL variable** — the `/api` rewrite in `next.config.ts` reads `SERVER_URL` first and falls back to `NEXT_PUBLIC_SERVER_URL` (kept so the Vercel preview override above keeps working). The EC2 Docker build passes only the non-public `SERVER_URL`, so the private backend address is never inlined into the browser bundle. Don't reintroduce a `NEXT_PUBLIC_` copy or read it from `src/config`.

**Gotcha:** `NEXT_PUBLIC_*` vars are inlined into the JS bundle at build time. Adding/changing one does **not** affect already-deployed builds — trigger a rebuild:
```bash
vercel redeploy <deployment-url> --target preview
```

---

## Support & Contribution

- 📖 [Backend Repository](https://github.com/BarcDevs/Pulse--server)
- 📋 [Technical PRD](https://www.notion.so/Pulse-technical-PRD-3599e15469d280aa940cd64b53b46d38)
- 🐛 [Issues](https://github.com/BarcDevs/Pulse--client/issues)
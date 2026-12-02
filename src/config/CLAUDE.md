# Config — Environment Variables

Only `src/config/index` can use `process.env` directly.

## Rules
- Client-visible env vars must be prefixed with NEXT_PUBLIC_
- Access ONLY through config object from `@/config`
- Never use process.env outside `src/config/index`

## Adding Variables
1. Add to .env.local with NEXT_PUBLIC_ prefix
2. Add to config object in `src/config/index`
3. Use via config.yourVariable throughout app

## Structure
- `src/config/index` — Environment variables
- `src/config/schema/` — Form constraints and config values
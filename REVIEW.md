# REVIEW.md

What a reviewer (person or agent) must check here, and how it breaks. Keep it short. Add a line when a bug or a repeated review rejection shows one is missing.

| Area | Why it matters | How it fails |
|---|---|---|
| New API field or endpoint | The client deploys by itself after CI on `main`; a server release can be held | The client ships first and the screen breaks because the field is missing |
| `/api/*` proxy (`next.config.ts`) | The client is the only public front door | A call to a full server URL instead of `/api`, a wrong `SERVER_URL` (fixed at build time), or a request longer than the 60-second proxy timeout |
| Server rendering and the query client | A timer keeps the whole request in memory; the container has 512 MB | A query client created outside `getQueryClient`, or a timer or global cache started during server render |
| Reading cached data | The cache may be empty on first render | `getQueryData` used to display something, so it never updates when the data arrives. Use a live query |
| Optimistic updates | The screen changes before the server answers | The temporary item stays next to the saved one, a failure does not restore the old state, or a local edit hides newer server text |
| Form submissions | A lost answer may still have been saved | A create that bypasses `postOnce`, or a mutation with automatic retry, creates duplicates |
| Terms and guests | The server refuses actions until the terms are accepted | A form that closes before the answer loses what was typed. Check with `useRefuseUntilTermsAccepted` first |
| Dates | Users are ahead of UTC and device clocks drift | `toISOString()` used for a calendar day shifts it back by one. Use `toDateStr` and `parseDateOnly`, and format in the user's language |
| Text in `messages/` | Hebrew and English; no test compares all the keys | A string in the code, a key in only one file, or Hebrew copy the owner has not approved |
| RTL and mobile layout | Hebrew is right to left; iOS zooms into small inputs | `left`/`right` classes instead of `start`/`end`, a `Switch` without `dir="ltr"`, mixed-language text without its own direction, an input under 16px |
| AI insight text | Short by design; the dashboard card shows two lines on purpose | A new layout that cuts the text with no way to read the rest |
| Files in `public/logos` and `public/assets` | Browsers keep them for a year | A file replaced under the same name, so returning visitors keep the old one |

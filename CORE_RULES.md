# Core Rules (Apply Everywhere)

**Base clean-code rules:** every rule in `CLEAN_CODE.md` in the repo root is binding here (SOLID, DRY, error handling and fail fast, KISS and YAGNI, early return and nesting, one level of abstraction per function, command-query separation, immutability, Law of Demeter). Read it before writing code. This file only adds the stack-specific parts.

## Principles
- ALWAYS FOLLOW INDUSTRY STANDARDS & the SOLID PRINCIPLES in the section below
- Write clean, maintainable, readable code
- Keep one concern per file (SRP)
- For every function that you want to create make sure it is not already exists
- Avoid using re-export files and barrel indexes
- Avoid changes in other projects: different projects are read only

## SOLID (extends CLEAN_CODE.md)
The base rules are in `CLEAN_CODE.md` in the repo root (section SOLID) and are binding; read them. Below are only the Pulse client specifics: where each rule lands in this codebase, extra red flags and examples.

### S - Single Responsibility
- **How:** a component renders one piece of UI. Data fetching, form state, business rules, formatting and layout each live in their own hook, util or child component. One hook owns one concern (`useAddItemForm` owns form state, a TanStack Query hook owns fetching); a hook that fetches, validates and navigates gets split.
- **Red flags:** a component past the ~40-line convention (the `max-lines` ESLint warning; a guideline, not a hard gate), a component with 5+ `useState`/`useEffect`.
- **Example:** a post card renders the card. Date formatting lives in a util, the delete call lives in a delete-post mutation hook, and the card only wires them.

### O - Open/Closed
- **How:** a typed lookup map for statuses (`const statusBadge = { [Status.Active]: ActiveBadge, ... }`) or a strategy passed in. Components extend through props, `children`, render props and composition, with a `variant` typed union backed by a map (see `workflow/12-design-system-variants.md`) instead of a boolean-flag explosion (`isSmall`, `isRed`, `isWithIcon`).
- **Red flags:** a shared component gets a new boolean prop per consumer.
- **Example:** a new insight type adds one entry to the insight-card map; the list that renders cards does not change.

### L - Liskov Substitution
- **How:** a wrapper or variant of `Button` (`SubmitButton`) accepts and forwards every behavior prop of `Button` (`onClick`, `disabled`, `ref`, `aria-*`) via typed `ComponentProps` imported from `react`. Styling props the design system closes off (`className`, raw variant values) may be omitted on purpose in the props type, since call sites must not override the look; that narrows the type openly instead of ignoring props at runtime.
- **Red flags:** `instanceof` checks in the consumer, a wrapper that silently drops a behavior prop.
- **Example:** a test mock of an `src/api/` function returns the same response type as the real one, including the error shape, so the component under test behaves as in production.

### I - Interface Segregation
- **How:** pass the specific fields a component needs (`name`, `avatarUrl`), not the whole `user` entity, so it stays reusable and its re-render surface stays small. Never add an optional prop to a shared component for one caller; compose instead. Split types with `Pick`/`Omit` or focused types (`PostSummary`, `PostEditable`). Hooks return small grouped objects (see the 5+ values rule under Code Style).
- **Red flags:** a component ignoring most of its props, a hook or `src/api/` module where a screen uses 2 of 30 exports.
- **Example:** an avatar takes `{ name, avatarUrl }`, not `user`.

### D - Dependency Inversion
- **Banned in components and hooks:** calling `fetch` or `axios` directly, creating an axios instance, reading env vars outside config, and `window.location` for navigation.
- **How:**
  1. All server calls go through the `api` instance from `@/api`, wrapped in one exported function per endpoint in the domain module under `src/api/` (see `src/api/CLAUDE.md`).
  2. Components get server data only through TanStack Query hooks that call those functions.
  3. Storage, analytics, error reporting and the date library each get ONE small module with our own typed signature.
  4. Inject through props, hook params, context or function arguments, so tests use a fake.
- **Exempt:** design-system elements follow the shared-component rule (one base in `src/components/shared/<group>/`, see `workflow/12-design-system-variants.md`); shadcn/ui primitives the design does not style and `lucide-react` icons are imported directly. React and the Next.js router/`Link` are used directly.
- **Direction:** UI -> hooks -> `src/api/` modules -> `api` instance.
- **Red flags:** `axios.get`, `fetch(` or `localStorage.getItem` inside a component, `process.env` outside config, a business rule that imports a UI library.
- **Example:** a check-in screen calls a check-in mutation hook, which calls the check-in function in `src/api/checkIn.ts`, which uses `api`. The screen knows nothing about axios or CSRF.

## DRY (extends CLEAN_CODE.md)
The base rules are in `CLEAN_CODE.md` in the repo root (section DRY) and are binding; read them. Below are only the Pulse client specifics: where shared knowledge lives in this codebase, extra red flags and examples.

- DRY for markup and styles: the same element or page structure written twice (page title, section heading, card shell, form row) becomes one shared component, e.g. `<Page title='...'>`; never copy-paste JSX with the same className. No arbitrary values in classNames (`text-[26px]`, `h-[34px]`, hex colors): use a design token (CSS variable mapped in Tailwind), and add the token when none exists. (Bar, 2026-12-05)
- **How:** shared UI lives in `src/components/shared/` (e.g. `PageHeader.tsx`, `EmptyState.tsx`) and design-system elements follow the shared-component rule in Code Quality below; tokens live in `src/styles/globals.css`. Query keys come from `src/constants/queryKeys.ts`, paths from `src/constants/routes.ts`, toast texts from `src/constants/toasts.ts`, durations from `src/constants/time`, and user-facing texts from `src/locales/`. Each form has one zod schema factory in `src/validations/forms/`, and its values type comes from `z.infer<ReturnType<...>>`. Each endpoint has one function in `src/api/` (see SOLID, D). The server is a separate repo with its own schemas: never import across repos; when an API rule changes, the server session sends the change and the form schema follows it.
- **Red flags:** a query key array or route path typed inline; the same text in two locale keys or a text typed in JSX instead of `src/locales/`; a form values type written by hand next to its schema; two components with the same header or empty-state markup instead of `PageHeader` or `EmptyState`.

## Code Style
- Never use string literals as object keys - define typed constants and use computed property names `[CONST.Key]: value`
- Never use array index as key - use the current element as an index
- Braces around values inside: Object literal braces, component props and import/export braces
- Text blocks: Don't break unless really long (120–150 chars OK)
- Text: in ALL user-facing code (translation files, JSX, emails, API/error messages, placeholders, config) never use em/en dashes (`—` `–`) or typographic quotes/apostrophes (`“ ” ‘ ’ „`, Hebrew `״` `׳`). Use only keyboard characters: the simple hyphen `-`, plain `'` and `"` (escaped `\"` in JSON), e.g. ער"ן. Also applies to classnames and config keys. This avoids encoding issues and ensures consistency across all contexts (JSX, CSS, config, etc.). Only docs (README, `docs/`, markdown) may use them
- Use unified imports for module that has many imports
- Short conditional blocks - never use `{`
- Don't break single imports to multiple lines unless very long (50+ chars)
- Never break line around single imports - if import is too long, break before the `from` keyword
- Don't make line-breaking too strict
- Always provide informative and self-explanatory filenames and variable names
- A hook that returns 5+ values returns a small number of feature-named nested objects, never a flat list of 5+ keys. Group by kind, e.g. `{ values, suggestion: { value, isSuggesting, failed, request, refresh }, buildPatch }`. Call sites use `hook.group.field` directly and don't destructure groups back into local names. A hook that returns react-hook-form's `form` already satisfies this
- State that is only form-like fields (several `useState` pairs) is held in ONE `values` object with a single typed `setField(key, value)` setter using functional updates (`setValues((current) => ...)`), so async callbacks never read stale closures

## Language & Format
- Quotes: Single quotes (') for all strings, imports, JSX props, backtick allowed for template strings
- Indentation: 4 spaces
- Naming: camelCase (non-components), camelCase (folders)
- Functions: arrow functions only, never `function` declarations
- Types: Prefer `type` over `interface` unless declaration merging needed
- React Types: Import directly from `react`, not `React.*`

## Reading Files
- Whenever reading files to understand and identify patterns that may be needed in the future, document them in corresponding context to avoid repeating it afterwards

## Code Quality
- Delete unused code completely; never comment it out
- No code snippets — provide complete, production-ready code
- One function/component per file
- Extract reusable logic
- Use reusable components from shadcn/ui
- Design-system elements with their own reusable look (e.g. buttons, badges, even a single variant): one base in `src/components/shared/<group>/` whose look variants (primary/secondary/ghost/destructive) are a variant style object (cva-style className map) on the base, plus one purpose-made component per element *type* (e.g. `TextButton`, `IconButton`) that wraps the base; call sites never use the base directly or override with ad hoc `className`. Colors etc. are tokens (`--color-x`). Every instance of such an element uses a type, even with no `className` today (a later design change is one edit). Primitives the design does not style need no wrapper: not one wrapper per `ui/` primitive. See `workflow/12-design-system-variants.md`
- No hardcoded values — use constants or config
- Time values: Always use `src/constants/time` (minuteInMs, hourInMs, etc.) instead of hardcoding milliseconds
- No backwards-compatibility shims for removed code
- Don't use redundant braces or parentheses
- Avoid single statement followed by return — inline: `if (x) return fn()` not `if (x) { fn(); return }`
- Avoid unnecessary `| null`, `| undefined` types for optional types unless explicitly required

## JSX Logic
- Never use IIFEs in JSX — compute values in variables before `return`
- Closing `)` of a multi-line callback stays inline with the next chained method: `.map(...).find(Boolean)` not `.map(...)\n.find(Boolean)`

## Code Formatting
- Break long lines and function parameters onto multiple lines
- 2+ conditions in if statements → one condition per line, no condition and action in same line
- Ternary conditions with long or complex expressions → break to multiple lines
- Inline objects with 3+ properties, or 2+ in long lines → always break to new lines
- 2+ chained accessor calls → break after root object
- Nested objects always on a new line — never inline inside a parent object or array
- Objects with 2+ properties → each property on its own line
- 2+ function parameters → each on its own line
- Generic utility types (`Pick`, `Omit` etc.) with 3+ keys → each key on its own line
- 2+ elements in an array → each on its own line

## Formatting Tools
- **ESLint** (`.eslint.config.mjs`): Enforces all formatting rules. Run `npm run lint:fix` to auto-apply fixes before committing.
- **.editorconfig**: Cross-IDE settings (4-space indent, UTF-8, LF line endings). Respected by WebStorm, VS Code, etc.

## Imports (eslint-plugin-simple-import-sort)
Groups (auto-fixed by `npm run lint:fix`):
1. React
2. Next.js
3. Third-party packages
4. @-scoped packages (e.g., @tanstack, @radix-ui)
5. @/ custom (types, components, hooks, lib, utils, services, constants, config, context, handlers, pages)
6. Relative imports
7. Styles (last)
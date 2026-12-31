# Decisions — Design System Components

⚠️ Load only when following a link from [[decisions/index]] for a specific entry, or scanning for
context in this topic — not routinely.

---

## 25/09/2026 — Every design-system element is a component: base + a component per type, variants as a style object

Adopted from pantry's wrapper approach, scoped to design-system elements only (not one wrapper per `ui/` primitive). Each element gets one base in `src/components/shared/<group>/`; look variants (primary/secondary/ghost/destructive) are a variant style object on the base, while structurally distinct types (`TextButton`, `IconButton`, `FabButton`, `ChipButton`) are separate components. Every instance uses a type, even with no `className` today, so a design change is one edit, not one per call site. Colors are tokens (`--color-x`). Buttons go first, one `rfc` commit per type, then every other design element; dead code found along the way is removed in a separate cleanup commit via `/dead-code`.

Rule lives in `CORE_RULES.md`, `CLAUDE.md` and `workflow/12-design-system-variants.md` (audit and button type map inside). Cross-project copy in `~/Claude/work/projects/.sources/` (`RULES.md`, frontend-nextjs templates).

---

## 25/12/2026 — Light-mode contrast to WCAG AA: darken in the same hue, tokens keep their names, one `ui/tabs.tsx` exception

Problem: nine light-mode spots (client #149) were under WCAG AA. Decision (owner-approved plan): darken within the same hue, change only light `:root` values, never rename or add tokens, so the later dark-mode plan reuses the same names. Where a shared colour would ripple widely, the spot switches to an existing deeper token instead (badge to `secondary-deep`, inactive tabs to `muted-foreground`). `--primary-gradient-start` goes only 4% darker (`#3885df`, white 3.76:1): the owner kept the original gradient look, so small text at its light end stays under 4.5:1 on purpose and the test holds that pair at 3.5:1. The streak flame and the green icons stay as they are (decorative). The Start check-in clipboard stays a faint watermark (30%), not 80%. Exception: the inactive tab colour is changed in `src/components/ui/tabs.tsx` itself, although `ui/` is read-only by default, because the plan chose one edit over a wrapper for a single class. How to apply: new light colours get a pair in `src/__tests__/designContrast.test.ts`; do not lighten these tokens without updating it.

---

## 31/12/2026 — Dark mode (#150): same token names, fill vs gradient text, two steps with a flag

Problem: dark mode needs a colour for every element without forking components. Decision (owner-approved plan): token names match light and only `.dark` gets values; colours held in TS move to CSS variables. Text on a solid coloured fill uses `--on-fill`; gradient surfaces keep white in both themes (navy fails at the dark end). Dark contrast rule: text 4.5:1, coloured text 7:1, coloured text of 13px or less 9:1. Theme defaults to System, is kept in the browser (next-themes), no server field. The shared progress image stays light. Shipped in two steps: colours first with `FEATURES.darkMode` false and light forced, then the header button and Settings picker. How to apply: a new colour gets a light and a dark value and a pair in `src/__tests__/designContrast.test.ts`; never put `text-on-fill` on a gradient.

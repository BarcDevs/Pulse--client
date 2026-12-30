# Shared Components

Reusable components that aren't raw shadcn primitives (those live in `src/components/ui/`,
read-only — see project `CLAUDE.md`). Check here before creating new UI, after confirming shadcn
has nothing that fits.

## Top-level

| File | Purpose |
|---|---|
| `ActionsMenu.tsx` | Dropdown/menu of row/item actions |
| `BaseDialog.tsx` | Base modal (title, description, optional icon, footer children, no X); build dialogs on this |
| `ConfirmationDialog.tsx` | Confirm/cancel modal built on `BaseDialog` |
| `EmptyState.tsx` | Placeholder for an empty list/section |
| `ErrorBanner.tsx` | Dismissible inline error banner |
| `ErrorBannerWrapper.tsx` | Wraps `ErrorBanner` with state/positioning |
| `ErrorDisplay.tsx` | Generic error message display |
| `ErrorStateCard.tsx` | Card-shaped error state |
| `LanguageSwitcher.tsx` | i18n locale switcher |
| `PageHeader.tsx` | Page-level header (title/actions/tabs) |
| `PageHeaderTabs.tsx` | Tab strip used inside `PageHeader` |
| `SavingBanner.tsx` | "Saving..." status banner |
| `StickySidebar.tsx` | Sticky, independently scrolling side panel (`aside`); the nav `Sidebar` and the community side cards are built on it |
| `StandalonePageShell.tsx` | Wraps a page that sits outside `(dashboard)` (support, legal docs) with the sidebar when signed in, so logged-out visitors still get the bare page |

## Subfolders

| Folder | Purpose |
|---|---|
| `ui/` | Small shared atoms — `Icon`, `FormError`, `RetryButton`, `AppToaster` (the app toaster, locked to the light theme) |
| `bars/` | Progress bars (e.g. `GoalProgressBar`) |
| `brand/` | Logo/brand marks (`Logo`) |
| `charts/` | Chart cards, legends, tooltips, tabs, skeletons; `TrendChart` pieces (gradients, series layers, dots, no-data areas, bridge lines) |
| `chat/` | Wrappers over the AI Elements chat primitives: `ChatMessageShell` (`ui/message`: user at the start side, Spark at the end) and `ChatBubble` (`ui/bubble`: the two bubble looks). Only these import those primitives for rows and bubbles. `ChatEmpty` (`ui/empty`): sizes `welcome` (new chat) and `compact` (empty history) |
| `content/` | Small content-display atoms (e.g. `GuidelineItem`) |
| `error/` | Full error-page building blocks (illustrations, recovery/crisis cards, debug/health cards) + `network/`, `notFound/` subfolders |
| `footer/` | Footer sections (brand/legal/links/social) |
| `inputs/` | Form-adjacent controls beyond raw shadcn (toggles, date picker, dropdown, slider) |

## `buttons/`

Every button in the app comes from here. Never import `@/components/ui/button` (only this folder does) and never a raw `<button>`. Types are separate components; looks of the same element are variants (a style object on `Button`). Layout classes (`w-full`, `flex-1`, `mt-4`) may be passed as `className`; look overrides may not.

### `Button`

The design system's `.btn` element, wrapping `ui/button` (`docs/design/designsystem.html`). Variants: `primary` (default, gradient + glow), `secondary` (white, bordered), `ghost` (primary text), `destructive`, `onGradient` (white, for buttons on the gradient hero/card). Sizes: `default`, `xs` (sm height, small text), `sm`, `lg`, `xl` (h-11 form CTA). Other button types wrap this. `selectedStyles.ts` holds the soft-primary "selected" class string shared by `NavItemButton` and `ChipButton`.

```tsx
<Button variant={'secondary'} size={'sm'} onClick={onCancel}>{label}</Button>
```

### `MenuTriggerButton`

Small secondary button that opens a dropdown or menu (language switcher). Wraps `Button` (`secondary`, `sm`) with a gap, no focus ring and a primary border while the menu is open (`data-[state=open]`). Use it as the child of a Radix `Trigger asChild`.

```tsx
<DropdownMenuTrigger asChild><MenuTriggerButton><Globe/>{code}</MenuTriggerButton></DropdownMenuTrigger>
```

### `TextButton`

Text-style action with no padding or background (inline links like "see more", "view all", back link, retry). Wraps `Button` (`ghost`) with a `tone` prop (`'primary'` default with hover underline, `'muted'`, `'action'` muted that turns primary on hover (post reactions), `'onDark'`, `'inherit'` when the caller sets the color) and a `size` prop (`'sm'` default, `'xs'`).

```tsx
<TextButton tone={'muted'} size={'xs'} onClick={onRetry}>{label}</TextButton>
```

### `IconButton`

Icon-only control (close X, menu, password toggle, bell, edit pencil). Wraps `Button` (`ghost`, `secondary` when `outlined`) with `size` (`'xs'` size-5, `'sm'` size-8, `'md'` size-9 default), `tone` (`'muted'` default, `'primary'`, `'destructive'`), `outlined` and `round` props. Positioning (`absolute`, `end-4`) goes in `className`.

```tsx
<IconButton size={'sm'} onClick={onToggle}><Eye className={'size-5'}/></IconButton>
```

### `FabButton`

Floating action button, mobile only (`sm:hidden`), fixed bottom-end, round 56px, primary gradient. Wraps `Button` (`primary`). Pass the icon as children and an `aria-label`.

```tsx
<FabButton onClick={onNew} aria-label={label}><Plus className={'size-6'}/></FabButton>
```

### `ChatSendButton`

Round send button for the chat input, icon included. Wraps `Button` (`primary`) at 32px. Position it with `className` (`absolute` inside the input).

```tsx
<ChatSendButton onClick={onSend} className={'absolute end-1.5 top-1/2 -translate-y-1/2'}/>
```

### `ChipButton`

Pill-shaped selectable option (suggestions, tags, filters, category pickers, topic chips). Wraps `Button` (`secondary`) with `isSelected` (soft primary tint), `solid` (filled primary when selected), `size` (`'sm'` default, `'md'`) and `selectedClassName` for data-driven selected colors (goal category, recovery identity).

```tsx
<ChipButton isSelected={value === id} onClick={() => onChange(id)}>{label}</ChipButton>
```

### `NavItemButton`

Navigation row (sidebar, settings tabs, drawer, user menu, mobile bar items and "more"; the mobile bar items use `layout={'stacked'}` with `soft` for the design's active tint). Wraps `Button` (`ghost`) with `isActive` (solid primary), `soft` (tinted active, drawer), `tone` (`'default'`, `'destructive'` for logout) and `layout` (`'row'` default, `'compact'` for menus, `'stacked'` for the mobile bar). Use `asChild` around a `Link`.

```tsx
<NavItemButton isActive={isActive} onClick={onNavigate}><Icon className={'size-5'}/>{label}</NavItemButton>
```

### `TabButton`

Tab/segment control button. Wraps `Button` (`ghost`) with `isActive` and `variant`: `'underline'` (default, list filter tabs with bottom border), `'segmented'` (pill segments inside a tinted track), `'side'` (vertical table-of-contents rows with a start border).

```tsx
<TabButton variant={'segmented'} isActive={tab === '7days'} onClick={onSelect}>{label}</TabButton>
```

### `OptionButton`

Selectable option in a list or group (category rows in a popover, theme choice). Wraps `Button` (`ghost`) with `isSelected` and `layout`: `'row'` (default, full-width borderless row with a tinted selected state) or `'bordered'` (compact bordered choice).

```tsx
<OptionButton layout={'bordered'} isSelected={theme === 'dark'} onClick={onDark}>{label}</OptionButton>
```

### `FieldButton`

Button that looks and sits like a form field (select and date-picker triggers, the reply prompt bar). Wraps `Button` (`secondary`) with `isPlaceholder` (muted text when nothing is chosen) and `size` (`'md'` default, `'lg'` for the larger prompt bar). Full width by default, content justified between; pass `w-auto` to shrink.

```tsx
<FieldButton isPlaceholder={!value}>{label}<ChevronDown className={'h-4 w-4 opacity-50'}/></FieldButton>
```

### `TileButton`

Whole-card clickable tile (profile settings tiles, support topic cards). Wraps `Button` with `align` (`'center'` default, `'start'`) and `look` (`'filled'` default, `'outlined'`, `'dashed'` for an add-new tile). The card content is the children; a per-item hover style may be passed in `className`.

```tsx
<TileButton look={'outlined'} align={'start'} onClick={onOpen}>{content}</TileButton>
```

## `badges/`

Every badge comes from here. Never import `@/components/ui/badge` (only this folder does) and never restyle a badge with `bg-*`/`text-*` classes at the call site. Tinted colors are the `--color-*-light` / `-deep` tokens.

### `Badge`

The design system's `.badge`: pill, 11px / 600, tinted background. Wraps `ui/badge`. Variants: `primary` (default), `secondary`, `accent`, `success`, `warning`, `destructive`, `neutral`, `onGradient` (translucent white, for use on the gradient hero/card). `badgeVariantStyles` is exported so other badge types reuse the same colors.

```tsx
<Badge variant={'success'}>{label}</Badge>
```

### `StatusBadge`

Badge with the design's dot prefix (status pills like "On track", live indicators). Wraps `Badge` with a 6px currentColor dot and a `pulse` prop for a live/pulsing dot. Takes the same `variant` prop.

```tsx
<StatusBadge variant={'warning'}>{label}</StatusBadge>
```

### `LabelBadge`

Uppercase, wide-tracked label pill (goal category, goal status ribbon). Wraps `Badge` with `size` (`'md'` default, `'sm'`). The data-driven color from `getCategoryColor` / status tokens is passed as `className`.

```tsx
<LabelBadge size={'sm'} className={getCategoryColor(goal.category)}>{label}</LabelBadge>
```

### `CountBadge`

Round 20px count bubble (notification count). Wraps `Badge`; takes the same `variant` prop. Position it with `className` (`absolute -end-1 -top-1`).

```tsx
<CountBadge className={'absolute -end-1 -top-1'}>{count}</CountBadge>
```

## `avatars/`

Every user avatar comes from here; never use `@/components/ui/avatar` elsewhere.

### `UserAvatar`

Round user image with initials fallback. Wraps `ui/avatar` with `size` (`'sm'` 32px, `'md'` 36px default, `'xl'` 96px with primary border for the profile card) and `tone` (`'soft'` tinted default, `'solid'` filled primary for chat and profile). Layout goes in `className` (`shrink-0`, `cursor-pointer`).

```tsx
<UserAvatar initials={initials} imageSrc={image} size={'xl'} tone={'solid'}/>
```

## `cards/`

Every card surface comes from here; never use `Card` from `@/components/ui/card`. The unstyled parts (`CardHeader`, `CardContent`, `CardTitle`, `CardDescription`) have no design-specific look and stay a direct `ui/card` import.

### `Card`

Wraps `ui/card` with `variant`: `default` (borderless, soft shadow), `elevated` (large shadow, auth forms), `section` (tinted section background, no shadow), `primary` (filled primary, white text). Layout classes (`mt-6`, `h-full`, `w-full max-w-md`) go in `className`.

```tsx
<Card variant={'elevated'} className={'w-full max-w-md'}>{content}</Card>
```

## `inputs/` design-system fields

Every single-line text field comes from `shared/inputs/Input`; only that file imports `@/components/ui/input`.

### `Input`

The design system's `.field-input` (`docs/design/designsystem.html`). Wraps `ui/input` with `variant` (`default`, `muted` tinted background, `card` white surface, `pill` fully rounded on a white surface (check-in custom activity), `chat` fully rounded muted field with a primary focus ring (the right padding for the send button goes in `className`), `support` bordered 1.5px rounded form field, `search` rounded-xl search pill), `size` (`'md'` default, `'lg'` h-11) and `isInvalid` (destructive border). Icon padding (`ps-9`, `ps-11`) goes in `className`.

```tsx
<Input variant={'muted'} isInvalid={!!error} value={value} onChange={onChange}/>
```

### `TextArea`

Multi-line counterpart of `Input`, wrapping `ui/textarea`; only that file imports it. `variant`: `default`, `muted`, `card`, `soft` (container-low tint), `support` (bordered 1.5px, rounded, taller); `resize`: `'none'` or `'vertical'` (unset keeps the browser default). Min-height for a specific form goes in `className`.

```tsx
<TextArea variant={'card'} resize={'none'} className={'min-h-30'} value={notes} onChange={onChange}/>
```

### `Slider`

The design system's mood slider (`docs/design/designsystem.html`): 4px track, 18px thumb filled with the slider colour and a 2.5px white ring, soft blue thumb shadow (`--shadow-slider-thumb`). Wraps `ui/slider`; only that file imports it. The look is applied through descendant selectors on the `ui/slider` parts (the `ui` file is read-only), so the `data-slot` attributes there must stay. `color` sets the range and thumb colour (default primary). Full width by default.

```tsx
<Slider value={[value]} onValueChange={onChange} min={1} max={10} color={color}/>
```

### `ScoreSlider`

A 1-10 score on `Slider` that can be unset: `value={null}` rests the thumb in the middle in a muted colour, and a tap or drag picks a score. Used by the signed-in `SliderCard` and the guest `GuestSlider`, so a default is never saved as an answer.

```tsx
<ScoreSlider value={score ?? null} color={color} label={label} onChange={onChange}/>
```

### `SearchInput`

Search field with its leading icon, wrapping `Input`. Owns the icon size and offset and the input padding, using logical `start`/`ps` so it mirrors in RTL. `variant`: `card` (default, community search), `header` (taller, rounded-lg, focus ring, app header), `pill` (large rounded search on the support page). `className` applies to the wrapper (`flex-1`, `w-64`, `mb-7`).

```tsx
<SearchInput variant={'pill'} value={query} onChange={onChange} placeholder={label} className={'mb-7'}/>
```

### `StatCard`

The design system's stat card (`docs/design/designsystem.html`): a `Card` holding a tinted icon, an uppercase label, the value (with an optional smaller `subValue`) and a description line. `iconBg` and `descriptionColor` are caller-supplied class strings because they are data-driven per stat. Used by the dashboard stats row. `insights/stats/StatCard` is a different element (a borderless tinted tile with a trend indicator and feature helpers), so it stays in `insights/`. The app's icon is 48px and left-aligned; the design's is a 32px icon above the value.

```tsx
<StatCard label={label} value={value} description={text} icon={<Flame/>} iconBg={'bg-warning-light'}/>
```

### `GradientCard`

The design system's gradient CTA surface ("Gradient CTA" in `docs/design/designsystem.html`): white text on the brand gradient. A plain `div`, separate from `Card` (no border or card padding). `variant`: `default` (rounded-2xl, p-6, left-to-right gradient; dashboard check-in prompt, progress insight) and `hero` (rounded-3xl, large padding, centered, deep-blue end, shadow; landing CTA). Layout (`relative overflow-hidden`, `mx-auto max-w-2xl`) goes in `className`. Buttons and badges placed on it use the `onGradient` variants.

```tsx
<GradientCard variant={'hero'} className={'relative mx-auto max-w-2xl overflow-hidden'}>{content}</GradientCard>
```

## Convention

One `shared/` wrapper is the sole consumer of a given `ui/` (shadcn) primitive when that primitive
needs project-specific behavior — drive variation through the wrapper's props, not scattered
overrides at each call site. Full pattern and rules: `~/Claude/work/projects/RULES.md` §Frontend
Components.

Keep this index up to date — add a row here in the same turn a new file/subfolder is added.

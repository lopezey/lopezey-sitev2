# Offset — design system

Written from the shipped `src/app/globals.css`. If the two ever disagree, the
CSS is right and this file is stale.

## The idea

Two of Eder's own drawings — `offset.webp` and `green-hair.webp` — use RGB
channel misregistration: a red ghost and a blue ghost flanking a black line.
The site takes that as its identity. Every emphasis, hover, focus and reveal is
some amount of _out of register_, resolving to _in register_.

The palette is sampled from the drawings rather than chosen: ink black, warm
bone grounds, hot crimson, hard blue, cyan skies.

## Color

Defined on `:root` in light, overridden in two places for dark: a
`prefers-color-scheme` block guarded by `:root:not([data-theme="light"])`, and
a `:root[data-theme="dark"]` block so an explicit choice wins in both
directions.

| Token             | Light     | Dark      |
| ----------------- | --------- | --------- |
| `--ground`        | `#f4f1ea` | `#111013` |
| `--ground-raised` | `#fbf9f4` | `#191820` |
| `--ink`           | `#141317` | `#f0ede6` |
| `--muted`         | `#5f5d66` | `#9b98a3` |
| `--rule`          | ink @ 14% | ink @ 18% |
| `--rule-strong`   | ink @ 32% | ink @ 38% |
| `--accent-r`      | `#d51a23` | `#ff3b45` |
| `--accent-b`      | `#1b4fe0` | `#4d7dff` |

Light is the native mode: most paintings sit on bone grounds and meet the page
without a card around them. Note that a few pieces (`witch-cat`, `offset`) have
pure-white grounds, so they read as a white plate on bone — deliberate, and
consistent with the printed-matter reference.

## Type

Three faces, one job each, all self-hosted at build time by `next/font/google`.

| Face                       | Variable            | Used for                                    |
| -------------------------- | ------------------- | ------------------------------------------- |
| Archivo (with `wdth` axis) | `--font-archivo`    | `.t-display`, `.t-head`, `.t-sub`, wordmark |
| Newsreader                 | `--font-newsreader` | body prose                                  |
| JetBrains Mono             | `--font-jetbrains`  | `.t-mono` — labels, years, mediums, filters |

Archivo **must** request `axes: ["wdth"]`. Without it only the weight axis
ships and the `font-stretch: 125%` in `.t-display` silently does nothing.

Classes: `.t-display` (clamp 2.75→6.5rem, uppercase, stretch 125%), `.t-head`,
`.t-sub`, `.t-mono` (11px, uppercase, 0.16em tracking), `.t-prose` (62ch),
`.t-prose-lg` (54ch).

## The offset

`--ox` is a registered custom property (`@property`, `<length>`). Registration
is what makes it _transitionable_ — an unregistered custom property would jump
between values instead of animating. Every split reads this one variable:

```css
text-shadow:
  var(--ox) 0 0 var(--accent-r),
  calc(var(--ox) * -1) 0 0 var(--accent-b);
```

| Class            | Behavior                                               |
| ---------------- | ------------------------------------------------------ |
| `.split`         | Wires up the shadow; `--ox: 0` at rest                 |
| `.split-on`      | Holds a permanent `0.055em` split — page titles        |
| `.split-hover`   | 2px on hover/focus                                     |
| `.link`          | 1.5px split plus an underline that draws from the left |
| `.btn` / `.chip` | 2px on hover; `.chip[aria-pressed="true"]` stays split |
| `.reveal`        | Text enters at 1.5px, always visible, settles to 0     |

Easing is `cubic-bezier(.16, 1, .3, 1)` throughout. Durations: 200ms
(controls), 240–320ms (hover), 320ms (reveals).

## Motion and reduced motion

Motion uses four gestures, all derived from the print metaphor:

- **Register** — the wordmark, headings, filtered plates, lightbox images, and
  footer mail begin slightly separated and settle into alignment. `Reveal.tsx`
  adds `.is-in` on first intersection; the CSS owns the motion. Content is never
  hidden while it waits, so scrolling cannot look like loading.
- **Draw** — `.rule-ticked` hairlines reveal from left to right on a
  `view(block)` timeline where supported. The complete static border is the
  fallback.
- **Develop** — photographs enter with lower saturation and contrast, then
  resolve to their natural image. Only photo-wall plates do this, on a view
  timeline; contact-sheet frames are simply there.
- **Press** — buttons, chips, cards, and action links move down by 1px while
  active. Work titles move 4px on hover/focus while their year and status gain
  a restrained channel split.

`--ease-register` is `cubic-bezier(.16, 1, .3, 1)`. Interaction motion stays
between 90 and 240ms; registration and entrance motion stays between 620 and
720ms. Hover and focus are treated as equivalent states throughout.

The navigation hairline is deliberately different: `Nav.tsx` writes
`--scroll-p` once per animation frame from the current scroll position. It is a
direct representation of visitor input rather than autonomous decoration, and
the blue channel trails the red at 0.94 scale.

Under `prefers-reduced-motion: reduce`, autonomous drawing rotation stops,
decorative animations and transforms are removed, photographs show at their
final color, and split text collapses to `--ox: 0` with no shadow. Content is
immediately visible. The user-driven scroll hairline remains.

## Layout

`.wrap` (78rem) contains page content; `.section` supplies vertical rhythm.
`.rule-ticked` is a hairline with a registration tick at each end.

**The navigation** is not a bar. The wordmark sits in the top-left margin and
the plate index in the bottom-right one; `.footer` leaves room so the index
never covers its links. The plate label beside the wordmark (`PlateMenu`) slides
the other plates out on hover, click or keyboard, as a second way around; it is
hidden below 56rem. Below 46rem both move to a two-line strip at the top.
Labels (`.t-mono`) are 13px and label links answer taps past their text.

**The drawings wall** (`.gallery-drawing`) hangs three to a row from 56rem, at
three sizes and staggered heights, and two across below that with the right
column lower. The lightbox is where a drawing is seen large.

**Project pictures** (`ShotViewer`) are one large picture with a strip of
thumbnails under it. It takes the place of the cover, never advances by itself,
and the large picture opens the lightbox. Set `shots` on a project to use it.

**The photograph wall** (`.gallery-photo`) is a 12-column grid with a
six-position rhythm — `.plate-0` … `.plate-5` — applied from the index within
the _filtered_ list.
Composition therefore survives filtering rather than being attached to any
particular piece. Below 48rem every plate is full width.

`Wall.tsx` is shared by the drawings and the photographs. Both content types
satisfy `Piece` (`src/lib/wall.ts`) and supply their own caption function and
filter axes, so there is one implementation of the layout, the filtering and
the lightbox rather than two that drift.

**The contact sheet** (`.sheet`) is the home page's photographs band: uniform
3:2 crops with frame numbers, borrowing the proof-sheet idiom. It is
deliberately not a second copy of the drawings reel — two identical scrollers
back to back would read as filler, and the sheet is a photographic form that
earns its own place.

**The drawings teaser** is a responsive grid: four columns above 64rem and two
columns at narrower widths. All four active drawings remain visible without a
hidden horizontal scroller. Each item uses a fixed 4:5 reservation with
`object-fit: contain` and a two-line caption reserve. Each caption is positioned
14px below the visible artwork using its source aspect ratio; any unused
reservation falls below the caption and blends into the page. That keeps each
grid row stable when portrait and landscape work are mixed.
The teaser deals four new drawings every eight seconds while it is visible,
and always waits the full eight seconds before the first deal. The first four
are random too, dealt on load while the section is still below the fold. It
pauses while offscreen, in a hidden tab, on hover, on keyboard focus, or when
reduced motion is requested. A deal is committed only after every candidate
image decodes; a failed preload leaves the current set and queue untouched.
The queue shows every unseen drawing before it refills.

Note `html { overflow-x: clip }`. `clip` rather than `hidden` is retained as a
defensive guard for offset channel effects because a scrolling ancestor would
break the sticky navigation.

Axes are built with `axisFrom`, which returns `null` when a grouping yields
fewer than two values — that is what keeps the photo wall from showing a lone
"2025" chip. Because `caption` and each axis's `match` are functions, and
functions cannot be passed from a server component to a client one, each wall
has a thin `"use client"` binder (`ArtWall`, `PhotoWall`) that imports its own
content directly. The page components just render those.

Avoid the "1px gap over a colored container background" trick for card seams:
it paints any empty trailing cell as a solid block when the item count doesn't
fill the last row. Use `border-top` on the items instead — see `.index-col` and
`.spec`.

## Theming mechanics

An inline script in `<head>` (in `layout.tsx`) sets `data-theme` from
`localStorage` during HTML parsing, before first paint. Three things are
load-bearing:

1. `suppressHydrationWarning` on `<html>` — without it React treats the
   script's mutation as a hydration error and re-renders, discarding it.
2. `ThemeToggle` re-applies the attribute in a layout effect, covering React
   Strict Mode's dev-only remount which resets `<html>` to its JSX attributes.
3. The toggle rewrites the `<meta name="theme-color">` tags. The static tags
   from `viewport` follow the OS only, so they'd be wrong after a manual
   override.

The toggle renders **both** labels (`.when-light` / `.when-dark`) and lets CSS
pick one. That keeps the control correct before hydration and leaves React
nothing to mismatch on.

An explicit toggle also adds `theme-changing` to `<html>` for 280ms. Only the
page chrome, structural rules, controls, and text colors transition; artwork
and media are excluded so a theme change never looks like an image reload.

## Images

The site is `output: "export"` with `images.unoptimized`, under which
next/image emits no `srcSet` and deletes any that is passed to it (see
`get-img-props.js`). So every gallery image is a plain `<img>`, and the widths
are generated at ingest time where sharp is already open.

`scripts/variants.mjs` writes `name-640.webp` and friends beside each original
for every configured ladder step narrower than it; `srcSetFor()` in
`src/lib/wall.ts` builds the matching `srcSet`. Both read widths and the
near-duplicate threshold from `config/image-variants.json`. `npm run variants`
rebuilds every derivative.

## Gallery URLs

Filters and the open plate live in the query string: `?year=2025`,
`?plate=red-glove`, in that order. Filters `replaceState` (choosing one is not
a navigation); opening a plate `pushState`s, so Back closes it; paging inside
the lightbox rewrites that one entry rather than stacking thirteen. A `plate`
that its own filters would hide wins — the filters are dropped rather than
serving a dead link.

This is read from `location.search` in an effect, not with `useSearchParams`:
that hook forces everything below the nearest Suspense boundary to be
client-rendered, which would take all thirteen drawings out of the exported
HTML. The wall is the page's content, so it stays prerendered.

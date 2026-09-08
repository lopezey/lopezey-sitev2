# Offset — design system

Written from the shipped `src/app/globals.css`. If the two ever disagree, the
CSS is right and this file is stale.

## The idea

Two of Eder's own drawings — `offset.webp` and `green-hair.webp` — use RGB
channel misregistration: a red ghost and a blue ghost flanking a black line.
The site takes that as its identity. Every emphasis, hover, focus and reveal is
some amount of *out of register*, resolving to *in register*.

The palette is sampled from the drawings rather than chosen: ink black, warm
bone grounds, hot crimson, hard blue, cyan skies.

## Colour

Defined on `:root` in light, overridden in two places for dark: a
`prefers-color-scheme` block guarded by `:root:not([data-theme="light"])`, and
a `:root[data-theme="dark"]` block so an explicit choice wins in both
directions.

| Token | Light | Dark |
|---|---|---|
| `--ground` | `#f4f1ea` | `#111013` |
| `--ground-raised` | `#fbf9f4` | `#191820` |
| `--ink` | `#141317` | `#f0ede6` |
| `--muted` | `#5f5d66` | `#9b98a3` |
| `--rule` | ink @ 14% | ink @ 18% |
| `--rule-strong` | ink @ 32% | ink @ 38% |
| `--accent-r` | `#d51a23` | `#ff3b45` |
| `--accent-b` | `#1b4fe0` | `#4d7dff` |
| `--cyan` | `#28c8e8` | `#28c8e8` |

Light is the native mode: most paintings sit on bone grounds and meet the page
without a card around them. Note that a few pieces (`witch-cat`, `offset`) have
pure-white grounds, so they read as a white plate on bone — deliberate, and
consistent with the printed-matter reference.

`--cyan` is defined and reserved but currently unused in the UI; it exists so a
third channel is available without re-deriving it.

## Type

Three faces, one job each, all self-hosted at build time by `next/font/google`.

| Face | Variable | Used for |
|---|---|---|
| Archivo (with `wdth` axis) | `--font-archivo` | `.t-display`, `.t-head`, `.t-sub`, wordmark |
| Newsreader | `--font-newsreader` | body prose |
| JetBrains Mono | `--font-jetbrains` | `.t-mono` — labels, years, mediums, filters |

Archivo **must** request `axes: ["wdth"]`. Without it only the weight axis
ships and the `font-stretch: 125%` in `.t-display` silently does nothing.

Classes: `.t-display` (clamp 2.75→6.5rem, uppercase, stretch 125%), `.t-head`,
`.t-sub`, `.t-mono` (11px, uppercase, 0.16em tracking), `.t-prose` (62ch),
`.t-prose-lg` (54ch).

## The offset

`--ox` is a registered custom property (`@property`, `<length>`). Registration
is what makes it *transitionable* — an unregistered custom property would jump
between values instead of animating. Every split reads this one variable:

```css
text-shadow:
  var(--ox) 0 0 var(--accent-r),
  calc(var(--ox) * -1) 0 0 var(--accent-b);
```

| Class | Behaviour |
|---|---|
| `.split` | Wires up the shadow; `--ox: 0` at rest |
| `.split-on` | Holds a permanent `0.055em` split — page titles |
| `.split-hover` | 2px on hover/focus |
| `.link` | 1.5px split plus an underline that draws from the left |
| `.btn` / `.chip` | 2px on hover; `.chip[aria-pressed="true"]` stays split |
| `.reveal` | Enters at 3px + 14px offset, settles to 0 |
| `.reveal-img` | Images can't take a text-shadow, so they settle by transform only |

Easing is `cubic-bezier(.16, 1, .3, 1)` throughout. Durations: 200ms
(controls), 240–320ms (hover), 620–720ms (reveals).

## Motion and reduced motion

`Reveal.tsx` adds `.is-in` on first intersection; the CSS does the rest. It
starts visible if `IntersectionObserver` is unavailable, so a failed observer
can never leave the page blank.

**Scroll-driven registration.** Where the engine supports scroll timelines
(`@supports (animation-timeline: scroll())`), two gestures run off the main
thread:

- the nav hairline reports scroll travel from `scroll(root block)`, with the
  blue channel scaled to 0.94 so it trails the red;
- section headings in `.band-head` enter at `--ox: 0.19em` and pull into the
  resting `0.055em` across `entry 15% cover 38%` on a `view(block)` timeline —
  the press finding its registration, scrubbed by the scroll rather than timed.

Both are written with animation **longhands**. The `animation` shorthand resets
`animation-duration` to `0s`, and a scroll-driven animation needs the initial
`auto` for its duration to mean "the length of the timeline"; with the
shorthand it silently sits on its first frame. `Nav.tsx` keeps its scroll
listener as the fallback and stands down when `CSS.supports` reports the
timeline, so Firefox still gets the hairline and nobody pays for it twice.

Hover and focus are treated as one state throughout — `.plate:focus-within`
alongside `.plate:hover`, and so on. The split is the whole feedback language,
so a keyboard must not get less of it than a mouse.

Under `prefers-reduced-motion: reduce` every split collapses to `--ox: 0` with
`text-shadow: none`, transforms are removed, reveals become a plain opacity
change, and the heading gesture is switched off. The scroll hairline is
deliberately left running: it reports the visitor's own scrolling, the way a
scrollbar does, rather than moving on its own.

## Layout

`.wrap` (78rem) and `.wrap-narrow` (46rem); `.section` for vertical rhythm.
`.rule-ticked` is a hairline with a registration tick at each end.

**The wall** (`.gallery`) is a 12-column grid with a six-position rhythm —
`.plate-0` … `.plate-5` — applied from the index within the *filtered* list.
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

Note `html { overflow-x: clip }`. Setting `overflow-x: hidden` on `body` alone
does not work: with `html` visible the spec propagates body's overflow to the
viewport and body itself computes to visible, so the bleeding teaser strip
still widened the document. `clip` rather than `hidden` because `hidden` on an
ancestor would break the sticky nav.

Axes are built with `axisFrom`, which returns `null` when a grouping yields
fewer than two values — that is what keeps the photo wall from showing a lone
"2025" chip. Because `caption` and each axis's `match` are functions, and
functions cannot be passed from a server component to a client one, each wall
has a thin `"use client"` binder (`ArtWall`, `PhotoWall`) that imports its own
content directly. The page components just render those.

Avoid the "1px gap over a coloured container background" trick for card seams:
it paints any empty trailing cell as a solid block when the item count doesn't
fill the last row. Use `border-top` on the items instead — see `.now-grid` and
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

## Images

The site is `output: "export"` with `images.unoptimized`, under which
next/image emits no `srcSet` and deletes any that is passed to it (see
`get-img-props.js`). So every gallery image is a plain `<img>`, and the widths
are generated at ingest time where sharp is already open.

`scripts/variants.mjs` writes `name-640.webp` and friends beside each original
for every ladder step narrower than it; `srcSetFor()` in `src/lib/wall.ts`
builds the matching `srcSet`. Nothing about variants is recorded in the
manifests — both sides derive the filename the same way, and the two ladders
agreeing is the contract. `npm run variants` rebuilds them all.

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

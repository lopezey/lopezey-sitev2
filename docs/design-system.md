# Design system

## Design read

Developer portfolio for recruiters and fellow builders, with a dark-tech / editorial
language, built on Tailwind v4 + Geist. `/art` flips to a warm paper surface and keeps
the same type and accent, so it reads as a different room in the same house.

Dials: `DESIGN_VARIANCE 8` · `MOTION_INTENSITY 6` · `VISUAL_DENSITY 3`.

## Two surfaces, one accent

Tokens live in `src/app/globals.css`. The `ink` surface is the default and is set on
`<html data-surface="ink">`. The `gallery` surface is set on a wrapper `<div>` in
`src/app/art/page.tsx`; because the tokens are CSS custom properties they cascade, so
every `bg-base` / `text-ink` / `border-line` inside that wrapper resolves to the warm
values with no component changes.

| Token              | ink       | gallery   |
| ------------------ | --------- | --------- |
| `--surface-base`   | `#0b0b0c` | `#efe9df` |
| `--surface-raised` | `#141416` | `#f6f2ea` |
| `--surface-sunken` | `#08080a` | `#e5ddd0` |
| `--line`           | `#26262a` | `#d3c9b8` |
| `--text`           | `#ededec` | `#221f1a` |
| `--text-muted`     | `#8f8f8a` | `#5e574c` |
| `--accent`         | `#e8552a` | `#c4401b` |

Ember is the only accent on the site. No second hue anywhere. No pure black or pure
white. The accent shifts one step darker on the gallery surface purely to hold contrast
against paper; it is the same colour identity.

## Type

Geist Sans for everything, Geist Mono for metadata (years, stack, role, labels). Two
families, no third. Display sizes use `tracking-tighter` and tight leading; body uses
`leading-relaxed` capped at `62ch`.

## Shape and motion

One radius scale: cards `14px` (`rounded-card`), inputs and gallery thumbnails `8px`
(`rounded-input`), interactive controls full pill. One easing curve
(`cubic-bezier(0.16, 1, 0.3, 1)`, exposed as `ease-out-expo`) and three durations
(150ms / 320ms / 620ms).

Motion is limited to three things, each with a reason:

- Scroll reveal on work items (sequences the page, `src/components/Reveal.tsx`)
- Hover response on project cards and links (feedback that a thing is clickable)
- Lightbox fade (state transition)

Everything collapses under `prefers-reduced-motion: reduce`, both via the global CSS
block and via `useReducedMotion()` in the two client components.

## Rules this codebase follows

- No raw hex in components. Colours come from tokens only.
- One CTA intent per page. "Get in touch" is the only contact label on the site.
- Every interactive element has a `:focus-visible` ring, defined once globally.
- Images carry explicit `width` and `height` to hold layout, and `loading="lazy"`
  below the fold. `next/image` optimisation is off because the site is statically
  exported, so plain `<img>` is the honest choice.

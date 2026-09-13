# Site Motion System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a cohesive misregistered-print motion system while making the home-page Drawings reel geometrically stable across every periodic deal.

**Architecture:** Keep motion dependency-free: CSS owns timing, easing, keyframes, and reduced-motion overrides, while the existing client components expose only the state needed to restart interaction-driven gestures. Pure rotation decisions and wrapped lightbox navigation live in small tested helpers; existing viewport and URL ownership remain in `Reveal`, `Wall`, and `Lightbox`.

**Tech Stack:** Next.js 16.3.4 App Router, React 19.2.8, TypeScript, global CSS, Node `assert`, static export

**Spec:** `docs/superpowers/specs/2026-09-13-site-motion-system-design.md`

## Global Constraints

- Do not add an animation library, route-transition framework, canvas renderer, or state library.
- Use only opacity, transforms, filters, and the registered `--ox` property for animation; never animate layout dimensions or spacing.
- Use `cubic-bezier(0.16, 1, 0.3, 1)` for registration motion.
- Keep interaction durations between 90ms and 240ms and entrance durations between 520ms and 760ms.
- Preserve all artwork with `object-fit: contain`; do not crop Drawings teaser images.
- `prefers-reduced-motion: reduce` disables autonomous rotation and all decorative motion.
- Hover treatments require equivalent keyboard focus treatments.
- Preserve the static export, hand-built image `srcSet`, gallery query-string behavior, lightbox focus handling, and US English copy.

---

## File map

- `src/lib/motion.ts`: pure predicates and wrapped-index logic shared by interactive motion.
- `src/lib/motion.test.mjs`: Node assertions for reduced-motion rotation policy and wrapped navigation.
- `src/lib/deal.ts`: existing shuffled drawing queue.
- `src/lib/deal.test.mjs`: existing queue regression test.
- `src/components/DrawingTeaser.tsx`: periodic deals, preload success handling, fixed deal keys, and pause state.
- `src/components/Reveal.tsx`: existing viewport entry boundary; retain its public API unless a rule fallback requires a new variant.
- `src/components/Nav.tsx`: page-entry wordmark state and existing scroll progress.
- `src/components/Wall.tsx`: filter revision that restarts one coordinated gallery registration.
- `src/components/Plate.tsx`: filtered-plate class/revision input.
- `src/components/Lightbox.tsx`: navigation direction and adjacent image preload.
- `src/components/ThemeToggle.tsx`: temporary theme-transition class around an explicit toggle.
- `src/app/globals.css`: motion tokens, fixed teaser frame, all keyframes, interaction states, and reduced-motion rules.
- `docs/design-system.md`: document the shipped motion grammar and stable reel.

---

### Task 1: Pure motion decisions

**Files:**
- Create: `src/lib/motion.ts`
- Create: `src/lib/motion.test.mjs`

**Interfaces:**
- Produces: `shouldRotate(state: RotationState): boolean`
- Produces: `wrappedIndex(index: number, delta: number, count: number): number`

- [ ] **Step 1: Write the failing helper tests**

```js
import assert from "node:assert/strict";

const motion = await import("./motion.ts");

assert.equal(typeof motion.shouldRotate, "function");
assert.equal(typeof motion.wrappedIndex, "function");

assert.equal(
  motion.shouldRotate({
    visible: true,
    paused: false,
    hidden: false,
    reducedMotion: false,
  }),
  true,
);

for (const blocked of [
  { visible: false },
  { paused: true },
  { hidden: true },
  { reducedMotion: true },
]) {
  assert.equal(
    motion.shouldRotate({
      visible: true,
      paused: false,
      hidden: false,
      reducedMotion: false,
      ...blocked,
    }),
    false,
  );
}

assert.equal(motion.wrappedIndex(0, -1, 5), 4);
assert.equal(motion.wrappedIndex(4, 1, 5), 0);
assert.equal(motion.wrappedIndex(2, 1, 5), 3);
assert.equal(motion.wrappedIndex(2, 1, 0), -1);
```

- [ ] **Step 2: Run the tests and observe the missing-module failure**

Run: `node --no-warnings src/lib/motion.test.mjs`

Expected: FAIL because `src/lib/motion.ts` does not exist.

- [ ] **Step 3: Implement the pure helpers**

```ts
export type RotationState = {
  visible: boolean;
  paused: boolean;
  hidden: boolean;
  reducedMotion: boolean;
};

export function shouldRotate(state: RotationState) {
  return (
    state.visible &&
    !state.paused &&
    !state.hidden &&
    !state.reducedMotion
  );
}

export function wrappedIndex(index: number, delta: number, count: number) {
  if (count <= 0) return -1;
  return (index + delta + count) % count;
}
```

- [ ] **Step 4: Run both pure test files**

Run: `node --no-warnings src/lib/motion.test.mjs && node --no-warnings src/lib/deal.test.mjs`

Expected: both print their success messages and exit 0.

- [ ] **Step 5: Commit the helper boundary**

```bash
git add src/lib/motion.ts src/lib/motion.test.mjs
git commit -m "test: define site motion decisions"
```

---

### Task 2: Stable, preload-safe Drawings reel

**Files:**
- Modify: `src/components/DrawingTeaser.tsx`
- Modify: `src/app/globals.css`
- Test: `src/lib/motion.test.mjs`
- Test: `src/lib/deal.test.mjs`

**Interfaces:**
- Consumes: `shouldRotate` from Task 1.
- Consumes: `dealFromQueue` and `{ dealt, remainingIds }` from `src/lib/deal.ts`.
- Produces: a fixed-height `4 / 5` teaser frame and two-line caption reserve.

- [ ] **Step 1: Extend the failing rotation-policy test**

Add a case proving reduced motion blocks rotation even when the reel is visible:

```js
assert.equal(
  motion.shouldRotate({
    visible: true,
    paused: false,
    hidden: false,
    reducedMotion: true,
  }),
  false,
);
```

Temporarily change `shouldRotate` to ignore `reducedMotion`, run the test, and
confirm this assertion fails. Restore the correct implementation and confirm it
passes.

- [ ] **Step 2: Make preloading return success**

Change `preloadDrawings` to resolve `true` only when every candidate decodes:

```ts
async function preloadDrawings(nextDrawings: Drawing[]) {
  const results = await Promise.all(
    nextDrawings.map(async (drawing) => {
      const image = new Image();
      const srcSet = srcSetFor(drawing);
      image.sizes = teaserSizes;
      if (srcSet) image.srcset = srcSet;
      image.src = drawing.src;
      try {
        await image.decode();
        return true;
      } catch {
        return false;
      }
    }),
  );
  return results.every(Boolean);
}
```

Only assign `queueRef`, `idsRef`, and React state after a successful preload.
On failure, release `loadingRef` and retain the currently visible set.

- [ ] **Step 3: Apply the pure rotation policy**

Capture the media query once in the effect and replace the local condition:

```ts
const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function canRotate() {
  return shouldRotate({
    visible: activeRef.current,
    paused: pausedRef.current,
    hidden: document.hidden,
    reducedMotion,
  });
}
```

Reduced-motion visitors keep the server-rendered initial set and receive no
interval. Normal motion keeps the current immediate first deal and eight-second
cycle.

- [ ] **Step 4: Fix the reel geometry without cropping**

Add these rules, retaining the existing channel overlays and mobile edge
behavior:

```css
.teaser-image {
  aspect-ratio: 4 / 5;
}

.teaser-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: left top;
}

.plate-caption {
  min-height: calc(2 * 1.55em);
}
```

The absolutely positioned red/blue channels continue to fill the same frame.

- [ ] **Step 5: Verify geometry across four deals in the browser**

At 1280px and 390px, record the Drawings strip height and the Photographs
section top, wait through four eight-second deals including `mirrored`, and
compare the measurements. Expected: both values remain unchanged; no artwork
is cropped; the mobile first card remains aligned with the heading.

- [ ] **Step 6: Commit the stable reel**

```bash
git add src/components/DrawingTeaser.tsx src/app/globals.css src/lib/motion.test.mjs src/lib/deal.test.mjs
git commit -m "fix: stabilize rotating drawing reel"
```

---

### Task 3: Shared registration primitives and structural entrances

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/components/Nav.tsx`
- Modify: `src/components/Reveal.tsx` only if the CSS view-timeline fallback cannot remain static.

**Interfaces:**
- Produces: CSS tokens `--motion-register`, `--motion-enter`, `--ease-register`.
- Preserves: `Reveal` props and the `--reveal-delay` contract.

- [ ] **Step 1: Add motion tokens and tighten existing reveals**

Define tokens in `:root`, replace repeated registration timings, and reduce the
text/image entrance translations from 14/18px to 8/10px. Keep opacity and
`--ox` settling behavior intact.

```css
:root {
  --ease-register: cubic-bezier(0.16, 1, 0.3, 1);
  --motion-press: 160ms;
  --motion-register: 620ms;
  --motion-enter: 720ms;
}
```

- [ ] **Step 2: Add rule drawing where view timelines are supported**

Use a background layer rather than animating width or replacing the existing
tick pseudo-elements:

```css
@supports (animation-timeline: view()) {
  .rule-ticked {
    border-top-color: transparent;
    background: linear-gradient(var(--rule), var(--rule)) left top / 100% 1px
      no-repeat;
    animation-name: rule-draw;
    animation-duration: auto;
    animation-timing-function: linear;
    animation-fill-mode: both;
    animation-timeline: view(block);
    animation-range: entry 8% cover 28%;
  }
}

@keyframes rule-draw {
  from { background-size: 0 1px; }
  to { background-size: 100% 1px; }
}
```

Engines without view timelines retain the complete static border.

- [ ] **Step 3: Register the wordmark once and refine active navigation**

Add a page-entry keyframe to `.wordmark` and transition the active nav item's
color/offset. Do not add looping motion to the fixed navigation.

- [ ] **Step 4: Extend the reduced-motion block**

Explicitly remove `wordmark-register`, `rule-draw`, reveal transforms, and all
scroll-linked heading animations while retaining the user-driven scroll
hairline.

- [ ] **Step 5: Browser-check entry and fallback states**

Verify wordmark, rules, and headings at desktop/mobile widths. In an emulated
reduced-motion context, verify content is immediately visible and computed
animation names are `none` except the scroll indicator.

- [ ] **Step 6: Commit the shared primitives**

```bash
git add src/app/globals.css src/components/Nav.tsx src/components/Reveal.tsx
git commit -m "feat: add registration motion primitives"
```

---

### Task 4: Work, gallery, and contact-sheet interactions

**Files:**
- Modify: `src/components/Wall.tsx`
- Modify: `src/components/Plate.tsx`
- Modify: `src/app/globals.css`

**Interfaces:**
- Produces: `revision?: number` on `Plate`.
- Preserves: filter selection, URL replacement, count announcements, plate IDs, and lightbox indices.

- [ ] **Step 1: Add a filter revision without changing URL behavior**

In `Wall`, add `const [filterRevision, setFilterRevision] = useState(0)`. After
`choose` and `clearAll` update selection, increment the revision. Render plates
with a revision-bearing key and prop:

```tsx
<Plate
  key={`${filterRevision}-${piece.id}`}
  revision={filterRevision}
  piece={piece}
  index={i}
  caption={caption(piece)}
  onOpen={open}
  eager={i < 2}
/>
```

In `Plate`, append `plate-filtered` only when `revision > 0`, using an explicit
array plus `.filter(Boolean).join(" ")` so formatting cannot remove class
separators.

- [ ] **Step 2: Add coordinated filtered-plate registration**

Animate `.plate-filtered` once using opacity, a 6px translation, and a small
`--ox` caption split. Stagger by `index % 6` with 45ms increments. Do not
animate removal or grid dimensions. Give `.filter-count` a fixed numeric width
with tabular figures so its text update does not move adjacent content.

Add a restrained red/blue image-channel response to drawing plates on
`.plate:hover` and `.plate:focus-within`. Reuse the teaser channel colors and
keep the key image fully opaque so the effect never obscures the artwork.

- [ ] **Step 3: Add Work row interaction**

On `.work-row:hover` and `.work-row:focus-visible`, translate only the title by
4px and set year/status `--ox` to 1.5px. Add the same visible focus behavior
without suppressing the existing outline. Project hero images keep their
existing `Reveal` wrapper but settle from a small `scale(1.01)` registration;
previous/next project links receive the same Press behavior as ordinary links.

- [ ] **Step 4: Add photograph development**

Start contact-sheet and photo-wall images at lower saturation/contrast within
their existing reveal wrapper, then transition filters to `none` on `.is-in`.
Add a maximum `scale(1.025)` on hover and focus, clipped by the existing image
frame.

- [ ] **Step 5: Verify filtering and input parity**

Use year and medium filters, confirm the URL/query count and visible IDs remain
correct, then open a filtered plate. Check mouse hover and keyboard focus on
Work, drawing, and photo items at 390px and desktop widths.

- [ ] **Step 6: Commit gallery and list motion**

```bash
git add src/components/Wall.tsx src/components/Plate.tsx src/app/globals.css
git commit -m "feat: animate work and gallery interactions"
```

---

### Task 5: Directional, preload-safe lightbox navigation

**Files:**
- Modify: `src/components/Lightbox.tsx`
- Modify: `src/app/globals.css`
- Test: `src/lib/motion.test.mjs`

**Interfaces:**
- Consumes: `wrappedIndex` from Task 1.
- Produces: `direction: "previous" | "next"` local lightbox state.
- Preserves: `onIndex(next: number)`, URL replacement, focus trap, and body scrollbar compensation.

- [ ] **Step 1: Mutation-check wrapped navigation**

Temporarily remove the modulo behavior from `wrappedIndex`, run
`node --no-warnings src/lib/motion.test.mjs`, and confirm the first/last wrap
assertions fail. Restore the correct helper and confirm they pass.

- [ ] **Step 2: Track direction and preload neighbors**

Replace the inline index arithmetic with `wrappedIndex`. Before calling
`onIndex`, set direction from the delta. Add an effect keyed by `items`,
`index`, and `count` that creates `Image` objects for the previous and next
piece using `srcSetFor` and `sizes = "90vw"`.

- [ ] **Step 3: Restart animation on each piece**

Key the figure by `piece.id` and add either `lb-next` or `lb-previous`. The next
keyframe enters from `translateX(12px)`; previous enters from `-12px`. Both
fade from 0.35 to 1 over 280ms and leave the caption in the same fixed flow.

Add `closing` state and a `requestClose` callback. Explicit Close, Escape, and
backdrop actions set `closing`, wait 180ms for `.lb.is-closing` to fade the
backdrop, and then call the existing `onClose`. Clear the close timer on
unmount. A browser Back navigation may unmount immediately but must retain its
existing URL and focus behavior.

- [ ] **Step 4: Verify dialog behavior**

Open from a filtered and unfiltered wall. Verify buttons, arrow keys, wrapping,
Escape, backdrop close, Back-button close, focus restoration, and no body
horizontal jump. Confirm adjacent navigation never exposes a blank image.

- [ ] **Step 5: Commit lightbox motion**

```bash
git add src/components/Lightbox.tsx src/app/globals.css src/lib/motion.test.mjs
git commit -m "feat: animate lightbox navigation"
```

---

### Task 6: Theme, controls, and footer finish

**Files:**
- Modify: `src/components/ThemeToggle.tsx`
- Modify: `src/app/globals.css`

**Interfaces:**
- Produces: temporary `theme-changing` class on `<html>` for 280ms.
- Preserves: pre-hydration theme script, `data-theme`, local storage, and theme-color metadata.

- [ ] **Step 1: Wrap explicit theme changes**

Before applying `data-theme`, add `theme-changing` to the root. Remove any
previous timer, set the theme and metadata, then remove the class after 280ms.
Clean up the timer on unmount. Do not apply the class during initial theme
resolution.

- [ ] **Step 2: Scope color transitions**

While `html.theme-changing` is present, transition background, color, and
border-color on the document chrome and structural rules. Explicitly exclude
`img`, `.teaser-channel`, and media from filter/opacity transitions.

- [ ] **Step 3: Add Press feedback**

Give buttons, chips, and action links a 1px translation only during `:active`,
lasting no more than 90ms. Preserve the existing red/blue hover and focus
treatments.

- [ ] **Step 4: Apply the footer entrance**

Reuse the shared rule Draw behavior. Register `.footer-mail` on footer entry
through the existing split primitive and a supported `view(block)` timeline
covering `entry 10%` through `cover 32%`; engines without view timelines show
the final static state. Do not animate the external link list until
hover/focus.

- [ ] **Step 5: Verify repeated theme changes**

Reload in each saved theme, toggle repeatedly, and confirm no hydration flash,
image fade, stale label, or incorrect browser theme color. Check reduced motion
for immediate color changes.

- [ ] **Step 6: Commit the finishing interactions**

```bash
git add src/components/ThemeToggle.tsx src/app/globals.css
git commit -m "feat: finish theme and control motion"
```

---

### Task 7: Documentation and full verification

**Files:**
- Modify: `docs/design-system.md`

**Interfaces:**
- Documents the final motion grammar, fixed frame, rotation pauses, and reduced-motion behavior.

- [ ] **Step 1: Update the design-system documentation**

Replace the current motion section with the four gestures—Register, Draw,
Develop, Press—and document the `4 / 5` teaser frame, eight-second full-queue
rotation, preload failure behavior, and reduced-motion stop.

- [ ] **Step 2: Run the complete automated suite**

```bash
node --no-warnings src/lib/deal.test.mjs
node --no-warnings src/lib/motion.test.mjs
npm run lint
npm run build
npm run check:site
git diff --check
```

Expected: both helper tests print success, lint reports no errors, all 19
static routes build, the site checker passes all 13 exported pages, and the
diff check emits no errors.

- [ ] **Step 3: Run responsive browser verification**

At 1280×720 and 390×844, verify the acceptance list from the spec. Capture
screenshots of the home Drawings/Photographs boundary, Work interactions,
filtered Art wall, photo wall, lightbox, theme change, and footer. Reset the
temporary viewport after testing.

- [ ] **Step 4: Review the final diff**

Confirm the diff contains no unrelated changes and does not include
`.claude/settings.local.json`. Confirm every new dynamic class list uses
`filter(Boolean).join(" ")` or a complete literal rather than relying on a
leading whitespace fragment.

- [ ] **Step 5: Commit documentation**

```bash
git add docs/design-system.md
git commit -m "docs: document site motion language"
```

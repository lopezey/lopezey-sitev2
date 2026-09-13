# Site motion system design

Date: September 13, 2026

## Purpose

Give lopezey.com a cohesive motion language based on its existing offset-print
identity while keeping the artwork, text, and page geometry comfortable to
look at. Motion should explain an entrance, a state change, or an interaction.
It should not make the site feel permanently unstable.

This design also fixes the home-page Drawings reel moving the Photographs band
up and down whenever a new set contains a different mix of portrait and square
artwork.

## Direction

The approved direction is **expressive misregistered print**: red and blue
channels briefly separate, then settle into registration. It extends the
existing visual language instead of introducing unrelated fades, floating
cards, or decorative parallax.

The existing palette and type system remain unchanged:

- Ground: `#f4f1ea` in light mode and `#111013` in dark mode
- Ink: `#141317` in light mode and `#f0ede6` in dark mode
- Registration red: `#d51a23` / `#ff3b45`
- Registration blue: `#1b4fe0` / `#4d7dff`
- Archivo for display text, Newsreader for prose, and JetBrains Mono for data

### Alternatives considered

1. **Expressive misregistered print — selected.** Purposeful motion appears
   throughout the site, but each component moves only for entrance or
   interaction. This fits the site's artwork-derived identity.
2. **Minimal registration.** Keep only the existing heading and hover effects.
   This is calmer, but it does not meet the request for a noticeably more
   animated site.
3. **Continuous full-glitch treatment.** Keep channels, rules, and images in
   constant motion. This is visually loud, competes with the work, makes text
   harder to read, and is not recommended.

## Motion grammar

Four named gestures will cover the site. New one-off animations should use one
of these rather than inventing a fifth visual language.

| Gesture  | Meaning                                                         | Typical duration |
| -------- | --------------------------------------------------------------- | ---------------- |
| Register | Red/blue channels converge into the key image or text           | 520–720ms        |
| Draw     | A structural rule grows from left to right                      | 480–620ms        |
| Develop  | A photograph moves from low contrast into its finished exposure | 620–760ms        |
| Press    | A control responds to hover, focus, or activation               | 90–240ms         |

The shared easing remains `cubic-bezier(0.16, 1, 0.3, 1)`. Staggers within a
group stay between 45ms and 90ms. No animation may change layout properties
such as width, height, padding, or margin; motion uses opacity, transforms,
filters, and the registered `--ox` custom property.

## Stable Drawings reel

### Root cause

The reel gives every item a fixed width but lets each image keep its natural
height. A shuffled set containing the tall `mirrored` piece makes the grid row
taller than a set of square drawings. Since the Photographs section follows in
normal flow, its vertical position jumps whenever the reel's tallest item
changes.

### New frame

Every teaser item will use a fixed `4 / 5` exhibition frame. Images use
`object-fit: contain` and a top-left origin, so no artwork is cropped. The page
ground shows through unused space. Captions receive a fixed two-line reserve.
Together, the image frame and caption reserve make the reel's block height
constant across every shuffled set and viewport.

The current responsive behavior remains:

- Desktop shows four cards across when space permits.
- Mobile aligns the first card with the section heading and leaves the next
  card partially visible as a swipe cue.
- The reel may scroll horizontally, but its scrollbar stays hidden.
- New images preload and decode before replacing the current set, so alt text
  or broken-image UI never flashes visually.

### Rotation

The reel continues to rotate every eight seconds while it is visible. Its
shuffled queue shows all drawings before beginning a new cycle. Rotation pauses
when the reel is offscreen, the document is hidden, or a pointer/keyboard user
is interacting with it. A failed preload keeps the current set in place and
tries again on the next cycle.

Each newly dealt card runs the Register gesture. The card key, not a transient
parent class, restarts the animation, avoiding formatter-sensitive class
concatenation and timing races.

## Site-wide behaviors

### Navigation

- The wordmark registers once on page entry.
- The active navigation item changes through a short channel offset and color
  settle rather than an abrupt swap.
- The existing scroll-progress hairline remains tied directly to scrolling.
- No looping motion is added to the fixed navigation.

### Page and section entrances

- Ticked section rules use Draw as they enter the viewport.
- Existing headings keep their scroll-linked Register gesture.
- Existing content reveals retain their stagger but use a smaller vertical
  displacement so the page feels printed into place rather than sliding up.
- Body paragraphs reveal as whole blocks; individual lines and words never
  animate.

### Work lists and project pages

- Work rows keep their staggered entrance.
- Hover and keyboard focus move the title a few pixels toward the reading
  direction while the year and status briefly separate into color channels.
- Project hero images settle from a slight registration offset.
- Previous/next project links use the same Press gesture as other links.

### Drawings and photograph galleries

- Drawing plates use a restrained channel split on hover and focus.
- Photograph plates use Develop on first entrance and a maximum 1.025 image
  scale on hover/focus.
- Changing a filter re-registers the surviving plates in their new exhibition
  positions. Removed plates do not animate through surrounding content; the
  new arrangement appears as one quick, coordinated state change.
- Filter count and pressed-chip state update without moving surrounding text.

### Lightbox

- Opening the lightbox keeps the current backdrop entrance.
- Previous and next replace the image with a short directional offset plus
  crossfade. The caption changes with the image and settles at the same time.
- Adjacent images preload so the transition does not expose alt text or an
  empty frame.
- Closing reverses only the backdrop opacity; the underlying page does not
  zoom or move.

### Controls and theme

- Buttons, chips, and links keep their red/blue text response and add a small
  1px pressed state.
- The theme toggle transitions the ground, ink, rules, and navigation colors
  over roughly 240ms. Images are excluded from theme transitions.
- Theme initialization before hydration remains unchanged, so there is no
  light/dark flash on refresh.

### Contact and footer

- The footer rule uses Draw when it enters view.
- “Say hello” registers with the footer rather than running a separate effect.
- External links remain still until hover or keyboard focus.

## Components and boundaries

- `globals.css` owns motion tokens, keyframes, component selectors, and all
  reduced-motion overrides.
- `Reveal.tsx` remains the single viewport-entry observer. Its variants may be
  expanded only where a CSS-only view timeline cannot provide a reliable
  fallback.
- `DrawingTeaser.tsx` owns the timed drawing queue, preload lifecycle, fixed
  deal keys, and interaction pauses.
- `Wall.tsx` owns a filter revision used to restart one coordinated gallery
  entrance after filtering.
- `Lightbox.tsx` owns navigation direction and adjacent-image preloading.
- `ThemeToggle.tsx` applies and removes one temporary transition class around
  an explicit theme change.

No route-transition framework, animation dependency, canvas renderer, or new
state library is introduced.

## Accessibility and motion safety

`prefers-reduced-motion: reduce` is authoritative:

- All entrance, Register, Draw, Develop, crossfade, and pressed transforms are
  disabled.
- Content is immediately visible in its final state.
- The Drawings reel deals one initial random set but does not rotate
  periodically.
- Filtering, lightbox navigation, theme changes, and navigation remain fully
  functional without animated interpolation.
- The scroll-progress hairline may remain because it directly reports the
  visitor's own scrolling and does not move autonomously.

Hover behavior always has an equivalent `:focus-visible` or `:focus-within`
state. Animation never becomes the only indication of selection or navigation.

## Verification

Implementation is complete only when all of the following pass:

1. A queue unit test proves every unseen drawing is dealt before reuse.
2. Browser measurements at desktop and 390px widths show an unchanged reel
   height and unchanged Photographs top position across at least four deals,
   including sets with and without portrait artwork.
3. No teaser image displays visual alt text while loading, and failed preloads
   leave the prior set intact.
4. The eight-second rotation, viewport pause, hidden-tab pause, hover pause,
   and focus pause work in a browser.
5. Normal-motion computed styles expose the expected named animations;
   reduced-motion styles expose none of them and stop periodic rotation.
6. Gallery filters preserve their URL behavior, count announcements, plate
   order, and lightbox access.
7. The lightbox preserves focus trapping, arrow navigation, Back-button
   behavior, and body scrollbar compensation.
8. The theme remains correct before hydration and after repeated toggles.
9. There is no horizontal page overflow at desktop or mobile sizes.
10. Lint, the production build, the exported-site checker, and `git diff
--check` all pass.

/**
 * The shared vocabulary for anything hung on a wall — drawings, photographs,
 * whatever comes next.
 *
 * Drawings and photographs differ only in what their caption says and what
 * they can be filtered by, so both satisfy `Piece` and supply the rest as
 * configuration. That keeps one implementation of the exhibition layout, the
 * filtering and the lightbox rather than two that drift apart.
 */
export type Piece = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * One row of filter chips. `match` decides membership rather than comparing a
 * named field, so an axis can filter on anything derivable from the piece.
 *
 * `key` and `slug` are the URL spelling of the same thing: an axis legended
 * "Year" reads and writes `?year=2025`. They are derived rather than declared
 * so a new axis cannot forget to have them.
 */
export type FilterAxis<T extends Piece> = {
  legend: string;
  /** Query-string name for this axis, e.g. "year". */
  key: string;
  options: { label: string; slug: string; match: (piece: T) => boolean }[];
};

/**
 * The widths every wall image is exported at, narrowest first.
 *
 * Kept in step by hand with `scripts/variants.mjs`, which writes the files.
 * Both sides derive the filename the same way, so nothing has to be recorded
 * in the manifests: `/art/foo.webp` has `/art/foo-640.webp` beside it for
 * every ladder step narrower than the original.
 */
export const WIDTH_LADDER = [400, 640, 800, 1000, 1400, 2000];

/** `foo.webp` at 640 → `foo-640.webp`. The one naming rule, in one place. */
export function variantSrc(src: string, width: number) {
  return src.replace(/\.webp$/, `-${width}.webp`);
}

/**
 * A real `srcSet` for a piece.
 *
 * The site is a static export with `images.unoptimized`, so next/image
 * generates no srcSet and deletes any that is handed to it — which is why the
 * wall uses plain <img> and builds this itself. Without it every `sizes` prop
 * on the site is decoration and phones download 2400px photographs.
 *
 * Steps within 15% of the original are skipped: a second file that saves
 * almost nothing is worse than no second file.
 */
export function srcSetFor(piece: Piece) {
  const steps = WIDTH_LADDER.filter((w) => w < piece.width * 0.85);
  if (steps.length === 0) return undefined;

  return [
    ...steps.map((w) => `${variantSrc(piece.src, w)} ${w}w`),
    `${piece.src} ${piece.width}w`,
  ].join(", ");
}

/** Lowercase, spaces and slashes to hyphens. Good enough for years and media. */
export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Builds an axis by grouping on a derived value.
 *
 * Returns `null` when there are fewer than two distinct values — a filter
 * offering a single choice is noise, and this is what keeps the photo wall
 * from showing a lone "2025" chip.
 */
export function axisFrom<T extends Piece, V extends string | number>(
  legend: string,
  pieces: T[],
  value: (piece: T) => V,
  sort: (a: V, b: V) => number,
): FilterAxis<T> | null {
  const values = [...new Set(pieces.map(value))].sort(sort);
  if (values.length < 2) return null;

  return {
    legend,
    key: slugify(legend),
    options: values.map((v) => ({
      label: String(v),
      slug: slugify(String(v)),
      match: (piece: T) => value(piece) === v,
    })),
  };
}

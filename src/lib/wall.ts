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
 */
export type FilterAxis<T extends Piece> = {
  legend: string;
  options: { label: string; match: (piece: T) => boolean }[];
};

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
    options: values.map((v) => ({
      label: String(v),
      match: (piece: T) => value(piece) === v,
    })),
  };
}

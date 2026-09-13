import type { FilterAxis, Piece } from "./wall";

export type WallSelection = (number | null)[];

export function parseWallUrl<T extends Piece>(
  search: string,
  axes: FilterAxis<T>[],
  pieces: T[],
): { selected: WallSelection; openId: string | null } {
  const params = new URLSearchParams(search);
  const selected: WallSelection = axes.map((axis) => {
    const slug = params.get(axis.key);
    if (slug === null) return null;
    const index = axis.options.findIndex((option) => option.slug === slug);
    return index === -1 ? null : index;
  });

  const plate = params.get("plate");
  const piece = plate
    ? pieces.find((candidate) => candidate.id === plate)
    : undefined;

  if (piece) {
    const hidden = axes.some((axis, index) => {
      const choice = selected[index];
      return choice !== null && !axis.options[choice].match(piece);
    });
    if (hidden) return { selected: axes.map(() => null), openId: piece.id };
  }

  return { selected, openId: piece?.id ?? null };
}

export function buildWallUrl<T extends Piece>(
  pathname: string,
  selected: WallSelection,
  plate: string | null,
  axes: FilterAxis<T>[],
) {
  const params = new URLSearchParams();
  axes.forEach((axis, index) => {
    const choice = selected[index];
    if (choice !== null) params.set(axis.key, axis.options[choice].slug);
  });
  if (plate) params.set("plate", plate);

  const query = params.toString();
  return `${pathname}${query ? `?${query}` : ""}`;
}

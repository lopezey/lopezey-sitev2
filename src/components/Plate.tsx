import { srcSetFor, type Piece } from "@/lib/wall";

type Props<T extends Piece> = {
  piece: T;
  /** Position in the *filtered* list. Drives the exhibition rhythm. */
  index: number;
  caption: string;
  onOpen: (index: number) => void;
  eager?: boolean;
};

/**
 * One piece on the wall.
 *
 * The button wrapper makes the plate keyboard-reachable; the alt text is on
 * the image, and the button is labeled from it so a screen reader gets the
 * description rather than "button".
 *
 * A plain <img> rather than next/image: under `output: "export"` with
 * `images.unoptimized`, next/image emits no srcSet and deletes any that is
 * passed to it, so `sizes` there is decoration. The widths come from
 * scripts/variants.mjs instead, and this is what lets the browser pick one.
 */
export function Plate<T extends Piece>({
  piece,
  index,
  caption,
  onOpen,
  eager = false,
}: Props<T>) {
  return (
    <figure className={`plate plate-${index % 6}`}>
      <button
        type="button"
        className="plate-btn"
        onClick={() => onOpen(index)}
        aria-label={`View larger: ${piece.alt}`}
      >
        <img
          src={piece.src}
          srcSet={srcSetFor(piece)}
          alt={piece.alt}
          width={piece.width}
          height={piece.height}
          sizes="(max-width: 48rem) 92vw, (max-width: 80rem) 60vw, 50vw"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </button>
      <figcaption className="t-mono plate-caption">{caption}</figcaption>
    </figure>
  );
}

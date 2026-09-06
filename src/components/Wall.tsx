"use client";

import { useMemo, useState } from "react";
import { Lightbox } from "./Lightbox";
import { Plate } from "./Plate";
import type { FilterAxis, Piece } from "@/lib/wall";

type Props<T extends Piece> = {
  pieces: T[];
  caption: (piece: T) => string;
  /** Axes with fewer than two options should be omitted by the caller. */
  axes?: FilterAxis<T>[];
  /** "piece" / "photograph" — used in the live count. */
  noun?: { one: string; many: string };
};

/**
 * The exhibition wall: filter chips, the six-position plate rhythm, and the
 * lightbox. Shared by the drawings and the photographs.
 *
 * Selection is stored as the chosen option's index per axis, with `null`
 * meaning "no filter on this axis" rather than "nothing selected".
 */
export function Wall<T extends Piece>({
  pieces,
  caption,
  axes = [],
  noun = { one: "piece", many: "pieces" },
}: Props<T>) {
  const [selected, setSelected] = useState<(number | null)[]>(() =>
    axes.map(() => null),
  );
  const [openAt, setOpenAt] = useState<number | null>(null);

  const visible = useMemo(
    () =>
      pieces.filter((piece) =>
        axes.every((axis, i) => {
          const choice = selected[i];
          return choice === null || axis.options[choice].match(piece);
        }),
      ),
    [pieces, axes, selected],
  );

  // Narrowing can drop the open index out of range, so close rather than leave
  // the lightbox pointing at something no longer on the wall.
  function choose(axisIndex: number, optionIndex: number | null) {
    setOpenAt(null);
    setSelected((prev) =>
      prev.map((v, i) => (i === axisIndex ? optionIndex : v)),
    );
  }

  function clearAll() {
    setOpenAt(null);
    setSelected(axes.map(() => null));
  }

  const isFiltered = selected.some((v) => v !== null);

  return (
    <>
      {axes.length > 0 && (
        <div className="filters" role="group" aria-label="Filter">
          {axes.map((axis, ai) => (
            <div className="filter-row" key={axis.legend}>
              <span className="t-mono filter-legend">{axis.legend}</span>
              <button
                type="button"
                className="chip t-mono"
                aria-pressed={selected[ai] === null}
                onClick={() => choose(ai, null)}
              >
                All
              </button>
              {axis.options.map((option, oi) => (
                <button
                  key={option.label}
                  type="button"
                  className="chip t-mono"
                  aria-pressed={selected[ai] === oi}
                  onClick={() => choose(ai, oi)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* Announced politely so filtering is perceivable without sight. */}
      <p className="t-mono filter-count" role="status">
        {visible.length} {visible.length === 1 ? noun.one : noun.many}
        {isFiltered ? " shown" : ""}
      </p>

      {visible.length === 0 ? (
        <div className="gallery-empty">
          <p className="t-sub">Nothing matches that combination.</p>
          <button type="button" className="btn t-mono" onClick={clearAll}>
            Clear filters
          </button>
        </div>
      ) : (
        <div className="gallery">
          {visible.map((piece, i) => (
            <Plate
              key={piece.id}
              piece={piece}
              index={i}
              caption={caption(piece)}
              onOpen={setOpenAt}
              eager={i < 2}
            />
          ))}
        </div>
      )}

      {openAt !== null && visible[openAt] && (
        <Lightbox
          items={visible}
          index={openAt}
          caption={caption}
          onClose={() => setOpenAt(null)}
          onIndex={setOpenAt}
        />
      )}
    </>
  );
}

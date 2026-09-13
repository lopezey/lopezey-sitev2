"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  kind?: "drawing" | "photo";
};

/** Per-axis selection, as option indices. `null` means "no filter on this axis". */
type Selection = (number | null)[];

/**
 * The exhibition wall: filter chips, the six-position plate rhythm, and the
 * lightbox.
 *
 * State lives in the URL as well as in React, so a filtered view and an open
 * plate are both linkable and both survive the Back button. It is read from
 * the URL in an effect rather than with `useSearchParams`, deliberately:
 * `useSearchParams` forces the whole subtree below the nearest Suspense
 * boundary to be client-rendered, which would take all thirteen drawings out
 * of the exported HTML. The wall is the page's content, so it stays
 * prerendered and the URL is applied a beat later.
 */
export function Wall<T extends Piece>({
  pieces,
  caption,
  axes = [],
  noun = { one: "piece", many: "pieces" },
  kind = "drawing",
}: Props<T>) {
  const [selected, setSelected] = useState<Selection>(() =>
    axes.map(() => null),
  );
  const [openId, setOpenId] = useState<string | null>(null);
  const [filterRevision, setFilterRevision] = useState(0);
  // Whether the currently open plate has a history entry of its own to go back
  // to. Closing should then rewind rather than push a second entry.
  const pushedRef = useRef(false);

  /** URL → state. The single parser, used on mount and on every popstate. */
  const readUrl = useCallback(() => {
    const params = new URLSearchParams(window.location.search);
    const nextSelected: Selection = axes.map((axis) => {
      const slug = params.get(axis.key);
      if (slug === null) return null;
      const i = axis.options.findIndex((o) => o.slug === slug);
      return i === -1 ? null : i;
    });

    const plate = params.get("plate");
    const piece = plate ? pieces.find((p) => p.id === plate) : undefined;

    // A linked plate outranks the filters it arrived with: if the two
    // disagree, show the plate and drop the filters rather than 404 the link.
    if (piece) {
      const hidden = axes.some((axis, i) => {
        const choice = nextSelected[i];
        return choice !== null && !axis.options[choice].match(piece);
      });
      if (hidden) return { selected: axes.map(() => null), openId: piece.id };
    }

    return { selected: nextSelected, openId: piece ? piece.id : null };
  }, [axes, pieces]);

  /** state → URL. Keeps params in axis order so links are stable. */
  const writeUrl = useCallback(
    (next: Selection, plate: string | null, mode: "push" | "replace") => {
      const params = new URLSearchParams();
      axes.forEach((axis, i) => {
        const choice = next[i];
        if (choice !== null) params.set(axis.key, axis.options[choice].slug);
      });
      if (plate) params.set("plate", plate);

      const query = params.toString();
      const url = `${window.location.pathname}${query ? `?${query}` : ""}`;
      if (mode === "push") window.history.pushState(null, "", url);
      else window.history.replaceState(null, "", url);
    },
    [axes],
  );

  // Apply whatever the URL asked for, then follow it for the rest of the visit.
  useEffect(() => {
    const apply = () => {
      const next = readUrl();
      setSelected(next.selected);
      setOpenId(next.openId);
      // Anything we arrive at through history is already its own entry.
      pushedRef.current = false;
    };

    apply();
    window.addEventListener("popstate", apply);
    return () => window.removeEventListener("popstate", apply);
  }, [readUrl]);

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

  // The lightbox walks the filtered list, so the open plate is addressed by id
  // and resolved to a position — an index would shift under its own filters.
  const openAt = openId ? visible.findIndex((p) => p.id === openId) : -1;

  function choose(axisIndex: number, optionIndex: number | null) {
    const next = selected.map((v, i) => (i === axisIndex ? optionIndex : v));
    setSelected(next);
    setOpenId(null);
    setFilterRevision((revision) => revision + 1);
    // Choosing a filter is not a navigation; it should not cost a Back press.
    writeUrl(next, null, "replace");
  }

  function clearAll() {
    const next = axes.map(() => null);
    setSelected(next);
    setOpenId(null);
    setFilterRevision((revision) => revision + 1);
    writeUrl(next, null, "replace");
  }

  function open(index: number) {
    const piece = visible[index];
    if (!piece) return;
    setOpenId(piece.id);
    // Opening a plate is a navigation: Back should close it.
    writeUrl(selected, piece.id, "push");
    pushedRef.current = true;
  }

  function close() {
    if (pushedRef.current) {
      // Let popstate do the closing, so Back and the Close button agree.
      window.history.back();
      return;
    }
    setOpenId(null);
    writeUrl(selected, null, "replace");
  }

  function step(index: number) {
    const piece = visible[index];
    if (!piece) return;
    setOpenId(piece.id);
    // Arrowing through thirteen drawings should not bury the page thirteen
    // entries deep, so paging within the lightbox rewrites its one entry.
    writeUrl(selected, piece.id, "replace");
  }

  const isFiltered = selected.some((v) => v !== null);

  return (
    <>
      {axes.length > 0 && (
        <div className="filters">
          {axes.map((axis, ai) => (
            <div
              className="filter-row"
              key={axis.legend}
              role="group"
              aria-label={`Filter by ${axis.legend.toLowerCase()}`}
            >
              <span className="t-mono filter-legend" aria-hidden="true">
                {axis.legend}
              </span>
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
        <div className={`gallery gallery-${kind}`}>
          {visible.map((piece, i) => (
            <Plate
              key={`${filterRevision}-${piece.id}`}
              revision={filterRevision}
              kind={kind}
              piece={piece}
              index={i}
              caption={caption(piece)}
              onOpen={open}
              eager={i < 2}
            />
          ))}
        </div>
      )}

      {openAt !== -1 && (
        <Lightbox
          items={visible}
          index={openAt}
          caption={caption}
          onClose={close}
          onIndex={step}
        />
      )}
    </>
  );
}

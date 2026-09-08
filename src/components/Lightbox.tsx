"use client";

import { useCallback, useEffect, useRef } from "react";
import { srcSetFor, type Piece } from "@/lib/wall";

type Props<T extends Piece> = {
  /** The filtered list, so arrow keys walk what the visitor is actually seeing. */
  items: T[];
  index: number;
  caption: (piece: T) => string;
  onClose: () => void;
  onIndex: (next: number) => void;
};

export function Lightbox<T extends Piece>({
  items,
  index,
  caption,
  onClose,
  onIndex,
}: Props<T>) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Where focus was before we opened, so it can be handed back on close.
  const returnFocusRef = useRef<HTMLElement | null>(null);

  const piece = items[index];
  const count = items.length;

  const go = useCallback(
    (delta: number) => {
      if (count === 0) return;
      onIndex((index + delta + count) % count);
    },
    [count, index, onIndex],
  );

  // Remember the trigger, move focus in, and lock the page behind the overlay.
  useEffect(() => {
    returnFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const { body } = document;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;
    // Compensate for the removed scrollbar so the page doesn't jump sideways.
    const gap = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
      returnFocusRef.current?.focus?.();
    };
  }, []);

  // Keyboard: close, navigate, and keep Tab inside the dialog.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
        return;
      }
      if (e.key !== "Tab") return;

      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  if (!piece) return null;

  return (
    <div
      className="lb"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      ref={dialogRef}
      // Clicking the backdrop closes; clicks inside the figure don't bubble here.
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lb-bar">
        <span className="t-mono lb-count">
          {index + 1} / {count}
        </span>
        <button
          type="button"
          ref={closeRef}
          className="chip t-mono"
          onClick={onClose}
        >
          Close
        </button>
      </div>

      <figure className="lb-figure">
        {/* Plain <img> for the same reason as Plate: srcSet is the only thing
            standing between a phone and a 2400px photograph. */}
        <img
          src={piece.src}
          srcSet={srcSetFor(piece)}
          alt={piece.alt}
          width={piece.width}
          height={piece.height}
          sizes="90vw"
          className="lb-img"
          decoding="async"
        />
        <figcaption className="t-mono lb-caption">
          {caption(piece)}
        </figcaption>
      </figure>

      {count > 1 && (
        <div className="lb-nav">
          <button
            type="button"
            className="chip t-mono"
            onClick={() => go(-1)}
            aria-label="Previous image"
          >
            ← Prev
          </button>
          <button
            type="button"
            className="chip t-mono"
            onClick={() => go(1)}
            aria-label="Next image"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

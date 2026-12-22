"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";

export type PlateLink = { href: string; label: string; no: number };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The plate label beside the wordmark, doubling as a second way around.
 *
 * Pointing at it slides the other plates out. Hover alone would leave out
 * keyboards and touch, so it is a real button: a click pins it open, Escape or
 * leaving it closes it. The corner index stays the primary navigation.
 */
export function PlateMenu({
  current,
  others,
}: {
  current: PlateLink;
  others: PlateLink[];
}) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;

  function close() {
    setHovered(false);
    setPinned(false);
  }

  return (
    <div
      className="nav-slug t-mono"
      data-open={open || undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") close();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPinned(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <button
        type="button"
        className="nav-slug-btn t-mono"
        aria-expanded={open}
        aria-controls="plate-menu"
        onClick={() => setPinned((was) => !was)}
      >
        Plate <b>{pad(current.no)}</b> · {current.label}
        <span className="nav-slug-cue" aria-hidden="true">
          +
        </span>
      </button>

      <nav id="plate-menu" className="nav-slug-menu" aria-label="Other plates">
        <div className="nav-slug-list">
          {others.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-slug-link"
              style={{ "--i": i } as CSSProperties}
              onClick={close}
            >
              <b>{pad(l.no)}</b> {l.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}

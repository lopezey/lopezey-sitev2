"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { XIcon, CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";
import type { Drawing } from "@/content/art";

/**
 * Masonry gallery with a lightbox. The lightbox exists because drawings
 * lose their detail at thumbnail size; it is not decoration.
 */
export function Gallery({ drawings }: { drawings: Drawing[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  // Remembers which thumbnail opened the lightbox so focus can go back to it.
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const open = useCallback((index: number, el: HTMLButtonElement) => {
    triggerRef.current = el;
    setOpenIndex(index);
  }, []);

  const close = useCallback(() => {
    setOpenIndex(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) =>
        i === null ? i : (i + delta + drawings.length) % drawings.length,
      ),
    [drawings.length],
  );

  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);

      // Focus trap: the dialog covers the page, so Tab must cycle inside it.
      if (e.key === "Tab" && dialogRef.current) {
        const focusable =
          dialogRef.current.querySelectorAll<HTMLElement>("button");
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex, close, step]);

  if (drawings.length === 0) {
    return (
      <p className="text-muted max-w-[46ch] text-lg leading-relaxed">
        Nothing here yet. New drawings go up as I finish them.
      </p>
    );
  }

  const active = openIndex === null ? null : drawings[openIndex];

  return (
    <>
      <ul className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {drawings.map((drawing, i) => (
          <li key={drawing.id} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group rounded-input block w-full cursor-zoom-in text-left focus-visible:outline-offset-4"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={drawing.src}
                alt={drawing.alt}
                width={drawing.width}
                height={drawing.height}
                loading={i < 3 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                className="rounded-input border-line bg-raised w-full border transition-opacity duration-300 group-hover:opacity-90"
              />
              <span className="text-faint mt-3 flex items-baseline justify-between gap-4 font-mono text-xs">
                <span>{drawing.medium}</span>
                <span>{drawing.year}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Rendered conditionally rather than through AnimatePresence: its
          exit animation was leaving an invisible full-screen overlay mounted,
          which swallowed every click on the page behind it. */}
      {active && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.22 }}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-[#0b0b0c]/94 p-4 backdrop-blur-sm sm:p-10"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            onClick={(e) => e.stopPropagation()}
            className="rounded-input max-h-full w-auto max-w-full object-contain"
          />

          <button
            type="button"
            onClick={close}
            aria-label="Close"
            ref={(el) => {
              // Focus the dialog on open so Escape and Tab land inside it.
              // Skipped on coarse pointers, where a moving focus ring is noise.
              if (el && window.matchMedia("(pointer: fine)").matches) {
                el.focus();
              }
            }}
            className="absolute top-4 right-4 rounded-full border border-white/25 bg-white/10 p-2.5 text-white transition-colors duration-150 hover:border-white/70 hover:bg-white/20"
          >
            <XIcon size={18} aria-hidden />
          </button>

          {drawings.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous drawing"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className="absolute left-3 rounded-full border border-white/25 bg-white/10 p-2.5 text-white transition-colors duration-150 hover:border-white/70 hover:bg-white/20 sm:left-6"
              >
                <CaretLeftIcon size={18} aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Next drawing"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className="absolute right-3 rounded-full border border-white/25 bg-white/10 p-2.5 text-white transition-colors duration-150 hover:border-white/70 hover:bg-white/20 sm:right-6"
              >
                <CaretRightIcon size={18} aria-hidden />
              </button>
            </>
          )}
        </motion.div>
      )}
    </>
  );
}

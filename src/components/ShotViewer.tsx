"use client";

import { useEffect, useRef, useState } from "react";
import type { Shot } from "@/content/projects";
import { wrappedIndex } from "@/lib/motion";
import { preloadImage } from "@/lib/preload-image";
import { srcSetFor } from "@/lib/wall";
import { Lightbox } from "./Lightbox";

const shotCaption = (shot: Shot) => shot.caption;

/**
 * A project's pictures in one place: a large one, and a strip of small ones to
 * pick from. It never advances by itself. The large one opens the lightbox,
 * which adds a history entry so Back closes it rather than leaving the project.
 */
export function ShotViewer({ shots }: { shots: Shot[] }) {
  const [at, setAt] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const stripRef = useRef<HTMLUListElement>(null);
  const shot = shots[at];
  // Every picture sits in the first one's shape, so the page never jumps.
  const frame = { aspectRatio: `${shots[0].width} / ${shots[0].height}` };

  useEffect(() => {
    const close = () => setZoomed(false);
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  // Keep the chosen thumbnail in view. Only the strip scrolls, never the page.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.children[at] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [at]);

  function step(delta: number) {
    const next = wrappedIndex(at, delta, shots.length);
    setAt(next);
    preloadImage(shots[wrappedIndex(next, delta, shots.length)], "100vw");
  }

  function zoom() {
    window.history.pushState(null, "", window.location.href);
    setZoomed(true);
  }

  return (
    <section className="wrap proj-hero shots" aria-label="Pictures">
      <div className="shots-stage">
        <button
          type="button"
          className="shots-main"
          style={frame}
          onClick={zoom}
          aria-label={`View larger: ${shot.alt}`}
        >
          {/* Plain <img> for the same reason as Plate. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shot.src}
            srcSet={srcSetFor(shot)}
            sizes="100vw"
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="eager"
          />
        </button>

        <button
          type="button"
          className="chip t-mono shots-step shots-prev"
          onClick={() => step(-1)}
          aria-label="Previous picture"
        >
          ←
        </button>
        <button
          type="button"
          className="chip t-mono shots-step shots-next"
          onClick={() => step(1)}
          aria-label="Next picture"
        >
          →
        </button>
        <p className="t-mono shots-caption" aria-live="polite">
          <b>
            {at + 1} / {shots.length}
          </b>{" "}
          {shot.caption}
        </p>
      </div>

      <ul className="shots-strip" ref={stripRef}>
        {shots.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              className="shots-thumb"
              style={frame}
              aria-label={`Show ${s.caption}`}
              aria-current={i === at ? "true" : undefined}
              onClick={() => setAt(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.src}
                srcSet={srcSetFor(s)}
                sizes="12rem"
                alt=""
                width={s.width}
                height={s.height}
                decoding="async"
              />
            </button>
          </li>
        ))}
      </ul>

      {zoomed && (
        <Lightbox
          items={shots}
          index={at}
          caption={shotCaption}
          onClose={() => window.history.back()}
          onIndex={setAt}
        />
      )}
    </section>
  );
}

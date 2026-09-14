"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { caption, drawings, type Drawing } from "@/content/art";
import { dealFromQueue } from "@/lib/deal";
import { shouldRotate } from "@/lib/motion";
import { preloadImage } from "@/lib/preload-image";
import { srcSetFor } from "@/lib/wall";

const initialIds = ["red-glove", "offset", "hillside", "witch-cat"];
const rotationInterval = 8_000;
const teaserSizes = "(max-width: 1024px) 46vw, 24vw";

async function preloadDrawings(nextDrawings: Drawing[]) {
  const results = await Promise.all(
    nextDrawings.map(async (drawing) => {
      const image = preloadImage(drawing, teaserSizes);

      try {
        await image.decode();
        return true;
      } catch {
        return false;
      }
    }),
  );

  return results.every(Boolean);
}

export function DrawingTeaser() {
  const [ids, setIds] = useState(initialIds);
  const [shuffleRound, setShuffleRound] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const idsRef = useRef(initialIds);
  const queueRef = useRef<string[]>([]);
  const activeRef = useRef(false);
  const pausedRef = useRef(false);
  const loadingRef = useRef(false);
  const selected = ids
    .map((id) => drawings.find((drawing) => drawing.id === id))
    .filter((drawing): drawing is NonNullable<typeof drawing> =>
      Boolean(drawing),
    );

  useEffect(() => {
    const root = rootRef.current;
    let hasEntered = false;
    let mounted = true;
    let cycleTimer: number | undefined;
    let observer: IntersectionObserver | undefined;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    function canRotate() {
      return shouldRotate({
        visible: activeRef.current,
        paused: pausedRef.current,
        hidden: document.hidden,
        reducedMotion,
      });
    }

    async function rotate() {
      if (!canRotate() || loadingRef.current) return;
      loadingRef.current = true;

      const next = dealFromQueue(drawings, 4, idsRef.current, queueRef.current);
      const loaded = await preloadDrawings(next.dealt);

      if (!mounted || !canRotate() || !loaded) {
        loadingRef.current = false;
        return;
      }

      const nextIds = next.dealt.map((drawing) => drawing.id);
      queueRef.current = next.remainingIds;
      idsRef.current = nextIds;
      setIds(nextIds);
      setShuffleRound((round) => round + 1);
      loadingRef.current = false;
    }

    function syncCycle() {
      window.clearInterval(cycleTimer);
      cycleTimer = undefined;
      if (reducedMotion || !activeRef.current || document.hidden) return;
      cycleTimer = window.setInterval(() => void rotate(), rotationInterval);
    }

    if (reducedMotion) {
      return;
    } else if (!root || !("IntersectionObserver" in window)) {
      activeRef.current = true;
      void rotate();
      syncCycle();
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          activeRef.current = entry.isIntersecting;
          if (entry.isIntersecting && !hasEntered) {
            hasEntered = true;
            void rotate();
          }
          syncCycle();
        },
        { rootMargin: "0px 0px -15%", threshold: 0.15 },
      );

      observer.observe(root);
    }

    function handleVisibilityChange() {
      syncCycle();
      if (!document.hidden) void rotate();
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      mounted = false;
      observer?.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.clearInterval(cycleTimer);
    };
  }, []);

  function pauseRotation() {
    pausedRef.current = true;
  }

  function resumeRotation() {
    pausedRef.current = false;
  }

  return (
    <div
      ref={rootRef}
      className="drawing-teaser"
      onMouseEnter={pauseRotation}
      onMouseLeave={resumeRotation}
      onFocus={pauseRotation}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          resumeRotation();
      }}
    >
      <div className="band-head">
        <h2 id="art-h" className="t-head split split-on">
          Drawings
        </h2>
        <Link href="/art/" className="link t-mono">
          All {drawings.length} pieces
        </Link>
      </div>

      <ul className="teaser-strip" tabIndex={0} aria-label="Selected drawings">
        {selected.map((drawing, index) => {
          const imageEnd = Math.min(
            125,
            (drawing.height / drawing.width) * 100,
          );

          return (
            <li
              key={`${shuffleRound}-${drawing.id}`}
              className={["teaser-item", shuffleRound ? "is-dealt" : ""]
                .filter(Boolean)
                .join(" ")}
              style={
                {
                  "--image-end": `${imageEnd}cqi`,
                  "--shuffle-delay": `${index * 65}ms`,
                } as CSSProperties
              }
            >
              <Link href={`/art/?plate=${drawing.id}`} className="teaser-plate">
                <span className="teaser-image">
                  {/* The static export needs the hand-built srcSet that next/image
                    removes when optimization is disabled. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="teaser-image-key"
                    src={drawing.src}
                    srcSet={srcSetFor(drawing)}
                    alt={drawing.alt}
                    width={drawing.width}
                    height={drawing.height}
                    sizes={teaserSizes}
                    loading="lazy"
                    decoding="async"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="teaser-channel teaser-channel-red"
                    src={drawing.src}
                    srcSet={srcSetFor(drawing)}
                    alt=""
                    aria-hidden="true"
                    width={drawing.width}
                    height={drawing.height}
                    sizes={teaserSizes}
                    loading="lazy"
                    decoding="async"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="teaser-channel teaser-channel-blue"
                    src={drawing.src}
                    srcSet={srcSetFor(drawing)}
                    alt=""
                    aria-hidden="true"
                    width={drawing.width}
                    height={drawing.height}
                    sizes={teaserSizes}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="t-mono plate-caption">{caption(drawing)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

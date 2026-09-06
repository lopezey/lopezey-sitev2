"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

type Star = {
  x: number;
  y: number;
  z: number; // depth 0..1, drives size, brightness and parallax
  twinkle: number;
};

/**
 * The deep field behind the hero. Canvas rather than DOM because a few
 * hundred points as elements would cost more than it is worth.
 *
 * Parallax is driven off a ref, never React state, so cursor movement
 * does not re-render the tree. The loop stops when the canvas scrolls
 * out of view and when the tab is hidden.
 */
export function Starfield({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let frame = 0;
    let running = true;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    // Points have to invert with the theme or the field vanishes: near-white
    // stars are invisible on the light ground. Read once, and again whenever
    // the theme attribute changes.
    let dim = "216, 224, 245";
    const readTheme = () => {
      const light =
        document.documentElement.getAttribute("data-theme") === "light";
      dim = light ? "40, 38, 52" : "216, 224, 245";
    };
    readTheme();
    const themeObserver = new MutationObserver(readTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    // Cap DPR at 2: beyond that the fill cost climbs with no visible gain.
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const seed = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Density by area so a phone does not draw a desktop's worth of stars.
      const count = Math.min(260, Math.round((width * height) / 5200));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random(),
        twinkle: Math.random() * Math.PI * 2,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Ease the pointer so the field drifts rather than snapping.
      pointer.x += (pointer.tx - pointer.x) * 0.045;
      pointer.y += (pointer.ty - pointer.y) * 0.045;

      for (const star of stars) {
        const depth = 0.25 + star.z * 0.75;
        const px = star.x + pointer.x * depth * 26;
        const py = star.y + pointer.y * depth * 26;

        star.twinkle += 0.008 + star.z * 0.012;
        const pulse = 0.65 + Math.sin(star.twinkle) * 0.35;
        const radius = 0.4 + star.z * 1.35;
        const alpha = (0.18 + star.z * 0.55) * pulse;

        // The brightest few pick up the amber accent; the rest stay cold,
        // so the accent reads as starlight instead of a colour wash.
        ctx.fillStyle =
          star.z > 0.88
            ? `rgba(245, 165, 36, ${alpha})`
            : `rgba(${dim}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (running) frame = requestAnimationFrame(draw);
    };

    const onPointerMove = (e: PointerEvent) => {
      // Normalised to -1..1 around the centre of the viewport.
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    seed();

    if (reduce) {
      // Static field: one frame, no loop, no pointer tracking. Still redraws
      // when the theme flips, otherwise the points keep the old colour.
      running = false;
      draw();
      const redraw = () => {
        readTheme();
        draw();
      };
      const staticObserver = new MutationObserver(redraw);
      staticObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
      });
      return () => {
        themeObserver.disconnect();
        staticObserver.disconnect();
      };
    }

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    // Only run while the hero is actually on screen.
    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 },
    );
    observer.observe(canvas);

    const onVisibility = () => (document.hidden ? stop() : start());

    const onResize = () => seed();

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    frame = requestAnimationFrame(draw);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}

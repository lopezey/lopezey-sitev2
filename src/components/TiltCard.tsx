"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

/**
 * Project card that tilts toward the cursor and lifts a spotlight under it.
 *
 * All pointer tracking runs through motion values, never state: a card that
 * re-rendered React on every mousemove would drop frames on a phone. Under
 * reduced motion the wrapper renders plain with no listeners at all.
 */
export function TiltCard({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const spring = { stiffness: 140, damping: 18, mass: 0.4 };
  const rotateX = useSpring(useTransform(py, [0, 1], [6, -6]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-7, 7]), spring);

  const glowX = useTransform(px, (v) => `${v * 100}%`);
  const glowY = useTransform(py, (v) => `${v * 100}%`);

  if (reduce) return <div>{children}</div>;

  return (
    <motion.div
      ref={ref}
      onPointerMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        px.set((e.clientX - rect.left) / rect.width);
        py.set((e.clientY - rect.top) / rect.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      className="relative [transform-style:preserve-3d]"
    >
      {/* Spotlight tracking the cursor. Sits above the image, below the text. */}
      <motion.div
        aria-hidden
        style={{
          background: `radial-gradient(420px circle at var(--gx) var(--gy), rgb(245 165 36 / 0.13), transparent 65%)`,
          ["--gx" as string]: glowX,
          ["--gy" as string]: glowY,
        }}
        className="rounded-card pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  );
}

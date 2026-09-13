"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  /** Stagger within a group, in ms. */
  delay?: number;
  /** Images can't take a text-shadow, so they settle by transform alone. */
  variant?: "text" | "image";
  className?: string;
  as?: "div" | "section" | "li" | "figure" | "article";
};

/**
 * Adds `.is-in` when the element first scrolls into view; globals.css does the
 * rest. Starts visible if IntersectionObserver is missing, so a failed
 * observer can never leave the page blank.
 */
export function Reveal({
  children,
  delay = 0,
  variant = "text",
  className = "",
  as: Tag = "div",
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const base = variant === "image" ? "reveal-img" : "reveal";

  return (
    <Tag
      ref={ref as never}
      className={`${base} ${shown ? "is-in" : ""} ${className}`.trim()}
      style={
        delay
          ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </Tag>
  );
}

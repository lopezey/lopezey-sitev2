"use client";

import { useId, useState } from "react";
import { site } from "@/content/site";

export function Constellation() {
  const [active, setActive] = useState(0);
  const headingId = useId();
  const nodes = site.interests;

  return (
    <section
      aria-labelledby={headingId}
      className="border-line grid gap-8 border-t pt-10 lg:grid-cols-[1fr_2fr] lg:items-center lg:gap-12"
    >
      <div>
        <h3 id={headingId} className="text-muted text-sm">
          A few things I’m into
        </h3>
        <div aria-live="polite" aria-atomic="true" className="mt-6 min-h-36">
          <p className="text-ink text-4xl font-medium tracking-tight sm:text-5xl">
            {nodes[active].label}
          </p>
          <p className="text-muted mt-4 max-w-[30ch] text-lg leading-relaxed">
            {nodes[active].note}
          </p>
        </div>
        <p className="text-muted mt-5 text-sm">Choose a point to explore.</p>
      </div>
      <div className="bg-raised/40 relative h-72 w-full rounded-2xl sm:h-88 lg:h-96">
        {/* Line layer. viewBox is 0..100 on both axes so node percentages
            map straight onto it. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          {nodes.map((node, i) => {
            if (node.link === null) return null;
            const from = nodes[node.link];
            const lit = active === i || active === node.link;
            return (
              <line
                key={`${node.label}-line`}
                x1={from.x}
                y1={from.y}
                x2={node.x}
                y2={node.y}
                stroke={lit ? "var(--accent)" : "var(--line-strong)"}
                strokeWidth={lit ? 1.5 : 1}
                vectorEffect="non-scaling-stroke"
                opacity={lit ? 0.75 : 0.8}
                className="transition-colors duration-300"
              />
            );
          })}
        </svg>

        <ul className="absolute inset-0">
          {nodes.map((node, i) => (
            <li
              key={node.label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <button
                type="button"
                aria-pressed={active === i}
                aria-label={`${node.label}: ${node.note}`}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group flex min-h-14 min-w-14 cursor-pointer flex-col items-center gap-3 rounded-lg p-2 transition-transform duration-200 focus-visible:outline-offset-2 active:scale-95"
              >
                <span className="relative flex h-2.5 w-2.5">
                  {/* Halo, only on the active node. */}
                  <span
                    aria-hidden
                    className={`absolute -inset-2 rounded-full transition-all duration-500 ${
                      active === i
                        ? "bg-accent/20 scale-100 blur-[6px]"
                        : "scale-50 bg-transparent"
                    }`}
                  />
                  <span
                    aria-hidden
                    className={`relative h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                      active === i ? "bg-accent" : "bg-muted"
                    } group-hover:bg-accent`}
                  />
                </span>
                <span
                  className={`bg-base/90 rounded px-1.5 py-0.5 text-sm font-medium whitespace-nowrap transition-colors duration-300 ${
                    active === i ? "text-accent-text" : "text-muted"
                  } group-hover:text-ink`}
                >
                  {node.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

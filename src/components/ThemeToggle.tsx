"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";

type Theme = "light" | "dark";

const GROUND: Record<Theme, string> = {
  light: "#f4f1ea",
  dark: "#111013",
};

/**
 * useLayoutEffect warns when React renders this on the server during the
 * static export, so fall back to useEffect there. In the browser the layout
 * variant is what we want: it runs before paint.
 */
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function resolved(): Theme {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

/**
 * Keeps the browser chrome in step with a manual override. The static
 * <meta name="theme-color" media="..."> tags from `viewport` only follow the
 * OS, so once someone chooses for themselves those tags are wrong.
 */
function syncMetaThemeColor(theme: Theme) {
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((el) => el.setAttribute("content", GROUND[theme]));
}

export function ThemeToggle({ className = "chip t-mono" }: { className?: string }) {
  const transitionTimerRef = useRef<number | undefined>(undefined);
  // The inline script in the root layout already set data-theme before paint.
  // Re-applying here covers React Strict Mode's dev-only remount, which resets
  // <html> to just its JSX-managed attributes and would otherwise wipe it.
  useIsoLayoutEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "light" || stored === "dark") {
        document.documentElement.setAttribute("data-theme", stored);
      }
    } catch {
      /* Private mode, or storage disabled. The OS preference still applies. */
    }
    syncMetaThemeColor(resolved());
  }, []);

  useEffect(
    () => () => window.clearTimeout(transitionTimerRef.current),
    [],
  );

  const toggle = useCallback(() => {
    const next: Theme = resolved() === "dark" ? "light" : "dark";
    const root = document.documentElement;
    window.clearTimeout(transitionTimerRef.current);
    root.classList.add("theme-changing");
    root.setAttribute("data-theme", next);
    syncMetaThemeColor(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Choice won't survive a reload, but this visit is still correct. */
    }
    transitionTimerRef.current = window.setTimeout(
      () => root.classList.remove("theme-changing"),
      280,
    );
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      className={className}
      // Both labels are always in the DOM and CSS picks one, so the button is
      // correct before hydration and there is nothing for React to mismatch.
      aria-label="Switch color theme"
    >
      <span className="when-light" aria-hidden="true">
        Dark
      </span>
      <span className="when-dark" aria-hidden="true">
        Light
      </span>
    </button>
  );
}

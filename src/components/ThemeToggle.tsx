"use client";

import { useCallback, useSyncExternalStore } from "react";
import { SunIcon, MoonIcon } from "@phosphor-icons/react";

type Theme = "light" | "dark";

// The applied theme lives on <html>, put there by the pre-paint script, so
// the DOM is the source of truth rather than React state. useSyncExternalStore
// reads it on the client and returns null on the server, which is what makes
// the first render match on a statically exported page.
let listeners: (() => void)[] = [];

function subscribe(onChange: () => void) {
  listeners.push(onChange);
  return () => {
    listeners = listeners.filter((l) => l !== onChange);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

/**
 * Light/dark toggle.
 *
 * The applied theme is set before paint by the inline script in the root
 * layout, so this component only has to catch up to whatever is already on
 * <html>. That ordering is what keeps the page from flashing the wrong theme.
 *
 * Rendering is deferred until after mount: on a statically exported page the
 * server has no idea which theme this visitor prefers, so committing to an
 * icon during SSR would guarantee a hydration mismatch for half of them.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => null as Theme | null,
  );

  const toggle = useCallback(() => {
    const next: Theme = getSnapshot() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    listeners.forEach((l) => l());
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing or blocked storage. The theme still applies for
      // this page view; it just will not be remembered.
    }
    // Keep the browser chrome in step with the page.
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute(
        "content",
        getComputedStyle(document.body).backgroundColor,
      );
    }
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      // Reserves the slot so the nav does not shift when the icon arrives.
      className="text-muted hover:text-accent-text hover:bg-accent-soft flex h-11 w-11 items-center justify-center rounded-full p-2 transition-colors duration-150 active:scale-95"
      aria-label={
        theme === null
          ? "Toggle theme"
          : `Switch to ${theme === "dark" ? "light" : "dark"} theme`
      }
    >
      {theme === "dark" ? (
        <SunIcon size={18} aria-hidden />
      ) : theme === "light" ? (
        <MoonIcon size={18} aria-hidden />
      ) : null}
    </button>
  );
}

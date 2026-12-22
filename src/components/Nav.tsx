"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { PlateMenu } from "./PlateMenu";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/work/", label: "Work" },
  { href: "/art/", label: "Art" },
  { href: "/photos/", label: "Photos" },
  { href: "/#about", label: "About" },
];

/** `/work/foo/` should still light up the Work plate. */
function isCurrent(pathname: string, href: string) {
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(href);
}

/**
 * There is no navigation bar on a wide screen. The viewport is treated as a
 * printed plate: crop marks in the four corners, the imprint in the top-left
 * margin, the plate index in the bottom-right one.
 */
export function Nav() {
  const pathname = usePathname();
  // The travel that drives the registration hairline beside the index.
  //
  // This runs in every engine. The CSS scroll-timeline version it replaced was
  // free, but its progress is measured against a scrollport that iOS Safari
  // resizes mid-gesture as the address bar collapses, and the hairline snapped
  // back to zero every time that happened. Measuring here instead means a
  // resize is just the next frame's number. See globals.css.
  useEffect(() => {
    const el = document.documentElement;
    let frame = 0;

    const measure = () => {
      frame = 0;
      const max = el.scrollHeight - el.clientHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0;
      el.style.setProperty("--scroll-p", String(p));
    };

    // Coalesced to one write per frame: iOS fires scroll well above 60Hz
    // during a flick, and every one of those would otherwise be a style
    // recalc.
    const onScroll = () => {
      if (frame === 0) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame !== 0) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // On any other page the link navigates. On the home page it would be a
  // no-op, so it takes you back to the top of the sheet instead.
  const onWordmark = (e: React.MouseEvent) => {
    if (pathname !== "/") return;
    e.preventDefault();
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const plates = [
    { href: "/", label: "Index", no: 0 },
    ...links.map((l, i) => ({ ...l, no: i + 1 })),
  ];
  const current =
    plates.slice(1).find((l) => isCurrent(pathname, l.href)) ?? plates[0];
  // A page outside the index (the 404) still needs its way home.
  const others = plates.filter((l) => l !== current || pathname !== l.href);

  return (
    <header className="nav">
      <span className="nav-marks" aria-hidden="true">
        <i className="nav-mark-tl" />
        <i className="nav-mark-tr" />
        <i className="nav-mark-bl" />
        <i className="nav-mark-br" />
      </span>

      <div className="nav-imprint">
        {/* The wordmark is the identity in miniature: a period that sits
            permanently out of register. */}
        <Link
          href="/"
          className="wordmark split split-hover"
          onClick={onWordmark}
          aria-label={pathname === "/" ? "Back to top" : "Home"}
        >
          lopezey<span className="wordmark-dot">.</span>
        </Link>
        <PlateMenu current={current} others={others} />
      </div>

      <div className="nav-index">
        {/* Travel through the page, read as a two-channel hairline. */}
        <span className="nav-registration" aria-hidden="true" />

        <div className="nav-index-col">
          <nav aria-label="Primary" className="nav-index-list">
            {links.map((l, i) => {
              const current = isCurrent(pathname, l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className="nav-item t-mono"
                  aria-current={current ? "page" : undefined}
                >
                  <span className="nav-item-no" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{l.label}</span>
                </Link>
              );
            })}
          </nav>
          <ThemeToggle className="nav-toggle t-mono" />
        </div>
      </div>
    </header>
  );
}

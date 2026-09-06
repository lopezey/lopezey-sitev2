/* Native home-section anchors intentionally bypass router scroll preservation. */
/* eslint-disable @next/next/no-html-link-for-pages */
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { site } from "@/content/site";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Nav() {
  const items = [
    { href: "/#work", label: "Work" },
    { href: "/art/", label: "Art" },
    { href: site.links.itch, label: "itch.io", external: true },
    { href: site.links.github, label: "GitHub", external: true },
  ];

  return (
    <header className="border-line/70 bg-base/95 sticky top-0 z-40 border-b backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-x-6 px-5 py-3 sm:px-8 md:flex-nowrap md:py-4"
      >
        <a
          href="/#top"
          aria-label={`${site.name}, home`}
          className="group text-ink inline-flex min-h-11 items-center gap-3 rounded-sm"
        >
          <span
            aria-hidden="true"
            className="bg-accent h-2 w-2 rounded-full transition-transform duration-200 group-hover:scale-125"
          />
          <span className="text-2xl font-medium tracking-tight">
            {site.name.toLowerCase()}
            <span className="text-accent-text">.</span>
          </span>
          <span className="text-muted border-line ml-2 hidden border-l pl-4 text-xs leading-relaxed lg:block">
            Software engineer
            <br />& game developer
          </span>
        </a>

        <ul className="order-3 flex w-full items-center justify-between gap-1 pt-2 md:order-none md:w-auto md:justify-start md:gap-3 md:pt-0">
          {items.map((item) => {
            // Native anchors also scroll when the current URL already has
            // this hash, after the visitor has manually scrolled away.
            const NavLink = item.href.startsWith("/#") ? "a" : Link;
            return (
              <li key={item.label}>
                <NavLink
                  href={item.href}
                  {...(item.external
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                  className={`hover:text-accent-text hover:bg-accent-soft inline-flex min-h-11 items-center gap-1 rounded-md px-2 text-sm transition-colors duration-150 sm:px-3 ${item.external ? "text-muted" : "text-ink font-medium"}`}
                >
                  {item.label}
                  {item.external && (
                    <ArrowUpRightIcon size={13} aria-hidden="true" />
                  )}
                </NavLink>
              </li>
            );
          })}
          <li>
            <a
              href="/#contact"
              className="text-ink hover:text-accent-text inline-flex min-h-11 items-center rounded-md px-2 text-sm font-medium transition-colors duration-150 sm:px-3"
            >
              Contact
            </a>
          </li>
        </ul>
        <div className="border-line flex items-center border-l pl-4">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

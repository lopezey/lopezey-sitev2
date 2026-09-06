import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "/art/", label: "Art" },
  { href: "/photos/", label: "Photos" },
  { href: "/work/", label: "Work" },
  { href: "/#about", label: "About" },
];

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        {/* The wordmark is the identity in miniature: a period that sits
            permanently out of register. */}
        <Link href="/" className="wordmark split split-hover">
          eder<span className="wordmark-dot">.</span>
        </Link>

        <nav aria-label="Primary" className="nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="link t-mono">
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}

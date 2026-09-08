import type { Metadata } from "next";
import Link from "next/link";

// Without this the page inherits the site title and, previously, the root
// canonical — a 404 announcing itself as the home page.
export const metadata: Metadata = {
  title: "Out of register",
  description: "That page does not exist.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <p className="t-mono" style={{ color: "var(--muted)" }}>
          Error 404
        </p>
        <h1 className="t-display split split-on" style={{ marginTop: "1.5rem" }}>
          Out of
          <br />
          register
        </h1>
        <p className="t-prose-lg" style={{ color: "var(--muted)", marginTop: "2rem" }}>
          That page does not exist. It may have moved, or it may never have been
          here at all.
        </p>
        <div className="hero-actions">
          <Link href="/" className="btn btn-solid t-mono">
            Back home
          </Link>
          <Link href="/art/" className="btn t-mono">
            The drawings
          </Link>
        </div>
      </div>
    </section>
  );
}

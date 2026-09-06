import { site } from "@/content/site";

export function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="wrap">
        <div className="rule-ticked" />
        <div className="footer-inner">
          <div>
            <p className="t-mono footer-eyebrow">Get in touch</p>
            <a
              href={`mailto:${site.email}`}
              className="t-head split split-hover footer-mail"
            >
              Say hello
            </a>
          </div>

          <nav aria-label="Elsewhere" className="footer-links">
            <a className="link t-mono" href={site.links.citradox}>
              Citradox
            </a>
            <a className="link t-mono" href={site.links.itch}>
              itch.io
            </a>
            <a className="link t-mono" href={site.links.github}>
              GitHub
            </a>
            <a className="link t-mono" href={`mailto:${site.email}`}>
              Email
            </a>
          </nav>
        </div>

        <p className="t-mono footer-colophon">
          <span>Archivo · Newsreader · JetBrains Mono</span>
          <span>Static export on Cloudflare Pages</span>
        </p>
      </div>
    </footer>
  );
}

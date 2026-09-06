import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-line/70 border-t px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-[1180px]">
        <h2 className="max-w-[18ch] text-4xl leading-[1.05] font-medium tracking-tighter text-balance sm:text-6xl">
          Want to build something together?
        </h2>

        <a
          href={`mailto:${site.email}`}
          className="bg-accent ease-out-expo mt-10 inline-flex items-center rounded-full px-7 py-3.5 text-sm font-medium whitespace-nowrap text-white transition-transform duration-150 hover:brightness-110 active:scale-[0.98]"
        >
          Get in touch
        </a>

        <div className="border-line/70 text-faint mt-20 flex flex-col gap-4 border-t pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            {site.fullName}, {new Date().getFullYear()}. Built with Next.js and
            Tailwind, hosted on Cloudflare Pages.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link
                href={site.links.citradox}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-ink transition-colors duration-150"
              >
                Citradox
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="hover:text-ink transition-colors duration-150"
              >
                Email
              </a>
            </li>
            <li>
              <Link
                href={site.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-ink transition-colors duration-150"
              >
                GitHub
              </Link>
            </li>
            <li>
              <Link
                href={site.links.itch}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-ink transition-colors duration-150"
              >
                itch.io
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata, Viewport } from "next";
import { Archivo, JetBrains_Mono, Newsreader } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import "./globals.css";

/**
 * Three faces, one job each.
 *
 * Archivo carries the `wdth` axis so the display styles can call
 * font-stretch: 125% for the expanded wordmark; without requesting the axis
 * explicitly, next/font ships only the weight axis and font-stretch silently
 * does nothing.
 */
const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-archivo",
  axes: ["wdth"],
});

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-newsreader",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: site.url,
  },
  alternates: { canonical: "/" },
};

/**
 * themeColor is keyed off the OS preference here, which is right for a first
 * visit. Once someone uses the toggle, the OS and the site can disagree — so
 * ThemeToggle rewrites this tag itself to keep browser chrome in step.
 */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#111013" },
  ],
};

/**
 * Runs while the HTML is still parsing, before first paint. useEffect and
 * useLayoutEffect both run too late and would flash the wrong ground colour.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t)}}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning is load-bearing: the script above mutates
    // data-theme before React hydrates, and without this React treats the
    // mismatch as an error and re-renders the subtree, discarding it.
    <html
      lang="en"
      className={`${archivo.variable} ${newsreader.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip t-mono" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Exists for one reason: without it, adding the site to an Android home screen
 * produces a generated letter tile rather than the mark. The PNGs it points at
 * are written by `npm run icons` from src/app/icon.svg.
 *
 * `minimal-ui` rather than `standalone`. A portfolio is a set of pages someone
 * arrives at from a link and leaves by another one, and stripping the back
 * button off that is a trap, not a feature.
 */
/**
 * A manifest is a route handler, and under `output: export` a route handler
 * has to say it is static or the build refuses to collect it.
 */
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} · ${site.role}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "minimal-ui",
    // The paper the mark is printed on, which is also the light theme's
    // ground. The splash a launcher draws from this should look like the site
    // opening rather than like a different app.
    background_color: "#f4f1ea",
    theme_color: "#f4f1ea",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      // The same file again, declared maskable. The spec would take one entry
      // with `purpose: "any maskable"`, but Next's type for the field is a
      // single keyword rather than the space-separated list, so this says it
      // twice instead of casting around the type.
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}

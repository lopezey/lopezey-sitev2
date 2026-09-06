import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// The docs conflict on whether metadata routes need this under output:"export".
// It is harmless and valid, so it stays.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}

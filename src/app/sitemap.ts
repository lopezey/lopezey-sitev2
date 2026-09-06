import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, priority: 1 },
    { url: `${site.url}/art/`, priority: 0.8 },
    ...projects.map((p) => ({
      url: `${site.url}/work/${p.slug}/`,
      priority: 0.9,
    })),
  ];
}

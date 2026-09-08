import type { Metadata } from "next";
import { site } from "@/content/site";

/** Nested social metadata is replaced, not merged, by Next.js. */
export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const socialTitle = `${title} · ${site.name}`;
  const images = [
    {
      url: "/opengraph-image",
      width: 1200,
      height: 630,
      alt: `${site.name}, ${site.role}`,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: socialTitle,
      description,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images,
    },
  };
}

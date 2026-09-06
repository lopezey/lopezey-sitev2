import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the site has no server needs, so it deploys to
  // Cloudflare Pages as plain files. No API routes, no server actions,
  // no middleware, no ISR. Dynamic routes need generateStaticParams().
  output: "export",
  // next/image optimization requires a server; disabled under export.
  images: { unoptimized: true },
  // Emits /work/slug/index.html so deep links resolve on static hosts.
  trailingSlash: true,
};

export default nextConfig;

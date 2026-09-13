# Personal website checks

Reviewed September 13, 2026. This is a static Next.js export for Cloudflare Pages.

## Implemented

- Each content page has a title, description, HTTPS canonical, and matching Open Graph and Twitter metadata. The shared preview image is explicitly retained on child pages.
- The light-theme red is `#d51a23`, which clears 4.5:1 against the paper background for small text. Both themes were checked in the browser.
- Content using reveal animations stays visible when JavaScript is disabled.
- The homepage's primary button says “View my work.”
- Cloudflare Pages response headers are supplied through `public/_headers`: HSTS for this host, MIME sniffing protection, and a referrer policy.
- Responsive WebP images now include 400- and 800-pixel variants alongside the existing sizes. This reduces downloads for thumbnails and mobile screens without replacing the originals.
- `npm run check:site` checks the exported HTML for metadata, image alt attributes, local links and assets, sitemap coverage, and 404 indexing rules.

## Already present and verified

- Favicon, 1200 × 630 social image, sitemap, robots.txt, and custom 404.
- Responsive layout and image dimensions, lazy loading, descriptive image text, and accessible gallery controls.
- Public HTTP requests redirect to HTTPS with a 301 response.
- All eight external project/profile/site destinations returned HTTP 200 during the audit.
- No frontend environment-variable references, recognizable private-key/token patterns, forms, or analytics integrations were found in the inspected application code. This is a scoped check, not a security certification.
- Contact links open the visitor's email application. The theme preference uses local storage.

## Verification

```sh
npm run variants # after adding images or changing the width ladder
npm run build
npm run lint
npm run check:site
```

Browser checks covered ten routes, including an unknown URL, at 320, 390, 768, and 1440 pixels in both light and dark themes: 80 combinations, with no detected text overflow, contrast failures, missing images, or JavaScript errors. Gallery keyboard navigation, Escape, focus restoration, and content visibility with JavaScript disabled also passed. These are targeted checks, not a complete WCAG audit.

The final build, lint, and export checks passed at the date above. The export
validator prints current page and asset totals on every run instead of keeping
counts here that become stale as work is added.

### Mobile speed sample

Measured against the production export with gzip responses in headless Edge: 390 × 844 viewport, 2× pixel density, cold cache, 150 ms latency, 1.6 Mbps download, and 4× CPU slowdown. These are local lab observations, not Lighthouse scores or real-user Core Web Vitals.

| Page        | First contentful paint | Largest contentful paint | Layout shift score |
| ----------- | ---------------------- | ------------------------ | ------------------ |
| Home        | 1.11 s                 | 2.80 s                   | 0.008              |
| Drawings    | 1.02 s                 | 1.02 s                   | <0.001             |
| Photographs | 0.99 s                 | 3.95 s                   | 0.003              |
| Work        | 0.99 s                 | 3.65 s                   | <0.001             |

Adding the intermediate image sizes reduced the photo page's sampled transferred resources from 826 KB to 713 KB and its largest-content paint from 4.63 s to 3.95 s under the same simulated conditions. The largest photo requested by this phone dropped from 295,568 to 222,154 bytes. Image-heavy pages still have room to improve on slow connections; these measurements do not establish a production performance pass.

## Hosting and optional features

Deploy the generated `out/` directory. Next.js server headers and redirects do not apply to a static export; Cloudflare consumes the exported `_headers` file. The live HTTP-to-HTTPS redirect was already working, so no redirect rule was changed. See [Cloudflare Pages headers](https://developers.cloudflare.com/pages/configuration/headers/) and [Always Use HTTPS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/).

Analytics, contact forms, spam protection, and consent banners were not added. Reassess privacy disclosures and consent requirements if tracking, forms, accounts, sales, or third-party embeds are introduced, including features enabled through the hosting dashboard.

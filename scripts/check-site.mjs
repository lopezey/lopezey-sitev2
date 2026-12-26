import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

// Check the exported HTML that search engines and visitors actually receive.
// Run after `npm run build`; no browser or extra packages are required.
const root = resolve("out");
const failures = [];
const read = (file) => readFileSync(file, "utf8");
const decode = (text) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
const attrs = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], decode(m[2])]),
  );
function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? files(join(dir, entry.name))
      : [join(dir, entry.name)],
  );
}
function check(label, fn) {
  try {
    fn();
  } catch (error) {
    failures.push(`${label}: ${error.message}`);
  }
}
assert.ok(existsSync(join(root, "index.html")), "Run npm run build first");
const pages = files(root).filter(
  (file) => file.endsWith(".html") && !file.includes(`${join(root, "_next")}`),
);
const canonicalUrls = [];
let links = 0;
for (const file of pages) {
  const html = read(file);
  const meta = Object.fromEntries(
    [...html.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => {
      const a = attrs(tag);
      return [a.name || a.property, a.content];
    }),
  );
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] || "");
  const tags = [
    ...html.matchAll(/<(?:a|link|img|script|source|video)\b[^>]*>/g),
  ].map(([tag]) => ({ tag, a: attrs(tag) }));
  const canonical = tags.find(({ a }) => a.rel === "canonical")?.a.href;
  const notFound = /(?:^|[\\/])(?:404|_not-found)(?:[\\/.])/.test(file);
  check(file, () => {
    assert.ok(title && meta.description, "Missing title or description");
    assert.ok(meta.viewport, "Missing mobile viewport");
    if (notFound) {
      assert.match(meta.robots || "", /noindex/, "404 must not be indexed");
    } else {
      assert.ok(canonical?.startsWith("https://"), "Missing HTTPS canonical");
      assert.equal(
        meta["og:title"],
        title,
        "Social title differs from page title",
      );
      assert.equal(
        meta["twitter:title"],
        title,
        "Twitter title differs from page title",
      );
      assert.equal(
        meta["og:description"],
        meta.description,
        "Social description differs from page description",
      );
      assert.equal(
        meta["twitter:description"],
        meta.description,
        "Twitter description differs from page description",
      );
      assert.equal(
        meta["og:url"],
        canonical,
        "Social URL differs from canonical",
      );
      assert.ok(
        meta["og:image"] && meta["twitter:image"],
        "Missing social image",
      );
      canonicalUrls.push(canonical);
    }
  });
  for (const { tag, a } of tags) {
    if (tag.startsWith("<img"))
      check(file, () =>
        assert.ok("alt" in a, "Image is missing alt attribute"),
      );
    const urls = [
      a.href,
      a.src,
      ...(a.srcSet || a.srcset || "")
        .split(",")
        .map((v) => v.trim().split(/\s+/)[0]),
    ].filter(Boolean);
    for (const value of urls) {
      if (!value.startsWith("/") || value.startsWith("//")) continue;
      links++;
      const url = new URL(value, "https://local.test");
      const path = join(root, decodeURIComponent(url.pathname));
      const target = url.pathname.endsWith("/")
        ? join(path, "index.html")
        : path;
      check(`${file} → ${value}`, () => {
        assert.ok(existsSync(target), "Broken local link or asset");
        if (url.hash && target.endsWith(".html"))
          assert.ok(
            read(target).includes(`id="${url.hash.slice(1)}"`),
            "Missing fragment target",
          );
      });
    }
  }
}
check("sitemap", () => {
  const sitemap = read(join(root, "sitemap.xml"));
  for (const url of canonicalUrls)
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `Missing ${url}`);
  assert.ok(
    read(join(root, "robots.txt")).includes("sitemap.xml"),
    "robots.txt must advertise sitemap",
  );
});
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Passed: ${pages.length} exported pages, metadata, image alt attributes, ${links} local links/assets, sitemap and robots.txt.`,
  );
}

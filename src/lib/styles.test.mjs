import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(
  new URL("../app/globals.css", import.meta.url),
  "utf8",
);
const drawingTeaser = await readFile(
  new URL("../components/DrawingTeaser.tsx", import.meta.url),
  "utf8",
);

const teaserFrame = css.match(/\.teaser-image\s*\{(?<rules>[^}]+)\}/)?.groups
  ?.rules;
const teaserStrip = css.match(/\.teaser-strip\s*\{(?<rules>[^}]+)\}/)?.groups
  ?.rules;

assert.ok(teaserFrame, "the drawing teaser frame should be styled");
assert.match(
  teaserFrame,
  /background:\s*var\(--ground\)/,
  "unused drawing-frame space should blend into the page",
);

console.log("drawing teaser frame background: ok");

assert.match(
  drawingTeaser,
  /"--image-end":\s*`\$\{imageEnd\}cqi`/,
  "each drawing should expose its rendered image height to CSS",
);
assert.match(
  css,
  /\.teaser-item\s*\{[^}]*container-type:\s*inline-size/s,
  "drawing cards should provide container units for caption placement",
);
assert.match(
  css,
  /\.teaser-plate \.plate-caption\s*\{[^}]*position:\s*absolute[^}]*top:\s*calc\(var\(--image-end\)\s*\+\s*0\.875rem\)/s,
  "drawing captions should sit directly below the rendered artwork",
);

console.log("drawing teaser caption placement: ok");

assert.match(
  css,
  /\.teaser-strip\s*\{[^}]*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\)/s,
  "the desktop drawing teaser should fit all four active drawings",
);
assert.doesNotMatch(
  teaserStrip,
  /overflow-x:\s*auto/,
  "the drawing grid should not depend on hidden horizontal scrolling",
);
assert.doesNotMatch(
  css,
  /\.teaser-strip\s*\{[^}]*(?:margin-inline-(?:start|end)|padding-inline-(?:start|end)|scroll-padding-inline-start):/s,
  "the drawing grid should not retain the old viewport-bleed offsets",
);
assert.match(
  css,
  /@media\s*\(max-width:\s*64rem\)[\s\S]*?\.teaser-strip\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/,
  "the drawing teaser should become a two-column grid on narrower screens",
);

console.log("drawing teaser responsive grid: ok");

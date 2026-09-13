import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const css = await readFile(
  new URL("../app/globals.css", import.meta.url),
  "utf8",
);

const teaserFrame = css.match(/\.teaser-image\s*\{(?<rules>[^}]+)\}/)?.groups
  ?.rules;

assert.ok(teaserFrame, "the drawing teaser frame should be styled");
assert.match(
  teaserFrame,
  /background:\s*var\(--ground\)/,
  "unused drawing-frame space should blend into the page",
);

console.log("drawing teaser frame background: ok");

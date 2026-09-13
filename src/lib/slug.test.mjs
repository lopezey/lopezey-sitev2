import assert from "node:assert/strict";

let slug = {};

try {
  slug = await import("./slug.ts");
} catch {
  // The test intentionally lands before the shared naming module exists.
}

assert.equal(typeof slug.slugify, "function", "slugify must be shared");
assert.equal(slug.slugify("  Line art / Digital  "), "line-art-digital");
assert.equal(slug.slugifyFilename("My New Drawing.PNG"), "my-new-drawing");

console.log("shared slug normalization: ok");

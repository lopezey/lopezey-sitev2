import assert from "node:assert/strict";

let responsiveImage = {};

try {
  responsiveImage = await import("./preload-image.ts");
} catch {
  // The test intentionally lands before the shared image-preload module exists.
}

assert.equal(
  typeof responsiveImage.responsiveImageAttributes,
  "function",
  "responsiveImageAttributes must expose preload attributes",
);

assert.deepEqual(
  responsiveImage.responsiveImageAttributes(
    {
      id: "sample",
      src: "/art/sample.webp",
      alt: "Sample",
      width: 1000,
      height: 1000,
    },
    "90vw",
  ),
  {
    src: "/art/sample.webp",
    srcSet:
      "/art/sample-400.webp 400w, /art/sample-640.webp 640w, /art/sample-800.webp 800w, /art/sample.webp 1000w",
    sizes: "90vw",
  },
);

console.log("responsive image preload attributes: ok");

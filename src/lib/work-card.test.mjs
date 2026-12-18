import assert from "node:assert/strict";

let workCard = {};

try {
  workCard = await import("./work-card.ts");
} catch {
  // The regression test intentionally lands before the helper exists.
}

assert.equal(
  typeof workCard.workCoverClass,
  "function",
  "workCoverClass must expose work-cover class composition",
);

assert.equal(
  workCard.workCoverClass({ width: 804, height: 1297 }),
  "proj-cover proj-cover-portrait",
  "portrait covers must receive a separate portrait modifier class",
);

assert.equal(
  workCard.workCoverClass({ width: 800, height: 800 }),
  "proj-cover proj-cover-portrait",
  "square covers must be letterboxed like portrait ones",
);

assert.equal(
  workCard.workCoverClass({ width: 1263, height: 814 }),
  "proj-cover",
  "landscape covers must keep the base class only",
);

assert.equal(
  typeof workCard.workCoverLoading,
  "function",
  "workCoverLoading must expose the above-the-fold loading policy",
);
assert.deepEqual(
  [0, 1, 2, 3, 4].map(workCard.workCoverLoading),
  ["eager", "eager", "eager", "eager", "lazy"],
  "the first two desktop rows must be ready for LCP selection",
);

console.log("work cover classes: ok");

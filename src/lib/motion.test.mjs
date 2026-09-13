import assert from "node:assert/strict";

let motion = {};

try {
  motion = await import("./motion.ts");
} catch {
  // The first TDD run intentionally occurs before the helper module exists.
}

assert.equal(
  typeof motion.shouldRotate,
  "function",
  "shouldRotate should expose the reel rotation policy",
);
assert.equal(
  typeof motion.wrappedIndex,
  "function",
  "wrappedIndex should expose circular gallery navigation",
);

assert.equal(
  motion.shouldRotate({
    visible: true,
    paused: false,
    hidden: false,
    reducedMotion: false,
  }),
  true,
);

for (const blocked of [
  { visible: false },
  { paused: true },
  { hidden: true },
  { reducedMotion: true },
]) {
  assert.equal(
    motion.shouldRotate({
      visible: true,
      paused: false,
      hidden: false,
      reducedMotion: false,
      ...blocked,
    }),
    false,
  );
}

assert.equal(motion.wrappedIndex(0, -1, 5), 4);
assert.equal(motion.wrappedIndex(4, 1, 5), 0);
assert.equal(motion.wrappedIndex(2, 1, 5), 3);
assert.equal(motion.wrappedIndex(2, 1, 0), -1);

console.log("motion helpers: ok");

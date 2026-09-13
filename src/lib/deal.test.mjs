import assert from "node:assert/strict";

const deal = await import("./deal.ts");

assert.equal(
  typeof deal.dealFromQueue,
  "function",
  "dealFromQueue must provide the rotating drawing queue",
);

const items = ["a", "b", "c", "d", "e"].map((id) => ({ id }));
const first = deal.dealFromQueue(items, 2, ["a", "b"], [], () => 0);
const second = deal.dealFromQueue(
  items,
  2,
  first.dealt.map((item) => item.id),
  first.remainingIds,
  () => 0,
);

assert.equal(first.remainingIds.length, 1);
assert.equal(second.dealt[0].id, first.remainingIds[0]);
assert.equal(new Set(second.dealt.map((item) => item.id)).size, 2);
assert.deepEqual(
  new Set([...first.dealt, second.dealt[0]].map((item) => item.id)),
  new Set(["c", "d", "e"]),
);

console.log("drawing queue cycles through unseen work before reusing art");

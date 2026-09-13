/** Deals a new set without repeating anything currently on the table. */
export function dealNext<T extends { id: string }>(
  items: T[],
  count: number,
  currentIds: string[],
  random = Math.random,
): T[] {
  const current = new Set(currentIds);
  const unseen = items.filter((item) => !current.has(item.id));
  const pool = [...(unseen.length >= count ? unseen : items)];
  const dealt: T[] = [];

  while (dealt.length < count && pool.length > 0) {
    const index = Math.floor(random() * pool.length);
    dealt.push(...pool.splice(index, 1));
  }

  return dealt;
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const result = [...items];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return result;
}

/**
 * Deals from a shuffled queue, refilling only after every queued item has had
 * its turn. The current set is excluded so a drawing never survives a swap.
 */
export function dealFromQueue<T extends { id: string }>(
  items: T[],
  count: number,
  currentIds: string[],
  queuedIds: string[],
  random = Math.random,
): { dealt: T[]; remainingIds: string[] } {
  const byId = new Map(items.map((item) => [item.id, item]));
  const current = new Set(currentIds);
  const queue = queuedIds.filter((id) => byId.has(id) && !current.has(id));

  if (queue.length < count) {
    const alreadyQueued = new Set(queue);
    const refill = shuffled(
      items.filter(
        (item) => !current.has(item.id) && !alreadyQueued.has(item.id),
      ),
      random,
    );
    queue.push(...refill.map((item) => item.id));
  }

  const dealtIds = queue.splice(0, count);
  return {
    dealt: dealtIds
      .map((id) => byId.get(id))
      .filter((item): item is T => Boolean(item)),
    remainingIds: queue,
  };
}

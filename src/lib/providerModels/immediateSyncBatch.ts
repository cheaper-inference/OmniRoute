/**
 * Execute immediate model sync work with bounded concurrency.
 * Unlike Promise.allSettled(ids.map(run)), this never starts every upstream
 * /models call in the same event-loop tick for providers with many accounts.
 * Each result stays in input order; one upstream failure never blocks the rest.
 */
export async function settleBoundedSyncRequests<T>(
  ids: readonly string[],
  run: (id: string) => Promise<T>,
  maxConcurrent = 2
): Promise<PromiseSettledResult<T>[]> {
  if (!Number.isSafeInteger(maxConcurrent) || maxConcurrent < 1) {
    throw new RangeError("maxConcurrent must be a positive integer");
  }
  const results = new Array<PromiseSettledResult<T>>(ids.length);
  let nextIndex = 0;
  const worker = async (): Promise<void> => {
    while (nextIndex < ids.length) {
      const index = nextIndex++;
      try {
        results[index] = { status: "fulfilled", value: await run(ids[index]) };
      } catch (reason: unknown) {
        results[index] = { status: "rejected", reason };
      }
    }
  };
  await Promise.all(Array.from({ length: Math.min(maxConcurrent, ids.length) }, () => worker()));
  return results;
}

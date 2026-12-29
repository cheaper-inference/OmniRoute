/**
 * Runs the changes to Tailscale one at a time, in the order they were asked for.
 *
 * The queues live on globalThis because Next.js may load this module once for each route.
 */
const QUEUES = Symbol.for("omniroute.tailscale.queues");
type Queues = Map<string, Promise<unknown>>;

const holder = globalThis as typeof globalThis & { [QUEUES]?: Queues };
const queues = (holder[QUEUES] ??= new Map());

export function inOrder<T>(queue: "funnel" | "state", change: () => Promise<T>): Promise<T> {
  const result = (queues.get(queue) ?? Promise.resolve()).then(change);
  // A change that failed does not hold the next one.
  queues.set(
    queue,
    result.catch(() => {})
  );
  return result;
}

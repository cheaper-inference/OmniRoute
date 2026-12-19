import type { ZcodeClientLike } from "./zcodeProtocol.ts";

/**
 * A bounded pool of live ZCode app-server clients, so a request does not pay for a process spawn,
 * the hello handshake, `initialize` and a teardown. ZCode itself keeps one client per workspace.
 *
 * The protocol multiplexes by request id, so concurrent requests share one client. A client is
 * keyed by workspace and launch command. Bounds: at
 * most `maxClients` clients; one idle for `idleMs` is closed; a request that finds the pool full of
 * busy clients gets a one-shot client that its caller closes, as without the pool. A client whose
 * call failed is closed at once (its state is unknown). When the last user of a client gave up
 * while a call was still running, the client is closed too, which stops that call.
 */
export const ZCODE_POOL_IDLE_MS = 5 * 60_000;
export const ZCODE_POOL_MAX_CLIENTS = 4;

interface PoolEntry {
  client: ZcodeClientLike;
  key: string;
  users: number;
  dead: boolean;
  served: number;
  idleTimer?: ReturnType<typeof setTimeout>;
}

// On globalThis: the executor and the graceful shutdown may load this module twice (bundling).
const POOL = Symbol.for("omniroute.zcodeAppServerPool");
const globals = globalThis as unknown as Record<symbol, Set<PoolEntry> | undefined>;
const entries: Set<PoolEntry> = (globals[POOL] ??= new Set<PoolEntry>());
const leased = new WeakMap<object, { reused: boolean; evict: () => void }>();
const owners = new WeakMap<object, number>();
let ownerCount = 0;
let exitHookInstalled = false;

/** A key part for an object (a client factory) whose clients must not be shared with others. */
export function zcodePoolOwner(owner: object): string {
  let id = owners.get(owner);
  if (id === undefined) owners.set(owner, (id = ++ownerCount));
  return `owner#${id}`;
}

export function zcodePooledClientCount(): number {
  return entries.size;
}

/** True for a pooled client that already served an earlier request (it may have died while idle). */
export function isReusedZcodeClient(client: object): boolean {
  return leased.get(client)?.reused === true;
}

/**
 * This client cannot serve the request (its registry view lacks the model): never hand it out again.
 * Other users finish their calls; the last one to close it ends the process. No-op for a client
 * that is not a pooled lease.
 */
export function evictZcodeClient(client: object): void {
  leased.get(client)?.evict();
}

/** The process behind the client is gone (it exited, was closed or is not ready): no model answer. */
export function isZcodeTransportError(error: unknown): boolean {
  const message = (error as { message?: unknown } | null)?.message;
  return (
    typeof message === "string" && /^ZCode app-server (exited|closed|is not ready)/.test(message)
  );
}

function discard(entry: PoolEntry): Promise<void> {
  clearTimeout(entry.idleTimer);
  entries.delete(entry);
  entry.dead = true;
  return entry.client.close().catch(() => undefined);
}

/** Close every pooled client. The graceful shutdown calls this; it is safe to call twice. */
export async function stopZcodeAppServerPool(): Promise<void> {
  await Promise.all([...entries].map(discard));
}

/** The client for one request: a pooled one for `key`, else a new one, else a one-shot one. */
export function acquireZcodeClient(
  key: string,
  create: () => ZcodeClientLike,
  limits: { idleMs?: number; maxClients?: number } = {}
): ZcodeClientLike {
  const idleMs = limits.idleMs ?? ZCODE_POOL_IDLE_MS;
  const maxClients = limits.maxClients ?? ZCODE_POOL_MAX_CLIENTS;
  let entry = [...entries].find((candidate) => candidate.key === key && !candidate.dead);
  if (!entry) {
    if (entries.size >= maxClients) {
      const idle = [...entries].find((candidate) => candidate.users === 0);
      if (idle) void discard(idle);
    }
    if (entries.size >= maxClients) return create();
    entry = { client: create(), key, users: 0, dead: false, served: 0 };
    entries.add(entry);
    if (!exitHookInstalled) {
      exitHookInstalled = true;
      // Backstop for an exit that skips the graceful shutdown: close() sends SIGTERM at once.
      process.once("exit", () => void stopZcodeAppServerPool());
    }
  }

  const pooled = entry;
  clearTimeout(pooled.idleTimer);
  pooled.users += 1;
  const reused = pooled.served > 0;
  pooled.served += 1;
  let inFlight = 0;
  let released = false;
  const track = async <T>(run: () => Promise<T>): Promise<T> => {
    inFlight += 1;
    try {
      return await run();
    } catch (error) {
      pooled.dead = true; // unknown state: never hand it out again; the last user closes it
      throw error;
    } finally {
      inFlight -= 1;
    }
  };
  const lease: ZcodeClientLike = {
    start: () => track(() => pooled.client.start()),
    // initialize and getView still run on every request: a child that exited while idle is
    // restarted by start(), and the new process needs both again.
    call: (channel, method, args) => track(() => pooled.client.call(channel, method, args)),
    async close() {
      if (released) return;
      released = true;
      pooled.users -= 1;
      // A call still running means its caller gave up: nobody new may use this client.
      if (inFlight > 0) pooled.dead = true;
      if (pooled.users > 0) return;
      if (pooled.dead) return discard(pooled);
      pooled.idleTimer = setTimeout(() => void discard(pooled), idleMs);
      pooled.idleTimer.unref?.();
    },
  };
  leased.set(lease, {
    reused,
    evict: () => {
      pooled.dead = true;
    },
  });
  return lease;
}

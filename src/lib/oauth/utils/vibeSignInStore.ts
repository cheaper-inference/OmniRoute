/**
 * Pending Mistral Vibe browser sign-ins.
 *
 * `POST console.mistral.ai/api/vibe/sign-in` hands back a `poll_url` on the
 * console origin. The dashboard only round-trips the `process_id`, so the
 * server keeps the validated poll URL for the lifetime of the flow: the URL
 * that gets fetched is always the one Mistral returned and this module
 * validated, never a string supplied by a client.
 *
 * State lives in a module map (like `deviceFlowTickets`) because the OAuth
 * poll loop is a sequence of same-process requests; it prunes expired entries
 * on every write and is capped so a sign-in storm cannot grow it unbounded.
 */

export type PendingVibeSignIn = {
  pollUrl: string;
  expiresAtMs: number;
};

const DEFAULT_TTL_MS = 10 * 60 * 1000;
const MAX_PENDING = 32;

type Store = Map<string, PendingVibeSignIn>;

const globalStore = globalThis as typeof globalThis & {
  __mistralVibeSignIns?: Store;
};

function store(): Store {
  let current = globalStore.__mistralVibeSignIns;
  if (!current) {
    current = new Map<string, PendingVibeSignIn>();
    globalStore.__mistralVibeSignIns = current;
  }
  return current;
}

export function rememberVibeSignIn(
  processId: string,
  pollUrl: string,
  expiresAtMs: number,
  now = Date.now()
): void {
  const entries = store();
  for (const [key, value] of entries) {
    if (value.expiresAtMs <= now) entries.delete(key);
  }
  while (entries.size >= MAX_PENDING) {
    const oldest = entries.keys().next();
    if (oldest.done) break;
    entries.delete(oldest.value);
  }
  entries.set(processId, {
    pollUrl,
    expiresAtMs: Math.min(expiresAtMs, now + DEFAULT_TTL_MS),
  });
}

export function peekVibeSignIn(processId: string, now = Date.now()): PendingVibeSignIn | null {
  const entry = store().get(processId);
  if (!entry || entry.expiresAtMs <= now) return null;
  return entry;
}

export function forgetVibeSignIn(processId: string): void {
  store().delete(processId);
}

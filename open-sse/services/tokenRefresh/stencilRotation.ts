import { AsyncLocalStorage } from "node:async_hooks";
import { opaqueTokenFingerprint } from "../../utils/opaqueTokenFingerprint.ts";
import { isStencilProvider } from "../../config/providers/registry/stencil/index.ts";
import { getRegisteredConnectionStore } from "../../utils/registeredConnectionStore.ts";

type Grant = { accessToken?: string | null; refreshToken: string };
type Rotation = Grant & { connectionId: string };
type Replacement = Grant & { accessToken: string; expiresIn?: number; expiresAt?: string };
type Persist = (tokens: Replacement) => Promise<void>;
type Stored = Grant & { provider: string; authType: string };

// The mutex leader may be discovery, a health check or an executor. Carry the
// same precondition into whichever writer it uses, including across route bundles.
const key = Symbol.for("omniroute.stencilRotation");
const stores = globalThis as typeof globalThis & { [key]?: AsyncLocalStorage<Rotation> };
export const stencilRotation = (stores[key] ??= new AsyncLocalStorage<Rotation>());

export function stencilGrantVersion(grant: Grant): string {
  // Bind the recovery record to the original pair without retaining the old secrets.
  return opaqueTokenFingerprint(JSON.stringify([grant.accessToken ?? "", grant.refreshToken]));
}

/** Called under the connection mutex, before consulting the short-lived rotation map. */
export async function recoverStencilRotation(connectionId: string, persist?: Persist) {
  const store = getRegisteredConnectionStore();
  const recovery = store?.stencilRecovery;
  if (!store || !recovery) {
    if (persist) throw new Error("OMP Pass credential store unavailable");
    return;
  }
  const pending = recovery.load(connectionId);
  if (!pending) return;

  const current = (await store.getProviderConnectionById(connectionId)) as Stored | null;
  const { accessToken, refreshToken, expiresAt } = pending;
  const result = { accessToken, refreshToken, expiresAt };
  if (!current || !isStencilProvider(current.provider) || current.authType !== "oauth") {
    recovery.clear(connectionId, pending.version);
    throw new Error("OMP Pass connection no longer available");
  }
  if (current.accessToken !== accessToken || current.refreshToken !== refreshToken) {
    if (stencilGrantVersion(current) !== pending.version) {
      recovery.clear(connectionId, pending.version);
      throw new Error("OMP Pass credentials changed during recovery");
    }
    if (!persist) throw new Error("OMP Pass rotation requires a credential writer");
    await persistStencilRotation(
      { connectionId, accessToken: current.accessToken, refreshToken: current.refreshToken },
      result,
      persist
    );
  }
  recovery.clear(connectionId, pending.version);
  return result;
}

/** Persist inside the connection mutex. A callback can swallow a failed write. */
export async function persistStencilRotation(
  presented: Rotation,
  result: Replacement,
  persist: Persist
): Promise<void> {
  const store = getRegisteredConnectionStore();
  if (!store) throw new Error("OMP Pass credential store unavailable");
  const { connectionId, accessToken, refreshToken } = presented;
  const expected = { connectionId, accessToken, refreshToken };
  // Record newly issued rotations before attempting the database write. A
  // replay already has an absolute expiry and must never restart its lifetime.
  let pendingVersion: string | undefined;
  if (result.refreshToken !== refreshToken && result.expiresIn) {
    pendingVersion = stencilGrantVersion(expected);
    store.stencilRecovery?.save({
      connectionId,
      version: pendingVersion,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken,
      expiresAt: new Date(Date.now() + result.expiresIn * 1000).toISOString(),
    });
  }
  // Retry only the local write, never the issuer's single-use grant.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      await stencilRotation.run(expected, persist, result);
    } catch {
      // A callback may fail after commit. Check the durable pair before retrying.
    }
    let saved: Stored | null;
    try {
      saved = (await store.getProviderConnectionById(connectionId)) as Stored | null;
    } catch {
      // A database outage can affect both the write and the confirmation read.
      continue;
    }
    if (saved && isStencilProvider(saved.provider) && saved.authType === "oauth") {
      if (saved.accessToken === result.accessToken && saved.refreshToken === result.refreshToken) {
        if (pendingVersion) store.stencilRecovery?.clear(connectionId, pendingVersion);
        return;
      }
      if (saved.refreshToken === refreshToken && (saved.accessToken ?? "") === (accessToken ?? "")) {
        continue;
      }
    }
    if (pendingVersion) store.stencilRecovery?.clear(connectionId, pendingVersion);
    throw new Error("OMP Pass credentials changed during rotation");
  }
  throw new Error("Could not commit OMP Pass credential rotation");
}

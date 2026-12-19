import { AsyncLocalStorage } from "node:async_hooks";
import { isStencilProvider } from "../../config/providers/registry/stencil/index.ts";
import { getRegisteredConnectionStore } from "../../utils/registeredConnectionStore.ts";

type Grant = { accessToken?: string | null; refreshToken: string };
type Rotation = Grant & { connectionId: string };

// The mutex leader may be discovery, a health check or an executor. Carry the
// same precondition into whichever writer it uses, including across route bundles.
const key = Symbol.for("omniroute.stencilRotation");
const stores = globalThis as typeof globalThis & { [key]?: AsyncLocalStorage<Rotation> };
export const stencilRotation = (stores[key] ??= new AsyncLocalStorage<Rotation>());

/** Persist inside the connection mutex. A callback can swallow a failed write. */
export async function persistStencilRotation(
  presented: Rotation,
  result: Grant,
  persist: (tokens: Grant) => Promise<void>
): Promise<void> {
  const store = getRegisteredConnectionStore();
  if (!store) throw new Error("OMP Pass credential store unavailable");
  const { connectionId, accessToken, refreshToken } = presented;
  const expected = { connectionId, accessToken, refreshToken };
  // Retry only the local write, never the issuer's single-use grant.
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      await stencilRotation.run(expected, persist, result);
    } catch {
      // A callback may fail after commit. Check the durable pair before retrying.
    }
    const saved = (await store.getProviderConnectionById(connectionId)) as
      | (Grant & { provider: string; authType: string })
      | null;
    if (!saved || !isStencilProvider(saved.provider) || saved.authType !== "oauth") break;
    if (saved.accessToken === result.accessToken && saved.refreshToken === result.refreshToken) {
      return;
    }
    if (saved.refreshToken !== refreshToken || (saved.accessToken ?? "") !== (accessToken ?? "")) {
      break;
    }
  }
  throw new Error("Could not commit OMP Pass credential rotation");
}

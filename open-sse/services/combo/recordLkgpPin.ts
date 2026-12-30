/**
 * Record persisted LKGP pins after a combo target succeeds.
 *
 * Non-blocking by design: the fallback loop never waits on these SQLite
 * writes. A failed write is not silent — it logs a warning carrying the
 * combo, the execution key and the provider. The returned promise never
 * rejects: routing callers ignore it, tests await it.
 */

import { writePins, type SetLkgp, type WarnLogger } from "./lkgpPinStore.ts";

export function recordLkgpPin(opts: {
  comboName: string;
  executionKey: string;
  comboId: string | null | undefined;
  provider: string;
  connectionId: string | undefined;
  log?: WarnLogger;
  tag?: string;
  /** Test seam; the routing path always resolves the writer from @/lib/db/settings/lkgp. */
  setLKGP?: SetLkgp;
}): Promise<void> {
  const { comboName, executionKey, comboId, provider, connectionId } = opts;
  const log = opts.log;
  const tag = opts.tag ?? "COMBO";
  const setLKGP = opts.setLKGP;
  return writePins(comboName, executionKey, comboId, provider, connectionId, setLKGP).catch(
    (err: unknown) => {
      log?.warn?.(tag, "Failed to record Last Known Good Provider. This is non-fatal.", {
        combo: comboName,
        comboId: comboId ?? null,
        executionKey,
        provider,
        connectionId: connectionId ?? null,
        err,
      });
    }
  );
}

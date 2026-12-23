/** Persist combo and target pins through the dedicated LKGP database module.
 * Keep loading lazy so injected writers can run without opening the database.
 */
export type WarnLogger = { warn?: (tag: string, msg: string, data?: unknown) => void } | null;
export type SetLkgp = (
  comboName: string,
  modelKey: string,
  provider: string,
  connectionId?: string
) => Promise<void>;

export async function writePins(
  comboName: string,
  executionKey: string,
  comboId: string | null | undefined,
  provider: string,
  connectionId: string | undefined,
  setLKGPFn: SetLkgp | undefined
): Promise<void> {
  const set = setLKGPFn ?? (await import("@/lib/db/settings/lkgp")).setLKGP;
  const comboKey = comboId || comboName;
  if (comboKey === comboName) {
    await set(comboName, comboKey, provider, connectionId);
    return;
  }
  await Promise.all([
    set(comboName, executionKey, provider, connectionId),
    set(comboName, comboKey, provider, connectionId),
  ]);
}

export type ClearLkgp = (comboName: string, modelKey: string) => Promise<void>;

/** The target whose failure triggered the clear, when the caller has one in scope. */
export type FailedTarget = { provider?: string | null; connectionId?: string | null } | null;

export async function clearPins(
  comboName: string,
  executionKey: string | null | undefined,
  comboId: string | null | undefined,
  clearLKGP: ClearLkgp | undefined,
  failed: FailedTarget
): Promise<void> {
  const clear = clearLKGP ?? (await import("@/lib/db/settings/lkgp")).clearLKGP;
  const comboKey = comboId || comboName;

  // The target-scoped pin is unambiguously about the target that just failed.
  const pending: Promise<void>[] = executionKey ? [clear(comboName, executionKey)] : [];

  if (!failed?.provider) {
    // No target in scope: previous unconditional behaviour.
    pending.push(clear(comboName, comboKey));
  } else {
    const { getLKGP } = await import("@/lib/db/settings/lkgp");
    const pin = await getLKGP(comboName, comboKey);
    // Same provider, and — when both sides carry one — the same connection.
    // A sibling connection failing does not make the pinned one stale.
    const namesFailedTarget =
      pin?.provider === failed.provider &&
      (!pin?.connectionId || !failed.connectionId || pin.connectionId === failed.connectionId);
    if (namesFailedTarget) pending.push(clear(comboName, comboKey));
  }

  await Promise.all(pending);
}

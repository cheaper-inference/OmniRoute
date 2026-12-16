// #16714: when the Codex client-version refresh failed (source "fallback"), the backend may hide
// models gated behind a newer client. A live list that is a strict subset of the connection's
// stored catalog is then not trustworthy enough to replace it. Healthy sources (override,
// registry, pinned) stay authoritative.

type IdModel = { id?: unknown };

export function shouldKeepStoredCodexCatalog(
  versionSource: string,
  liveModels: readonly IdModel[],
  storedModels: readonly IdModel[]
): boolean {
  if (versionSource !== "fallback" || storedModels.length === 0) return false;
  const liveIds = new Set(liveModels.map((model) => model.id));
  return storedModels.some((model) => !liveIds.has(model.id));
}

/**
 * Stored rows that may stay in the stored catalog: every row the reconciler did not retire. A
 * version-gated candidate stays, because the client version is a state of this process (it starts on
 * the built-in floor and a refresh can fail), and a row deleted here comes back only with a healthy
 * live discovery. The response still hides it while the client is too old.
 */
export function selectRetainedCodexModels<T extends IdModel>(
  storedModels: readonly T[],
  catalog: { activeModels: readonly IdModel[]; candidateModels: readonly IdModel[] }
): T[] {
  const knownIds = new Set(
    [...catalog.activeModels, ...catalog.candidateModels].map((model) => model.id)
  );
  return storedModels.filter((model) => knownIds.has(model.id));
}

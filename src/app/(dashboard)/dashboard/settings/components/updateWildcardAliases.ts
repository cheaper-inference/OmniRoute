export interface WildcardAlias {
  pattern: string;
  target: string;
}

export async function updateWildcardAliases(
  wildcardAliases: WildcardAlias[],
  update: (current: WildcardAlias[]) => WildcardAlias[],
  failureMessage: string
): Promise<WildcardAlias[]> {
  const settingsRes = await fetch("/api/settings", { cache: "no-store" });
  if (!settingsRes.ok) throw new Error("Failed to load current settings");
  const settingsData = await settingsRes.json();
  const revision =
    typeof settingsData.settingsRevision === "number" ? settingsData.settingsRevision : 0;
  const currentWildcards = Array.isArray(settingsData.wildcardAliases)
    ? settingsData.wildcardAliases
    : wildcardAliases;
  const updated = update(currentWildcards);
  const res = await fetch("/api/settings", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ wildcardAliases: updated, expectedRevision: revision }),
  });
  if (res.status === 409) throw new Error("Settings conflict — refresh and retry");
  if (!res.ok) throw new Error(failureMessage);
  return updated;
}

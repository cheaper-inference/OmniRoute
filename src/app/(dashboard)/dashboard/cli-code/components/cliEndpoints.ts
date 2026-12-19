type SavedEndpoint = { name: string; baseUrl: string };

export const ensureV1 = (value: string): string => {
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed) return "";
  return `${trimmed.replace(/(?:\/v1)+$/, "")}/v1`;
};

export const readPresets = (storageKey: string): SavedEndpoint[] => {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is SavedEndpoint =>
      Boolean(
        item &&
        typeof item === "object" &&
        typeof item.name === "string" &&
        typeof item.baseUrl === "string"
      )
    );
  } catch {
    return [];
  }
};

export const getTunnelUrl = (body: unknown): string => {
  if (!body || typeof body !== "object") return "";
  const record = body as Record<string, unknown>;
  for (const key of ["apiUrl", "publicUrl", "tunnelUrl"]) {
    if (typeof record[key] === "string" && record[key]) return ensureV1(record[key]);
  }
  return "";
};

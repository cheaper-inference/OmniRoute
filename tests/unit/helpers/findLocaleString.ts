function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

export function findLocaleString(obj: unknown, key: string): string | undefined {
  if (!isObject(obj)) return undefined;
  for (const [k, v] of Object.entries(obj)) {
    if (k === key && typeof v === "string") return v;
    if (isObject(v)) {
      const found = findLocaleString(v, key);
      if (found !== undefined) return found;
    }
  }
  return undefined;
}

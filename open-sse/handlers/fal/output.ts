type RecordValue = Record<string, unknown>;

function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

function isRecord(value: unknown): value is RecordValue {
  return value !== null && typeof value === "object" && !isUnknownArray(value);
}

/** Keep native output and every downloadable file without modifying signed URLs. */
export function normalizeFalOutput(payload: unknown) {
  const artifacts: RecordValue[] = [];
  function visit(value: unknown, path: string) {
    if (typeof value === "string" && /^(https:\/\/|data:|blob:)/.test(value)) {
      artifacts.push({ url: value, path });
      return;
    }
    if (isUnknownArray(value)) {
      value.forEach((item, i) => visit(item, `${path}[${i}]`));
      return;
    }
    if (!isRecord(value)) return;
    if (typeof value.url === "string" && /^(https:\/\/|data:|blob:)/.test(value.url)) {
      artifacts.push({ path, ...value });
    }
    for (const [key, item] of Object.entries(value)) {
      if (key !== "url") visit(item, `${path}.${key}`);
    }
  }
  visit(payload, "$");
  return { artifacts, output: payload };
}

// Preserve repeated parameters as arrays so each route schema can reject duplicate scalar fields.
export function queryRecord(searchParams: URLSearchParams): Record<string, string | string[]> {
  const values: Record<string, string | string[]> = {};
  for (const [key, value] of searchParams) {
    const existing = values[key];
    values[key] =
      existing === undefined
        ? value
        : Array.isArray(existing)
          ? [...existing, value]
          : [existing, value];
  }
  return values;
}

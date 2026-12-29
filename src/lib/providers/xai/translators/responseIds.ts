export function genId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 14)}`;
}

export function resolveToolCallId(
  item: { call_id?: string; id?: string },
  prefix: "call" | "toolu"
): string {
  return item.call_id ?? item.id ?? genId(prefix);
}

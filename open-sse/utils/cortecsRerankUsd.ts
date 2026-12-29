/** Request USD only for the Cortecs rerank endpoint, irrespective of the node alias. */
export function isCortecsRerankUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.origin === "https://api.cortecs.ai" &&
      !url.username &&
      !url.password &&
      ["/v1/rerank", "/rerank"].includes(url.pathname)
    );
  } catch {
    return false;
  }
}

export const CORTECS_RERANK_USD_HEADERS = { "x-cortecs-cost-unit": "USD" } as const;

export function markUnknownCortecsCost(headers: Headers): void {
  headers.delete("x-omniroute-response-cost");
  headers.set("x-omniroute-cost-status", "unknown");
}

/** Call only when the outbound request selected USD. Do not apply a credit multiplier. */
export function readCortecsRerankUsd(data: { usage?: unknown } | null) {
  const raw = data?.usage;
  const usage = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const tokens: Record<string, number> = {};
  for (const field of ["prompt_tokens", "completion_tokens", "total_tokens"]) {
    const value = usage[field];
    if (typeof value === "number" && Number.isSafeInteger(value) && value >= 0)
      tokens[field] = value;
  }
  const cost = usage.cost;
  const costUsd = typeof cost === "number" && Number.isFinite(cost) && cost >= 0 ? cost : null;
  if (costUsd !== null) tokens.cost_usd = costUsd;
  return { costUsd, tokens };
}

/** Provider-reported money is log metadata, never normalized token usage. */
export function validateBuyerCostMicro(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function usageContainers(payload: unknown): Record<string, unknown>[] {
  if (!isRecord(payload)) return [];
  const containers: Record<string, unknown>[] = [];
  for (const owner of [payload, payload.message, payload.response]) {
    if (!isRecord(owner)) continue;
    const { usage } = owner;
    if (isRecord(usage)) containers.push(usage);
  }
  return containers;
}

function hasReportedCost(usage: Record<string, unknown>): usage is { buyer_cost_micro: unknown } {
  return Object.hasOwn(usage, "buyer_cost_micro");
}

export function readBuyerCostMicro(payload: unknown): number | null | undefined {
  const reported = usageContainers(payload).find(hasReportedCost);
  return reported ? validateBuyerCostMicro(reported.buyer_cost_micro) : undefined;
}

/** A multi-leg log is exact only when every leg reported its micro-dollar charge. */
export function sumBuyerCostMicro(
  receipts: ReadonlyArray<{ buyerCostMicro?: unknown }>
): number | null {
  if (receipts.length === 0 || new Set(receipts).size !== receipts.length) return null;
  let total = 0;
  for (const receipt of receipts) {
    const value = validateBuyerCostMicro(receipt.buyerCostMicro);
    if (value === null || !Number.isSafeInteger(value)) return null;
    total += value;
  }
  return Number.isSafeInteger(total) ? total : null;
}

const buyerCostByStream = new WeakMap<object, () => number | null>();

/** Keep the raw charge available when disconnect finalization precedes flush. */
export function registerStreamBuyerCost(stream: object, read: () => number | null): void {
  buyerCostByStream.set(stream, read);
}

export function readStreamBuyerCost(stream: object | null | undefined): number | null {
  if (!stream) return null;
  try {
    return validateBuyerCostMicro(buyerCostByStream.get(stream)?.());
  } catch {
    return null;
  }
}

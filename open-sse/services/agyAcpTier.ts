const TRIAL = /(?:^|[^a-z])trial(?:$|[^a-z])/i;
const BUNDLED = /(?:^|[^a-z])bundled(?:$|[^a-z])/i;
const PAID = /(?:^|[^a-z])paid(?:$|[^a-z])/i;
const ULTRA = /(?:^|[^a-z])ultra(?:$|[^a-z])/i;
const PRO = /(?:^|[^a-z])pro(?:$|[^a-z])/i;
const FREE = /(?:^|[^a-z])free(?:$|[^a-z])/i;

function planText(value: unknown): string {
  const text = typeof value === "string" ? value.trim() : "";
  return /^unknown$/i.test(text) ? "" : text;
}

function fallbackTier(
  names: string[],
  id: string,
  pro: boolean,
  bundled: boolean
): ReturnType<typeof resolveAgyAcpTier> {
  if (bundled) return { label: pro ? "Bundled Pro" : "Bundled", kind: "bundled" };
  const label = names.find((name) => name && !TRIAL.test(name));
  if (!label && FREE.test(id)) return { label: "Free", kind: "standard" };
  return { label: label || (pro ? "Pro" : null), kind: "standard" };
}

function shouldKeepTierId(
  current: Record<string, unknown>,
  kind: ReturnType<typeof resolveAgyAcpTier>["kind"]
): boolean {
  const idKind = resolveAgyAcpTier({}, current.agyTierId).kind;
  return (
    idKind === kind ||
    (idKind === "standard" && kind !== "ultra") ||
    (idKind === "trial" && kind === "bundled")
  );
}

/** A usage read can repeat the generic product name without the session's purchase details. */
export function resolveAgyAcpTier(
  data: Record<string, unknown>,
  reported?: unknown
): { label: string | null; kind: "ultra" | "paid" | "trial" | "bundled" | "standard" } {
  const names = [reported, data.agyTier, data.agyTierLabel, data.agyPlanType, data.plan].map(
    planText
  );
  const id = planText(data.agyTierId);
  const evidence = [...names, id];
  const pro = evidence.some((value) => PRO.test(value));
  const bundled = evidence.some((value) => BUNDLED.test(value));
  const paid = evidence.some((value) => PAID.test(value) && !TRIAL.test(value));
  const trial =
    typeof data.agyIsTrial === "boolean"
      ? data.agyIsTrial
      : evidence.some((value) => TRIAL.test(value));

  if (evidence.some((value) => ULTRA.test(value))) {
    const label = names.find((name) => ULTRA.test(name) && !TRIAL.test(name));
    return { label: label || "Ultra", kind: "ultra" };
  }
  if (paid || (pro && data.agyIsTrial === false)) {
    const label = names.find((name) => PAID.test(name) && PRO.test(name) && !TRIAL.test(name));
    return { label: label || (pro ? "Paid Pro" : "Paid"), kind: "paid" };
  }
  if (trial) {
    const label = names.find((name) => TRIAL.test(name) && (!pro || PRO.test(name)));
    return { label: label || (pro ? "Pro Trial" : "Trial"), kind: bundled ? "bundled" : "trial" };
  }
  return fallbackTier(names, id, pro, bundled);
}

/** A product name alone cannot replace the account's purchase details. */
export function agyAcpTierPatch(
  current: Record<string, unknown>,
  name: string,
  id?: string
): Record<string, unknown> | null {
  const agyTier = planText(name);
  if (!agyTier) return null;
  const agyTierId = planText(id);
  const { kind } = resolveAgyAcpTier({ agyTier, agyTierId });
  if (kind === "standard") {
    if (agyTierId && agyTierId !== current.agyTierId) return { agyTier, agyTierId };
    if (current.agyTier === agyTier || resolveAgyAcpTier({}, current.agyTier).kind !== kind)
      return null;
    return { agyTier };
  }

  // Name-only reports follow the same evidence precedence as quota refreshes.
  if (!agyTierId && kind !== resolveAgyAcpTier(current, agyTier).kind) return null;
  const keepId = shouldKeepTierId(current, kind);
  const patch = {
    agyTier,
    agyTierId: agyTierId || (keepId ? current.agyTierId : undefined),
    agyTierLabel: undefined,
    agyPlanType: undefined,
    agyIsTrial: undefined,
    plan: undefined,
  };
  return Object.entries(patch).some(([key, value]) => current[key] !== value) ? patch : null;
}

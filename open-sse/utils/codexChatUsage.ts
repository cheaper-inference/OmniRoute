type Row = Record<string, unknown>;

/** Restore only Codex observations after Chat sanitization and token reconciliation. */
export function carryCodexChatUsage(translated: Row, client: Row, fallback: boolean) {
  if (fallback) client.provider_model = null;
  if (!Object.hasOwn(translated, "provider_model")) return;
  const model = translated.provider_model;
  client.provider_model = typeof model === "string" && model ? model : null;
  const tier = translated.service_tier;
  if (typeof tier === "string" && tier.trim()) client.service_tier = tier;
  const charge = (translated.usage as Row | undefined)?.cost_usd;
  if (
    typeof charge === "number" &&
    Number.isFinite(charge) &&
    charge >= 0 &&
    client.usage &&
    typeof client.usage === "object"
  ) {
    client.usage = { ...client.usage, cost_usd: charge };
  }
}

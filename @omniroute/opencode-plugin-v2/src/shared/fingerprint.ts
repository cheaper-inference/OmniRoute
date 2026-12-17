import { createHash } from "node:crypto";

/**
 * Fingerprint the CONTENT of a catalog snapshot (not endpoint/credential
 * identity) so lazy refresh can reload-after-publish only when something
 * actually changed.
 *
 * sha256 over sorted model identity + capability/limit lines plus sorted combo
 * ids, joined with `\n`. Order-insensitive: two snapshots with the same
 * entries in different order hash identically.
 */
export interface CatalogFingerprintModel {
  id: string;
  release_date?: string;
  last_updated?: string;
  context_length?: number;
  max_input_tokens?: number;
  max_output_tokens?: number;
  input_modalities?: string[];
  output_modalities?: string[];
  capabilities?: {
    tool_calling?: boolean;
    reasoning?: boolean;
    vision?: boolean;
    thinking?: boolean;
    attachment?: boolean;
    structured_output?: boolean;
    temperature?: boolean;
    effort_tiers?: string[];
  };
}

function serializeCapabilities(caps: CatalogFingerprintModel["capabilities"]): string {
  if (!caps) return "";
  const tiers = Array.isArray(caps.effort_tiers)
    ? JSON.stringify(
        [...caps.effort_tiers].filter((t) => typeof t === "string" && t.length > 0).sort()
      )
    : "";
  const flags = [
    caps.tool_calling,
    caps.reasoning,
    caps.vision,
    caps.thinking,
    caps.attachment,
    caps.structured_output,
    caps.temperature,
  ]
    .map((v) => (v === undefined ? "" : String(v)))
    .join(",");
  return `${flags};${tiers}`;
}

export function catalogContentFingerprint(
  models: CatalogFingerprintModel[],
  combos: { id: string }[]
): string {
  const modelLines = models
    .map((m) => {
      const inMod = Array.isArray(m.input_modalities)
        ? JSON.stringify([...m.input_modalities].sort())
        : "";
      const outMod = Array.isArray(m.output_modalities)
        ? JSON.stringify([...m.output_modalities].sort())
        : "";
      return [
        m.id,
        m.release_date ?? "",
        m.last_updated ?? "",
        m.context_length ?? "",
        m.max_input_tokens ?? "",
        m.max_output_tokens ?? "",
        inMod,
        outMod,
        serializeCapabilities(m.capabilities),
      ].join("|");
    })
    .sort()
    .join("\n");
  const comboLines = combos
    .map((c) => c.id)
    .sort()
    .join("\n");
  return createHash("sha256").update(`${modelLines}\n${comboLines}`).digest("hex");
}

/**
 * Digest of the optional tier (combos membership, provider connections,
 * enrichment). The catalog fingerprint covers model and combo ids only, so an
 * overlay that moves — a renamed model, a provider going unusable — leaves it
 * unchanged. Reloading on every refresh instead would ask the host to rebuild
 * its catalog once per TTL window for nothing.
 */
export function optionalTierFingerprint(
  providers: {
    id?: string;
    name?: string;
    testStatus?: string;
    isActive?: boolean;
    providerDisplayName?: string;
  }[],
  enrichment:
    | Map<
        string,
        {
          name?: string;
          freeType?: string;
          providerDisplayName?: string;
          monthlyTokens?: number;
          creditTokens?: number;
          pricing?: Record<string, number | undefined>;
        }
      >
    | undefined,
  combos: { id: string; name?: string; models?: unknown[] }[] = []
): string {
  const parts: string[] = [];
  // Membership matters: a combo keeping its id while losing a member is a
  // different combo to anyone picking it.
  parts.push(
    combos
      .map((c) => c.id + "|" + (c.name ?? "") + "|" + String(c.models?.length ?? 0))
      .sort()
      .join(",")
  );
  // A provider going quiet or getting renamed is as visible to the user as a
  // price move: its activity flag and display name belong in the digest.
  parts.push(
    providers
      .map(
        (p) =>
          (p.id ?? p.name ?? "") +
          ":" +
          (p.testStatus ?? "") +
          ":" +
          String(p.isActive ?? "") +
          ":" +
          (p.providerDisplayName ?? "")
      )
      .sort()
      .join(",")
  );
  if (enrichment !== undefined) {
    const rows: string[] = [];
    for (const [key, entry] of enrichment) {
      // Pricing is part of what the user sees, so a price move must reach
      // the picker without waiting for an id to change.
      const price = entry.pricing
        ? Object.entries(entry.pricing)
            .map(([k, v]) => k + "=" + String(v ?? ""))
            .sort()
            .join(";")
        : "";
      rows.push(
        key +
          "|" +
          (entry.name ?? "") +
          "|" +
          (entry.freeType ?? "") +
          "|" +
          (entry.providerDisplayName ?? "") +
          "|" +
          String(entry.monthlyTokens ?? "") +
          ";" +
          String(entry.creditTokens ?? "") +
          "|" +
          price
      );
    }
    rows.sort();
    parts.push(String(enrichment.size));
    parts.push(rows.join("\n"));
  }
  return createHash("sha256").update(parts.join(" ")).digest("hex");
}

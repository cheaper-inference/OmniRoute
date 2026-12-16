/**
 * Decisions-only providers (#13987, #14498).
 *
 * These providers hold a credential and a registry entry (models, pricing,
 * discovery) but have no chat shape: their only dispatch surface is
 * POST /v1/systemone. Chat routing, chat catalogs and combos must never select
 * them — without the guard, getExecutor() would hand the provider key to the
 * DefaultExecutor and post a chat body to the decisions endpoint.
 */
import { TYPESAFE_SYSTEMONE_PROVIDER_ID } from "./systemOneRegistry.ts";
import { SUBQ_SYSTEMONE_PROVIDER_ID } from "./providers/registry/subq/index.ts";
import { NACE_SYSTEMONE_PROVIDER_ID } from "./providers/registry/nace/index.ts";

export const DECISIONS_ONLY_PROVIDER_IDS: ReadonlySet<string> = new Set([
  TYPESAFE_SYSTEMONE_PROVIDER_ID,
  SUBQ_SYSTEMONE_PROVIDER_ID,
  NACE_SYSTEMONE_PROVIDER_ID,
]);

export function isDecisionsOnlyProvider(provider: string | null | undefined): boolean {
  if (typeof provider !== "string") return false;
  return DECISIONS_ONLY_PROVIDER_IDS.has(provider.trim().toLowerCase());
}

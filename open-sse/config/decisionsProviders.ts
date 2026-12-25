/**
 * Decisions-only providers (#13987, #14498).
 *
 * These providers hold a credential and a registry entry (models, pricing,
 * discovery) but have no chat shape: their only dispatch surface is
 * POST /v1/systemone. Chat routing, chat catalogs and combos must never select
 * them — without the guard, getExecutor() would hand the provider key to the
 * DefaultExecutor and post a chat body to the decisions endpoint.
 *
 * `emissary` is in the set for the same reason, but it holds the key of a router
 * strategy and has no models and no System One surface.
 */
import {
  GEMINI_DECISION_MODEL_IDS,
  GEMINI_SYSTEMONE_PROVIDER_ID,
  TYPESAFE_SYSTEMONE_PROVIDER_ID,
} from "./systemOneRegistry.ts";
import { SUBQ_SYSTEMONE_PROVIDER_ID } from "./providers/registry/subq/index.ts";
import { NACE_SYSTEMONE_PROVIDER_ID } from "./providers/registry/nace/index.ts";
import { EMISSARY_PROVIDER_ID } from "../services/emissary/schema.ts";

export const DECISIONS_ONLY_PROVIDER_IDS: ReadonlySet<string> = new Set([
  TYPESAFE_SYSTEMONE_PROVIDER_ID,
  SUBQ_SYSTEMONE_PROVIDER_ID,
  NACE_SYSTEMONE_PROVIDER_ID,
  EMISSARY_PROVIDER_ID,
]);

export function isDecisionsOnlyProvider(provider: string | null | undefined): boolean {
  if (typeof provider !== "string") return false;
  return DECISIONS_ONLY_PROVIDER_IDS.has(provider.trim().toLowerCase());
}

/**
 * Why chat refuses a decisions-only provider. `systemOneMessage` replaces the System One
 * text for call sites with their own wording; Emissary always gets its own.
 */
export function decisionsOnlyChatMessage(
  provider: string,
  systemOneMessage = `Provider "${provider}" is a System One decisions provider. Use POST /v1/systemone.`
): string {
  if (provider.trim().toLowerCase() !== EMISSARY_PROVIDER_ID) return systemOneMessage;
  return `Provider "${EMISSARY_PROVIDER_ID}" routes requests and does not serve chat. Pick the "${EMISSARY_PROVIDER_ID}" router strategy on an auto combo.`;
}

/**
 * True for models that serve only POST /v1/systemone and must be rejected on
 * text-generation endpoints (`/v1/chat/completions`, `/v1/responses`, `/v1/messages`).
 * Multi-endpoint models such as `openai/gpt-6-luna` remain chat-capable and return false.
 */
export function isDecisionsOnlyModel(modelStr: string | null | undefined): boolean {
  if (typeof modelStr !== "string") return false;
  const trimmed = modelStr.trim().toLowerCase();
  if (!trimmed) return false;
  if (/^jev[-/]/i.test(trimmed)) return true;
  const slash = trimmed.indexOf("/");
  if (slash > 0) {
    const provider = trimmed.slice(0, slash);
    const id = trimmed.slice(slash + 1);
    if (DECISIONS_ONLY_PROVIDER_IDS.has(provider)) return true;
    if (provider === GEMINI_SYSTEMONE_PROVIDER_ID) return GEMINI_DECISION_MODEL_IDS.has(id);
    return false;
  }
  return GEMINI_DECISION_MODEL_IDS.has(trimmed);
}

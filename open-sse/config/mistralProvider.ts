/**
 * Shared provider-ID and reasoning-effort rules for Mistral's direct API
 * providers: Studio (`mistral`) and Vibe CLI (`mistral-vibe`). Zero imports so
 * any layer can depend on this leaf without risking import cycles.
 */
export function isMistralProvider(provider: unknown): provider is "mistral" | "mistral-vibe" {
  return provider === "mistral" || provider === "mistral-vibe";
}

const MISTRAL_DISABLED_EFFORT_MODEL_RE = /^(?:mistral-5-|mistral-large-4)/i;
const MISTRAL_DISABLED_EFFORTS: ReadonlySet<string> = new Set(["none", "off", "minimal"]);

/** True when `model` is a Mistral 5 / Large 4 model and `effort` is a rejected disabled/minimal value. */
function isMistralDisabledEffort(model: string | null | undefined, effort: unknown): boolean {
  if (typeof model !== "string" || !model || typeof effort !== "string") return false;
  const bare = model.slice(model.lastIndexOf("/") + 1);
  return (
    MISTRAL_DISABLED_EFFORT_MODEL_RE.test(bare) &&
    MISTRAL_DISABLED_EFFORTS.has(effort.trim().toLowerCase())
  );
}

/**
 * The effort to send for the one the caller asked for. Mistral 5 and Large 4 always reason and
 * refuse `none`. Leaving the field out runs their default level (`high` on Large 4), so a request
 * for no thinking gets `low`, the least they take
 * (https://docs.mistral.ai/inference/conversations/reasoning). On the other models the API spells
 * `off` as `none`.
 */
export function mistralReasoningEffort<T>(model: string | null | undefined, effort: T): T | string {
  if (isMistralDisabledEffort(model, effort)) return "low";
  return typeof effort === "string" && effort.trim().toLowerCase() === "off" ? "none" : effort;
}

/**
 * Shared provider-ID and disabled-effort predicates for Mistral's direct API
 * providers: Studio (`mistral`) and Vibe CLI (`mistral-vibe`). Zero imports so
 * any layer can depend on this leaf without risking import cycles.
 */
export function isMistralProvider(provider: string | null | undefined): boolean {
  return provider === "mistral" || provider === "mistral-vibe";
}

const MISTRAL_DISABLED_EFFORT_MODEL_RE = /^(?:mistral-5-|mistral-large-4)/i;
const MISTRAL_DISABLED_EFFORTS: ReadonlySet<string> = new Set(["none", "off", "minimal"]);

/** True when `model` is a Mistral 5 / Large 4 model and `effort` is a rejected disabled/minimal value. */
export function isMistralDisabledEffort(
  model: string | null | undefined,
  effort: unknown
): boolean {
  if (typeof model !== "string" || !model || typeof effort !== "string") return false;
  const bare = model.slice(model.lastIndexOf("/") + 1);
  return (
    MISTRAL_DISABLED_EFFORT_MODEL_RE.test(bare) &&
    MISTRAL_DISABLED_EFFORTS.has(effort.trim().toLowerCase())
  );
}

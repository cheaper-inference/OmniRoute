/**
 * Kilo Code key-validation probe model (#16298).
 *
 * Key validation does a tiny chat/completions probe and only cares whether auth passes
 * (401/403 ⇒ bad key; anything else ⇒ key OK). The probe model therefore must be one
 * that answers for EVERY account, including accounts with no credit balance: a paid
 * model answers `402 Payment Required`, which the probe maps to "Validation failed: 402"
 * (directChatProbe.ts), so a valid key would be reported as invalid.
 *
 * The default must be a model that is present in the provider's live catalog AND is
 * priced at zero. `openrouter/free` (the OpenRouter "free models router") answers
 * HTTP 200 anonymously on Kilo's `/api/openrouter/chat/completions`.
 *
 * A connection may still override the probe model via
 * `providerSpecificData.validationModelId`.
 */
export const KILOCODE_DEFAULT_VALIDATION_MODEL = "openrouter/free";

/**
 * Resolve the probe model for Kilo Code.
 */
export function resolveKilocodeValidationModel(providerSpecificData?: {
  validationModelId?: unknown;
}): string {
  const override = providerSpecificData?.validationModelId;
  if (typeof override === "string" && override.trim()) return override.trim();
  return KILOCODE_DEFAULT_VALIDATION_MODEL;
}

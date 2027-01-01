import { resolveProviderId } from "@/shared/constants/providers";

/**
 * Providers whose key validation returns a warning the operator should read:
 * the key itself works, but the plan behind it spends the wrong budget or
 * refuses the surface that was picked, or a pasted cookie is incomplete.
 *
 * The same predicate decides two things, so they cannot disagree: the
 * connection dialogs raise the text for these ids, and the bulk add route keeps
 * it in the response for these ids (everything else stays on the validation
 * result alone). The incoming name is resolved to a provider id first, so this
 * compares the same id space the server used when it returned the warning.
 */
const ACTIONABLE_WARNING_PROVIDERS = new Set(["byteplus", "mistral", "notrack-web"]);

export function surfacesValidationWarning(provider: unknown): boolean {
  if (typeof provider !== "string" || provider.trim() === "") return false;
  return ACTIONABLE_WARNING_PROVIDERS.has(resolveProviderId(provider));
}

/** Mistral providers whose included budget can go on as pay-as-you-go (#24539). */
export const MISTRAL_PROVIDERS: ReadonlySet<string> = new Set(["mistral", "mistral-vibe"]);

/**
 * Explicit billing consent (default off): a used-up included budget does not block the connection,
 * and Mistral decides. Read from the current settings at each request, so turning it off works at
 * once.
 */
export function isMistralPayAsYouGoAllowed(
  provider: string | null | undefined,
  providerSpecificData: unknown
): boolean {
  const data = providerSpecificData as Record<string, unknown> | null | undefined;
  return MISTRAL_PROVIDERS.has(provider ?? "") && data?.allowPaidCredits === true;
}

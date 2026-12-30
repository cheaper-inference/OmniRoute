/**
 * Opt-in gate for the CLI-identity fallback (Stazyu's proposal on #23187): the
 * official Provider API stays the first and default call, and the upstream's
 * refusal for plans without API access is left untouched, unless the operator
 * explicitly accepts presenting the CLI identity for their own account —
 * `providerSpecificData.cliFallback === true`, or `COMMAND_CODE_CLI_FALLBACK=1`
 * in the environment.
 *
 * Disclosure: enabling this sends `User-Agent: cli` so the vendor's gateway treats
 * the request as its own CLI; the vendor states that third-party use of the $1 Go
 * plan outside its harness may put the account at risk, so this is always the
 * operator's choice, never a default.
 *
 * Kept in its own module so handlers (projectRouteFailure) and the executor can
 * both read it without importing the executor itself.
 */
export function isCommandCodeCliFallbackEnabled(providerSpecificData?: unknown): boolean {
  const psd = providerSpecificData as { cliFallback?: unknown } | null | undefined;
  if (typeof psd?.cliFallback === "boolean") return psd.cliFallback;
  return /^(1|true|yes)$/i.test((process.env.COMMAND_CODE_CLI_FALLBACK ?? "").trim());
}

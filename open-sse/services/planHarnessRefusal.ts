// Plan refusals (#22914): the plan, not the calling client or the key, restricts where the
// key may be used. Command Code answers the $1 Go plan with a different text on each
// endpoint: "Your Go plan doesn't include API access" on the provider endpoint and "The $1 Go
// plan can only be used in the Command Code harness" on the CLI one.
//
// Kept free of imports: the dashboard reads it too.

const PLAN_REFUSAL_PATTERNS = [
  /\bcan only be used in the\b[^\n]{0,80}\bharness\b/i,
  /\bgo plan can only be used\b/i,
  // "API access to <model>" is about one model, so the rest of the plan keeps working.
  /\bgo plan (?:doesn['’]t|does not) include api access\b(?! (?:to|for)\b)/i,
];

/** True when the text says that the plan itself is refused. */
export function hasPlanHarnessEvidence(text: string): boolean {
  return PLAN_REFUSAL_PATTERNS.some((pattern) => pattern.test(text));
}

/** Diagnosis of a key test that ended in a plan refusal. */
export const PLAN_NOT_ACCEPTED = "plan_not_accepted";

/** What a key test reports for the Go plan. Matches the patterns above, like the upstream text. */
export const COMMAND_CODE_GO_PLAN_MESSAGE =
  "The Command Code $1 Go plan can only be used in Command Code's own apps. Use a plan with API access, or another connection.";

/** True when the text recorded for a Command Code connection is the Go plan refusal. */
export function isCommandCodePlanRefusal(
  provider: string | null | undefined,
  text: string | null | undefined
): boolean {
  return provider === "command-code" && hasPlanHarnessEvidence(text ?? "");
}

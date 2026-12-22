import { resolveVibePlanType } from "@omniroute/open-sse/executors/mistral-vibe/httpTransport.ts";

/**
 * A Mistral Vibe plan key (`plan_type: "chat"`) is a valid Mistral key, so the
 * ordinary `mistral` (Studio) provider accepts it. The key is not wrong — the
 * provider is: direct API calls from a Studio connection bill the plan's much
 * smaller `api_budget`, and the first visible symptom is Mistral's own 402
 * (code 2303) once that budget runs out. Keep the validation valid and name the
 * provider that spends `vibe_budget` instead (#23769).
 */
export const MISTRAL_VIBE_PLAN_WARNING =
  "This key is a Mistral Vibe plan key. Added as Mistral (Studio), it bills the plan's " +
  "api_budget for direct API calls; add it under the mistral-vibe provider (Mistral Vibe CLI) " +
  'with the Direct HTTP transport, the "Stamp metadata.call_source = vibe_code" connection ' +
  "opt-in, and MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED to spend vibe_budget.";

type MistralValidationResult = {
  valid?: boolean;
  warning?: string | null;
};

/**
 * Attach the Vibe-plan warning to a successful `mistral` validation.
 *
 * The plan lookup is the same cached `whoami` call the Vibe transport uses, so
 * checking a key here does not add a second network path or a second answer.
 * Only a `chat` plan produces the warning; a Studio (`api`) key or an
 * unanswered lookup leaves the result untouched.
 */
export async function attachMistralVibePlanWarning<T extends MistralValidationResult>(
  result: T,
  apiKey: string
): Promise<T> {
  if (!result || result.valid !== true || !apiKey) return result;

  const planType = await resolveVibePlanType(apiKey);
  if (planType !== "chat") return result;

  const existingWarning = typeof result.warning === "string" ? result.warning.trim() : "";
  const warning =
    existingWarning && existingWarning !== MISTRAL_VIBE_PLAN_WARNING
      ? `${MISTRAL_VIBE_PLAN_WARNING} ${existingWarning}`
      : MISTRAL_VIBE_PLAN_WARNING;

  return { ...result, warning };
}

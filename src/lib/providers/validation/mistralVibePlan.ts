// Mistral bills the two budgets of a Vibe plan separately: `vibe_budget` moves
// through Mistral's own harness, `api_budget` pays for plain API calls. A Vibe
// plan key is an ordinary Mistral key on the wire, so the Studio `mistral`
// provider accepts it without a word and every request spends `api_budget`
// until Mistral answers 402 / code 2303. The operator only learns the plan's
// other budget exists at that point, even though `whoami` names it up front.
//
// The Vibe executor already resolves that plan for attribution, so reuse its
// cached lookup and say it once, where the key is validated. This only
// annotates the verdict: the key stays valid and the connection keeps the
// provider the operator chose.
import { MISTRAL_VIBE_CHAT_URL, isUrlUnder } from "@omniroute/open-sse/config/mistralVibe.ts";
import { resolveVibePlanType } from "@omniroute/open-sse/executors/mistral-vibe/httpTransport.ts";

export const MISTRAL_VIBE_PLAN_KEY_WARNING =
  "This key is a Mistral Vibe plan key. Added as Mistral (Studio), it bills the plan's api_budget " +
  "for direct API calls; add it under Mistral Vibe CLI to spend vibe_budget instead " +
  "(ACP, or Direct HTTP with attribution on: the MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED flag " +
  "plus this connection's call_source switch).";

/**
 * Where Mistral hosts the completions a Vibe plan key spends its budget on
 * (`MISTRAL_VIBE_CHAT_URL`). The plan lookup itself lives on console.mistral.ai;
 * this origin only decides whether the connection is talking to Mistral at all.
 */
const MISTRAL_ORIGIN = new URL(MISTRAL_VIBE_CHAT_URL).origin;

function isMistralHostedEndpoint(endpoint: unknown): boolean {
  if (typeof endpoint !== "string" || endpoint.trim() === "") return false;
  return isUrlUnder(endpoint.trim(), MISTRAL_ORIGIN);
}

function usesForeignEndpoint(modelsUrl: unknown): boolean {
  if (typeof modelsUrl !== "string") return false;
  const trimmed = modelsUrl.trim();
  if (trimmed === "") return false;
  // The probe treats anything that begins with "http" as absolute and joins the
  // rest onto the base URL. A scheme written as `https:/host` is absolute there
  // even though it is not spelled the usual way, and `new URL` accepts the
  // scheme in any case, so both have to count as absolute here.
  const looksAbsolute = /^https?:/i.test(trimmed);
  if (!looksAbsolute) return false;
  return !isMistralHostedEndpoint(trimmed);
}

/**
 * Add the Vibe-plan warning to a passed `mistral` validation.
 *
 * Anything that is not a passed validation, or a key `whoami` cannot place,
 * comes back untouched: a broken plan lookup must never turn a working key
 * into a failed one.
 */
export async function withMistralVibePlanWarning<T extends Record<string, unknown>>(
  result: T,
  apiKey: unknown,
  baseUrl?: unknown,
  modelsUrl?: unknown
): Promise<T> {
  if (!result || result.valid === false) return result;
  if (typeof apiKey !== "string" || apiKey.trim() === "") return result;
  // The lookup sends the key to console.mistral.ai. A connection that points at
  // a gateway or aggregator stores a credential that is not Mistral's, so it is
  // never sent there just because someone pressed Check. The probe may read the
  // model list from an override as well, so that endpoint counts too.
  if (!isMistralHostedEndpoint(baseUrl) || usesForeignEndpoint(modelsUrl)) return result;

  const existing = result.warning;
  if (existing !== undefined && existing !== null && typeof existing !== "string") return result;

  let planType: string;
  try {
    planType = await resolveVibePlanType(apiKey);
  } catch {
    return result;
  }
  if (planType !== "chat") return result;

  const prefix = typeof existing === "string" ? existing.trim() : "";
  const separator = prefix === "" ? "" : /[.!?]$/.test(prefix) ? " " : ". ";
  return {
    ...result,
    warning: `${prefix}${separator}${MISTRAL_VIBE_PLAN_KEY_WARNING}`,
  };
}

import { capMaxOutputTokens } from "../../../../src/lib/modelCapabilities.ts";
import { PROVIDER_MAX_TOKENS } from "../../../config/constants.ts";

// Anthropic constraints for the thinking + max_tokens contract:
//   - thinking.budget_tokens must be >= 1024 when thinking is enabled
//   - max_tokens must be > thinking.budget_tokens (covers thinking + response)
//   - max_tokens must be <= model output cap (e.g. 128000 for Opus 4.7)
const MIN_CLAUDE_THINKING_BUDGET = 1024;
const MIN_RESPONSE_ROOM = 1024;
// Response room that stays when a provider cap forces the answer and the thinking budget to share.
const PROVIDER_CAP_RESPONSE_ROOM = 8192;

function safeCapMaxOutputTokens(model: string, provider?: string | null): number | null {
  let cap: number | null = null;
  try {
    const modelCap = capMaxOutputTokens(provider ? { provider, model } : model);
    cap = typeof modelCap === "number" && modelCap > 0 ? modelCap : null;
  } catch {
    cap = null;
  }
  // chatCore clamps max_tokens to the provider's API cap after translation (#711), so the
  // budget has to be sized against that ceiling too, or budget_tokens ends up >= max_tokens.
  const providerCap = provider ? PROVIDER_MAX_TOKENS[provider] : undefined;
  if (providerCap === undefined) return cap;
  return cap === null ? providerCap : Math.min(cap, providerCap);
}

/**
 * Fit Claude thinking budget within the model's max output cap.
 *
 * Replaces the previous unconditional `max_tokens = budget + 8192` inflation,
 * which could exceed the model output cap (e.g. Opus 4.7's 128000 ceiling) and
 * trigger HTTP 400 from Anthropic ("max_tokens > 128000").
 *
 * Strategy (preserves caller intent up to the model cap):
 *   - Preserve caller's max_tokens as response room (floored to MIN_RESPONSE_ROOM)
 *   - Target max_tokens = responseRoom + requestedBudget, capped at modelCap
 *   - fittedBudget = max_tokens - responseRoom (the thinking budget actually used)
 *   - If the cap squeezes fittedBudget below the Anthropic minimum, preserve
 *     the target and fit the requested budget with MIN_RESPONSE_ROOM reserved;
 *     if still below MIN, disable thinking entirely (cap too tight for reasoning).
 *
 * `provider` scopes the cap lookup to a provider-specific override (e.g. a
 * dashboard-set `max_output_tokens` for `opencode-go/qwen3.7-plus`) when the
 * model-only entry has no cap of its own. Without it, a model whose real
 * ceiling is only known per-provider resolves to no cap at all and the
 * synthesized `max_tokens` goes out unbounded (#10139).
 *
 * Worked example (real-world Opus 4.7 case that previously 400'd):
 *   caller max_tokens = 32000, reasoning_effort=high → budget = 131072,
 *   model cap = 128000.
 *   responseRoom = max(32000, 1024) = 32000
 *   target       = min(32000 + 131072, 128000) = 128000
 *   fittedBudget = 128000 - 32000 = 96000  (>= 1024, OK)
 *   → max_tokens=128000, budget_tokens=96000 (vs. the old buggy 139264 / 131072).
 */
export function fitThinkingToMaxTokens(
  model: string,
  callerMaxTokens: number,
  thinking: Record<string, unknown> | undefined,
  provider?: string | null
): { maxTokens: number; thinking: Record<string, unknown> | undefined } {
  const modelCap = safeCapMaxOutputTokens(model, provider);
  const requestedBudget = Number(thinking?.budget_tokens) || 0;

  // No budgeted thinking — just cap max_tokens to the model output ceiling.
  if (!thinking || requestedBudget <= 0) {
    return {
      maxTokens:
        modelCap === null
          ? Math.max(callerMaxTokens, 1)
          : Math.min(Math.max(callerMaxTokens, 1), modelCap),
      thinking,
    };
  }

  // A provider cap (65536 for Anthropic) sits just above the default max_tokens (64000). Reserving
  // all of that for the answer left 1536 thinking tokens for every effort above low. A model whose
  // own cap is lower keeps the fallback below.
  const wantedRoom = Math.max(callerMaxTokens, MIN_RESPONSE_ROOM);
  const providerCap = provider ? PROVIDER_MAX_TOKENS[provider] : undefined;
  const responseRoom =
    modelCap !== null && modelCap === providerCap
      ? Math.min(wantedRoom, Math.max(modelCap - requestedBudget, PROVIDER_CAP_RESPONSE_ROOM))
      : wantedRoom;
  const target =
    modelCap === null
      ? responseRoom + requestedBudget
      : Math.min(responseRoom + requestedBudget, modelCap);
  let fittedBudget = target - responseRoom;

  // If the cap squeezed thinking below Anthropic's floor, preserve the target
  // and recover budget while reserving MIN_RESPONSE_ROOM for the response.
  if (fittedBudget < MIN_CLAUDE_THINKING_BUDGET && responseRoom > MIN_RESPONSE_ROOM) {
    fittedBudget = Math.min(requestedBudget, target - MIN_RESPONSE_ROOM);
  }

  // Cap too tight for any thinking — disable rather than send an invalid request.
  if (fittedBudget < MIN_CLAUDE_THINKING_BUDGET) {
    // Keep the caller's explicit cap (same clamp as the no-thinking branch above); only the model
    // cap may lower it. Returning the bare model cap raised a 256-token request to 64000.
    return {
      maxTokens:
        modelCap === null
          ? Math.max(callerMaxTokens, 1)
          : Math.min(Math.max(callerMaxTokens, 1), modelCap),
      thinking: undefined,
    };
  }

  const adjustedThinking: Record<string, unknown> = { ...thinking };
  if (fittedBudget < requestedBudget) {
    adjustedThinking.budget_tokens = fittedBudget;
  }
  return { maxTokens: target, thinking: adjustedThinking };
}

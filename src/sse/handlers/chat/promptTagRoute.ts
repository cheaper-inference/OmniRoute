/**
 * Prompt-level combo tags (#20706), off by default: applies the `[tag]` a user typed to a request
 * whose combo nobody else chose. See `open-sse/services/promptTagRouting.ts` for how it is read.
 */
import type { ComboLike } from "@omniroute/open-sse/services/combo/types.ts";
import { findTagCombo, routeByPromptTag } from "@omniroute/open-sse/services/promptTagRouting.ts";
import { isReservedComboName } from "@/lib/combos/autoNames";
import { validateApiKeyRoutingTarget, type ApiKeyMetadata } from "@/shared/utils/apiKeyPolicy";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";
import * as log from "../../utils/logger";

type Routing = { body: object; modelStr: string; reasoningDecision: unknown };

type PromptTagContext = {
  request: Request;
  policy: { apiKey?: string | null; apiKeyInfo?: ApiKeyMetadata | null };
  /** The model as the client sent it. Null when the key is pinned or the request is internal. */
  askedModel: string | null;
  loadCombos: () => Promise<ComboLike[]>;
};

/** Combos the chat route can run: an inactive one, or one with no chat model, answers 400. */
function isUsable({ name, isActive, models }: ComboLike): boolean {
  return isActive !== false && models?.length > 0 && !isReservedComboName(name);
}

/** Whether the client left the choice open: a combo or an `auto` route, not a model. */
function namesCombo(model: string, combos: ComboLike[]): boolean {
  const name = model.replace(/^combo\//, "");
  return isReservedComboName(model) || combos.some((combo) => combo.name === name);
}

/**
 * The tag only replaces the combo the client itself asked for. A pinned key, `X-Route-Model`, a
 * guardrail, a hook, task or web-search routing and a reasoning rule all keep their choice.
 */
export async function applyPromptTagRoute<R extends Routing>(
  routing: R,
  { request, policy, askedModel, loadCombos }: PromptTagContext
): Promise<R> {
  if (!isFeatureFlagEnabled("PROMPT_TAG_ROUTING_ENABLED")) return routing;
  if (!askedModel || routing.modelStr !== askedModel || routing.reasoningDecision) return routing;
  if (request.headers.get("x-route-model")?.trim()) return routing;

  const combos = (await loadCombos()).filter(isUsable);
  if (!namesCombo(askedModel, combos)) return routing;

  const { apiKey = null, apiKeyInfo = null } = policy;
  const routed = await routeByPromptTag(routing.body, async (tag) => {
    const name = findTagCombo(tag, combos)?.name;
    if (!name) return null;
    const refused = await validateApiKeyRoutingTarget(request, apiKey, apiKeyInfo, name);
    if (refused) log.warn("PROMPT-TAG", `Tag ignored: this API key may not use combo "${name}"`);
    return refused ? null : name;
  });
  if (!routed) return routing;

  log.info("PROMPT-TAG", `Prompt tag → combo "${routed.combo}"`);
  return { ...routing, body: { ...routed.body, model: routed.combo }, modelStr: routed.combo };
}

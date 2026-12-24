import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import type { AutoVariant } from "@omniroute/open-sse/services/autoCombo/autoPrefix.ts";
import {
  AUTO_TEMPLATE_VARIANTS,
  FLAT_TIER_OVERLAY_IDS,
  VALID_AUTO_VARIANTS,
} from "@omniroute/open-sse/services/autoCombo/builtinCatalog.ts";
import {
  parseAutoSuffix,
  type AutoCategory,
  type AutoTier,
} from "@omniroute/open-sse/services/autoCombo/suffixComposition.ts";
import {
  isValidModelFamily,
  type ModelFamily,
} from "@omniroute/open-sse/services/autoCombo/modelFamily.ts";
import { isEmptyClosedRoute } from "@omniroute/open-sse/services/autoCombo/failClosedPool.ts";
import type { VirtualAutoCombo } from "@omniroute/open-sse/services/autoCombo/virtualFactory.ts";
import { isReservedComboName } from "@/lib/combos/autoNames";
import { getCachedSettings } from "@/lib/db/readCache";
import { isAutoRequestResolvedCapabilitiesEnabled } from "@/shared/utils/featureFlags";
import {
  createInvocationId,
  restartAutoEvaluationTrace,
  startAutoEvaluationTrace,
  startComboTrace,
} from "@omniroute/open-sse/services/combo/decisionTrace.ts";
import * as log from "../utils/logger";

/** How long a request waits for the quota reading that decides whether its route has anyone. */
const QUOTA_READ_WAIT_MS = 2_500;

export type AutoRoutingState = {
  model: string;
  variant?: AutoVariant;
  spec?: { category?: AutoCategory; tier?: AutoTier; family?: ModelFamily };
  /** The request uses the auto namespace, which can include a saved legacy route. */
  isAutoRouting: boolean;
  recognizedBuiltInAuto: boolean;
  response: Response | null;
};

function classifyAutoModel(
  model: string
): Pick<AutoRoutingState, "variant" | "spec" | "recognizedBuiltInAuto"> {
  const recognizedBuiltInAuto =
    model === "auto" || Object.prototype.hasOwnProperty.call(AUTO_TEMPLATE_VARIANTS, model);
  if (Object.prototype.hasOwnProperty.call(AUTO_TEMPLATE_VARIANTS, model)) {
    const tier = FLAT_TIER_OVERLAY_IDS[model];
    const spec = tier ? { tier } : undefined;
    return { variant: AUTO_TEMPLATE_VARIANTS[model], spec, recognizedBuiltInAuto: true };
  }
  if (!model.startsWith("auto/")) return { recognizedBuiltInAuto };

  const suffix = model.slice(5);
  if (VALID_AUTO_VARIANTS.has(suffix as AutoVariant)) {
    return { recognizedBuiltInAuto: true };
  }
  const parsedSuffix = parseAutoSuffix(suffix);
  if (parsedSuffix.valid) {
    return {
      recognizedBuiltInAuto: true,
      spec: { category: parsedSuffix.category, tier: parsedSuffix.tier },
    };
  }
  if (isValidModelFamily(suffix)) {
    return {
      recognizedBuiltInAuto: true,
      spec: { family: suffix as ModelFamily },
    };
  }
  return { recognizedBuiltInAuto };
}

async function applyAutoPrefix(
  model: string,
  state: Pick<AutoRoutingState, "variant" | "spec">,
  settings: Record<string, unknown>
): Promise<Pick<AutoRoutingState, "variant" | "spec">> {
  try {
    const { parseAutoPrefix } =
      await import("@omniroute/open-sse/services/autoCombo/autoPrefix.ts");
    const parsed = parseAutoPrefix(model);
    const recognizedBuiltIn = Object.prototype.hasOwnProperty.call(AUTO_TEMPLATE_VARIANTS, model);
    if (!parsed.valid && !recognizedBuiltIn) {
      if (!state.spec) log.warn("AUTO", `Invalid auto prefix format: ${model}`);
      return state;
    }

    const variant = recognizedBuiltIn ? state.variant : parsed.variant;
    const defaultVariant =
      model === "auto" && variant === undefined
        ? (settings.autoRoutingDefaultVariant as AutoVariant | undefined)
        : undefined;
    const resolvedVariant = variant ?? defaultVariant;
    log.info(
      "AUTO",
      `Zero-config routing variant: ${resolvedVariant || "default"} (model=${model})`
    );
    return { variant: resolvedVariant, spec: state.spec };
  } catch (err) {
    log.error("AUTO", "Failed to load auto-prefix parser", { err });
    return state;
  }
}

export async function resolveAutoRoutingState(model: string): Promise<AutoRoutingState> {
  const isAutoRouting = isReservedComboName(model);
  if (isAutoRouting) model = model.toLowerCase();
  const classified = classifyAutoModel(model);

  if (!isAutoRouting) {
    return { model, ...classified, isAutoRouting, response: null };
  }

  const settings: Record<string, unknown> = classified.recognizedBuiltInAuto
    ? await getCachedSettings().catch(() => ({}))
    : {};
  if (settings?.autoRoutingEnabled === false) {
    return {
      model,
      ...classified,
      isAutoRouting,
      response: errorResponse(
        HTTP_STATUS.BAD_REQUEST,
        "Auto routing is disabled. Enable it in Settings > Routing."
      ),
    };
  }

  const resolved = await applyAutoPrefix(model, classified, settings);
  return { model, ...classified, ...resolved, isAutoRouting, response: null };
}

export function unknownAutoComboResponse(model: string): Response {
  return errorResponse(
    HTTP_STATUS.BAD_REQUEST,
    `Model '${model}' is not a valid combo or provider. Unknown built-in auto combo.`
  );
}

/**
 * Builds the pool of an `auto` route. When only a missing quota reading leaves a closed route
 * empty, the reading is made and the pool is built once more. Throws when it cannot be built.
 */
export async function buildAutoRoute(
  state: AutoRoutingState,
  apiKeyId?: string,
  traceInvocationId?: string
): Promise<VirtualAutoCombo> {
  const { createVirtualAutoCombo: createVirtual } =
    await import("@omniroute/open-sse/services/autoCombo/virtualFactory.ts");
  const build = () =>
    createVirtual(
      state.variant,
      state.spec,
      // #7819 (Level 2): scope candidate exclusions to this API key + the
      // requested auto channel (e.g. "auto/best-coding"). Omitted for any
      // caller that doesn't pass apiKeyId — routing stays unfiltered.
      apiKeyId,
      state.model,
      traceInvocationId,
      // #16419 opt-in: resolved capabilities also feed the snapshot weights.
      isAutoRequestResolvedCapabilitiesEnabled()
    );

  const route = await build();
  const reason = isEmptyClosedRoute(route) ? route.explainEmpty?.() : undefined;
  if (!reason || reason.unreadQuota.length === 0) return route;

  const { readFreeAccessStates } =
    await import("@omniroute/open-sse/services/autoCombo/freeAccessQuota.ts");
  await readFreeAccessStates(reason.unreadQuota, reason.hasQuota, QUOTA_READ_WAIT_MS);
  if (traceInvocationId) restartAutoEvaluationTrace(traceInvocationId);
  return build();
}

/** False only when `model` is a built-in `auto` route that this server would refuse. */
export async function canServeAutoRoute(model: string, apiKeyId?: string): Promise<boolean> {
  const state = await resolveAutoRoutingState(model);
  if (state.response) return false;
  if (!state.isAutoRouting || !state.recognizedBuiltInAuto) return true;
  try {
    return !isEmptyClosedRoute(await buildAutoRoute(state, apiKeyId));
  } catch (err) {
    log.warn("AUTO", `Could not check whether ${model} can be served`, { err });
    return true;
  }
}

export async function createVirtualAutoCombo(
  state: AutoRoutingState,
  combo: any,
  apiKeyId?: string
): Promise<any | Response> {
  if (!state.isAutoRouting) return combo;
  if (!state.recognizedBuiltInAuto) return combo ?? unknownAutoComboResponse(state.model);

  try {
    const invocationId = createInvocationId();
    startComboTrace(invocationId, { strategy: "auto", comboName: state.model });
    startAutoEvaluationTrace(invocationId);
    const virtualCombo = await buildAutoRoute(state, apiKeyId, invocationId);
    virtualCombo.name = state.model;
    virtualCombo.id = state.model;
    virtualCombo.traceInvocationId = invocationId;
    log.info(
      "AUTO",
      `Virtual auto-combo created: ${virtualCombo.name} (${virtualCombo.candidatePool?.length || 0} candidates)`
    );
    return virtualCombo;
  } catch (err) {
    log.error("AUTO", "Failed to create virtual auto-combo", { err });
    return null;
  }
}

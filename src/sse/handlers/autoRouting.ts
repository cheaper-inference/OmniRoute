import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import type { AutoVariant } from "@omniroute/open-sse/services/autoCombo/autoPrefix.ts";
import {
  AUTO_TEMPLATE_VARIANTS,
  FLAT_TIER_OVERLAY_IDS,
  parseFamilySuffix,
  VALID_AUTO_VARIANTS,
} from "@omniroute/open-sse/services/autoCombo/builtinCatalog.ts";
import {
  parseAutoSuffix,
  type AutoCategory,
  type AutoTier,
} from "@omniroute/open-sse/services/autoCombo/suffixComposition.ts";
import type { ModelFamily } from "@omniroute/open-sse/services/autoCombo/modelFamily.ts";
import type {
  EmptyPoolKind,
  EmptyPoolReason,
} from "@omniroute/open-sse/services/autoCombo/emptyPoolReason.ts";
import {
  failClosedAutoConfig,
  isEmptyClosedRoute,
} from "@omniroute/open-sse/services/autoCombo/failClosedPool.ts";
import type {
  PoolModels,
  VirtualAutoCombo,
} from "@omniroute/open-sse/services/autoCombo/virtualFactory.ts";
import { isReservedComboName } from "@/lib/combos/autoNames";
import { getComboOverBuiltInRoute } from "@/lib/combos/storedAutoCombo";
import { getCachedSettings } from "@/lib/db/readCache";
import { resolveResilienceSettings } from "@/lib/resilience/settings";
import { isAutoRequestResolvedCapabilitiesEnabled } from "@/shared/utils/featureFlags";
import {
  COMBO_COOLDOWN_WAIT_MARGIN_MS,
  shouldWaitForComboCooldown,
} from "@omniroute/open-sse/services/combo/comboCooldownRetry.ts";
import {
  isComboCooldownWaitEligible,
  resolveComboConfig,
} from "@omniroute/open-sse/services/comboConfig.ts";
import {
  createInvocationId,
  finishComboTrace,
  restartAutoEvaluationTrace,
  startAutoEvaluationTrace,
  startComboTrace,
} from "@omniroute/open-sse/services/combo/decisionTrace.ts";
import {
  resolveConnectionRestrictions,
  resolveScopedConnectionRestrictions,
} from "../services/connectionRestrictions";
import { waitForCooldownAwareRetry } from "../services/cooldownAwareRetry";
import * as log from "../utils/logger";

/** How long a request waits for the quota reading that decides whether its route has anyone. */
const QUOTA_READ_WAIT_MS = 2_500;

/** Past this wait a client does better to give up than to hold the request and repeat it. */
const MAX_CLIENT_WAIT_MS = 60_000;

const EMPTY_ROUTE_MESSAGES: Record<EmptyPoolKind, (model: string) => string> = {
  quota_unread: (model) =>
    `No account can serve '${model}' yet: the remaining quota is not known. Try again shortly, or use a different auto route.`,
  paused: (model) =>
    `No account can serve '${model}' right now: the matching ones are paused. Try again later, or use a different auto route.`,
  quota_spent: (model) =>
    `No account can serve '${model}' right now: the matching ones have no quota left. Try again after it resets, or use a different auto route.`,
  tos: (model) =>
    `The connected accounts for '${model}' belong to providers that auto routes skip by default. Turn on "Include providers marked ToS: avoid in auto" on the Combos page, or request the model directly.`,
  settings: (model) =>
    `No connected account can serve '${model}' with the current routing settings. Change them, or connect another account.`,
  no_match: (model) =>
    `No connected provider can serve '${model}'. Connect one, or use a different auto route.`,
};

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
  const familySpec = parseFamilySuffix(suffix);
  if (familySpec) return { recognizedBuiltInAuto: true, spec: familySpec };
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

export async function resolveAutoRoutingState(
  model: string,
  { ignoreSwitch = false } = {}
): Promise<AutoRoutingState> {
  const isAutoRouting = isReservedComboName(model);
  if (isAutoRouting) model = model.toLowerCase();
  const classified = (await getComboOverBuiltInRoute(model))
    ? { recognizedBuiltInAuto: false }
    : classifyAutoModel(model);

  if (!isAutoRouting) {
    return { model, ...classified, isAutoRouting, response: null };
  }

  const settings: Record<string, unknown> = classified.recognizedBuiltInAuto
    ? await getCachedSettings().catch(() => ({}))
    : {};
  if (settings?.autoRoutingEnabled === false && !ignoreSwitch) {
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
 * The 503 for an `auto` route nobody can serve. `adviseRetry` tells the client when to come back,
 * or not to. A step of a stored combo leaves it out: the combo reads `Retry-After` from its steps.
 */
export function emptyAutoRouteResponse(
  model: string,
  route: Pick<VirtualAutoCombo, "explainEmpty" | "traceInvocationId">,
  { adviseRetry = false } = {}
): Response {
  const reason = route.explainEmpty?.();
  const kind = reason?.kind ?? "no_match";
  const waitMs = reason?.retryAfterMs ?? null;
  const message = EMPTY_ROUTE_MESSAGES[kind](model);
  log.warn("AUTO", message, { model, reason: kind, retryAfterMs: waitMs });

  const response = errorResponse(HTTP_STATUS.SERVICE_UNAVAILABLE, message, {
    code: "no_eligible_targets",
    ...(adviseRetry && waitMs !== null ? { retryAfter: Math.ceil(waitMs / 1_000) } : {}),
  });
  if (adviseRetry && (waitMs === null || waitMs > MAX_CLIENT_WAIT_MS)) {
    response.headers.set("x-should-retry", "false");
  }
  if (route.traceInvocationId) {
    finishComboTrace(route.traceInvocationId, { status: response.status });
    response.headers.set("X-OmniRoute-Combo-Trace", route.traceInvocationId);
  }
  return response;
}

/** The API key that asks for a route: what it excludes, and the accounts it can use. */
export type RouteKey = {
  id?: string;
  allowedConnections?: string[] | null;
  allowedQuotas?: string[] | null;
};

/** The only accounts the key can use, by the rules of dispatch. Null when it can use any. */
export async function resolveKeyAccounts(key: RouteKey): Promise<string[] | null> {
  const { allowedConnections } = await resolveScopedConnectionRestrictions(
    resolveConnectionRestrictions(key, null, true),
    key.allowedQuotas
  );
  return allowedConnections;
}

/** Leaves the accounts the key cannot use out of the explanation. */
export async function explainForKey(
  route: VirtualAutoCombo,
  key?: RouteKey | null
): Promise<VirtualAutoCombo> {
  const { explainEmpty } = route;
  if (!explainEmpty || !key) return route;
  const accounts = await resolveKeyAccounts(key);
  return { ...route, explainEmpty: () => explainEmpty(accounts) };
}

/** Waits for a locked model as long as a combo would. False when it may not, or was aborted. */
async function waitForModelLock(
  model: string,
  { reason, remainingMs }: EmptyPoolReason["modelLock"],
  signal: AbortSignal
): Promise<boolean> {
  const settings = await getCachedSettings().catch(() => ({}));
  const { comboCooldownWait } = resolveResilienceSettings(settings);
  const config = resolveComboConfig({}, settings);
  if (!isComboCooldownWaitEligible("auto", comboCooldownWait, config)) return false;

  const { wait, waitMs } = shouldWaitForComboCooldown({
    reason,
    waitMs: remainingMs + COMBO_COOLDOWN_WAIT_MARGIN_MS,
    attempt: 0,
    budgetLeftMs: Math.min(comboCooldownWait.budgetMs, config.comboTimeoutMs || Infinity),
    settings: comboCooldownWait,
  });
  if (!wait) return false;
  log.info("AUTO", `Waiting ${Math.ceil(waitMs / 1_000)}s for a locked model of '${model}'`);
  return waitForCooldownAwareRetry(waitMs, signal);
}

/**
 * Builds the pool of an `auto` route. A closed route left empty is built once more after a missing
 * quota is read and, for a caller that gives its `signal`, after a locked model comes back.
 * Throws when it cannot be built. `models` replaces the chat models of the accounts: the rules of
 * the route then pick among them.
 */
export async function buildAutoRoute(
  state: AutoRoutingState,
  key?: RouteKey | null,
  {
    traceInvocationId,
    signal,
    models,
  }: { traceInvocationId?: string; signal?: AbortSignal | null; models?: PoolModels } = {}
): Promise<VirtualAutoCombo> {
  const { createVirtualAutoCombo: createVirtual } =
    await import("@omniroute/open-sse/services/autoCombo/virtualFactory.ts");
  // Loaded first: nothing may run between listing the unread accounts and reading them.
  const { readFreeAccessStates } =
    await import("@omniroute/open-sse/services/autoCombo/freeAccessQuota.ts");
  const build = async () => {
    const route = await createVirtual(
      state.variant,
      state.spec,
      // #7819 (Level 2): scope candidate exclusions to this API key + the
      // requested auto channel (e.g. "auto/best-coding"). Omitted for any
      // caller that doesn't pass a key — routing stays unfiltered.
      key?.id,
      state.model,
      traceInvocationId,
      // #16419 opt-in: resolved capabilities also feed the snapshot weights.
      isAutoRequestResolvedCapabilitiesEnabled(),
      models
    );
    return explainForKey(route, key);
  };
  const rebuild = () => {
    if (traceInvocationId) restartAutoEvaluationTrace(traceInvocationId);
    return build();
  };
  const whyEmpty = (built: VirtualAutoCombo) =>
    isEmptyClosedRoute(built) ? built.explainEmpty?.() : undefined;

  let route = await build();
  let reason = whyEmpty(route);
  if (reason?.unreadQuota.length) {
    await readFreeAccessStates(reason.unreadQuota, reason.hasQuota, QUOTA_READ_WAIT_MS);
    route = await rebuild();
    reason = whyEmpty(route);
  }

  // A route with a filter of its own never waits for a locked model.
  const lock = failClosedAutoConfig(state.spec).failClosedWhenEmpty ? null : reason?.modelLock;
  const isBack = signal && lock ? await waitForModelLock(state.model, lock, signal) : false;
  return isBack ? rebuild() : route;
}

/**
 * False only when `model` is a built-in `auto` route that this server would refuse. An alias of the
 * route is also served while auto routing is switched off: `ignoreSwitch` asks for that case.
 */
export async function canServeAutoRoute(
  model: string,
  key?: RouteKey | null,
  options?: { ignoreSwitch: boolean }
): Promise<boolean> {
  const state = await resolveAutoRoutingState(model, options);
  if (state.response) return false;
  if (!state.isAutoRouting || !state.recognizedBuiltInAuto) return true;
  try {
    return !isEmptyClosedRoute(await buildAutoRoute(state, key));
  } catch (err) {
    log.warn("AUTO", `Could not check whether ${model} can be served`, { err });
    return true;
  }
}

/** `signal` is the client's: a caller that gives it accepts waiting for a locked model. */
export async function createVirtualAutoCombo(
  state: AutoRoutingState,
  combo: any,
  key?: RouteKey | null,
  signal?: AbortSignal | null
): Promise<any | Response> {
  if (!state.isAutoRouting) return combo;
  if (!state.recognizedBuiltInAuto) return combo ?? unknownAutoComboResponse(state.model);

  try {
    const invocationId = createInvocationId();
    startComboTrace(invocationId, { strategy: "auto", comboName: state.model });
    startAutoEvaluationTrace(invocationId);
    const virtualCombo = await buildAutoRoute(state, key, {
      traceInvocationId: invocationId,
      signal,
    });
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

import { COMBO_ENDPOINTS, type ComboEndpoint } from "@omniroute/open-sse/config/comboEndpoints.ts";
import { normalizeComboModels, type ComboStep } from "./steps";
import { stripDeadComboConfigKeys } from "./deadConfigKeys";
import { hasExplicitOrchestration } from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";

export type ComboCapabilityRoute = {
  models: ComboStep[];
  strategy: string;
  config?: Record<string, unknown>;
};

export type ComboCapabilityRoutes = Partial<Record<ComboEndpoint, ComboCapabilityRoute>>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

/** Normalize persisted endpoint plans into the same model-step shape as Chat. */
export function normalizeComboCapabilityRoutes(
  routes: unknown,
  options: {
    comboName: string;
    allCombos: NonNullable<Parameters<typeof normalizeComboModels>[1]>["allCombos"];
  }
): ComboCapabilityRoutes | undefined {
  if (!isRecord(routes)) return undefined;
  const normalized: ComboCapabilityRoutes = {};
  for (const endpoint of COMBO_ENDPOINTS) {
    const route = routes[endpoint];
    if (!isRecord(route) || !Array.isArray(route.models)) continue;
    normalized[endpoint] = {
      models: normalizeComboModels(route.models, {
        comboName: options.comboName,
        allCombos: options.allCombos,
      }),
      strategy: typeof route.strategy === "string" ? route.strategy : "priority",
      ...(isRecord(route.config) ? { config: stripDeadComboConfigKeys(route.config) } : {}),
    };
  }
  return Object.keys(normalized).length > 0 ? normalized : undefined;
}

/** Include route references in the existing DAG validator without changing its contract. */
export function comboWithCapabilityRouteSteps<T extends Record<string, unknown>>(combo: T): T {
  const routes = isRecord(combo.routes) ? combo.routes : {};
  const routeSteps = COMBO_ENDPOINTS.flatMap((endpoint) => {
    const route = routes[endpoint];
    return isRecord(route) && Array.isArray(route.models) ? route.models : [];
  });
  return {
    ...combo,
    models: [...(Array.isArray(combo.models) ? combo.models : []), ...routeSteps],
  };
}

type ChatPlanFields = { models?: unknown; strategy?: unknown; config?: unknown; routes?: unknown };

export function explicitChatRoute(routes: unknown): Record<string, unknown> | undefined {
  return isRecord(routes) && isRecord(routes.chat) ? routes.chat : undefined;
}

/** An explicit incoming Chat route wins; top-level fields remain the persisted plan. */
export function synchronizeComboChatPlan<T extends ChatPlanFields>(
  update: T,
  current?: ChatPlanFields
): T {
  const explicitChat = explicitChatRoute(update.routes);
  if (explicitChat) {
    return {
      ...update,
      models: explicitChat.models,
      strategy: explicitChat.strategy,
      config: explicitChat.config ?? {},
    };
  }
  const storedChat = explicitChatRoute(current?.routes);
  if (
    !storedChat ||
    (update.models === undefined && update.strategy === undefined && update.config === undefined)
  ) {
    return update;
  }
  return {
    ...update,
    routes: {
      ...(isRecord(current?.routes) ? current.routes : {}),
      ...(isRecord(update.routes) ? update.routes : {}),
      chat: {
        ...storedChat,
        ...(update.models !== undefined ? { models: update.models } : {}),
        ...(update.strategy !== undefined ? { strategy: update.strategy } : {}),
        ...(update.config !== undefined ? { config: update.config } : {}),
      },
    },
  };
}

/** Keep legacy non-orchestrator storage behavior on entry points other than PUT. */
export function synchronizeOrchestrationChatPlan<T extends ChatPlanFields>(
  update: T,
  current?: ChatPlanFields
): T {
  const hasExplicitPlan = [update, current].some(
    (record) =>
      hasExplicitOrchestration(record?.config) ||
      hasExplicitOrchestration(explicitChatRoute(record?.routes)?.config)
  );
  return hasExplicitPlan ? synchronizeComboChatPlan(update, current) : update;
}

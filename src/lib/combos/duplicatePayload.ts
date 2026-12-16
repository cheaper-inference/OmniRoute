import { v4 as uuidv4 } from "uuid";
import { explicitChatRoute } from "./capabilityRoutes";
import { hasExplicitOrchestration } from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";
import { remapOrchestrationPlan } from "./orchestrationTransfer";

type DuplicatedCombo = {
  models?: unknown[];
  strategy?: string;
  config?: unknown;
  routes?: Record<string, unknown> | null;
};

/** Build a duplicate payload without dropping endpoint-specific routing plans. */
export function buildDuplicateComboPayload(
  combo: DuplicatedCombo,
  name: string,
  sanitizedConfig: Record<string, unknown>
) {
  const strategy = combo.strategy || "priority";
  if (hasExplicitOrchestration(sanitizedConfig)) {
    const plan = remapOrchestrationPlan(combo.models, sanitizedConfig, () => uuidv4());
    const chat = { ...plan, strategy };
    const routes = explicitChatRoute(combo.routes) ? { ...combo.routes, chat } : combo.routes;
    return { name, ...chat, ...(routes ? { routes } : {}) };
  }
  return {
    name,
    models: combo.models,
    strategy,
    config: sanitizedConfig,
    ...(combo.routes ? { routes: combo.routes } : {}),
  };
}

import { z } from "zod";
import {
  AGY_EFFORTS,
  getAgyEffortInventory,
  isAgyEffortBaseCandidate,
} from "@/lib/db/models/agyEffort";
import { resolveAntigravityModelId } from "@omniroute/open-sse/config/antigravityModelAliases.ts";
import { getRequestedModelEndpointMismatch } from "@/lib/providerModels/modelEndpointGuard";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { resolveModelOrError } from "../chatHelpers";
import { createVisibleResolvedModelGate } from "./resolvedModelPolicy";

const effortSchema = z.enum(AGY_EFFORTS).optional();
const defaultOrder = ["medium", "low", "high", "xhigh"] as const;

type ModelGateOptions = Pick<
  Parameters<typeof createVisibleResolvedModelGate>[0],
  "apiKeyInfo" | "request" | "contextModel" | "comboGrantsTargets"
>;

export async function resolveAgyEffortFamily(
  normal: Awaited<ReturnType<typeof resolveModelOrError>>,
  modelStr: string,
  body: Record<string, unknown>,
  endpoint: string | undefined,
  headers: Record<string, unknown> | undefined,
  options: ModelGateOptions & {
    connectionScope: () => Promise<readonly string[] | null>;
    forcedConnectionId: string;
    providerId?: string | null;
  }
) {
  const unchanged = { resolved: normal, agyConnectionIds: null };
  const family = modelStr.slice("agy/".length);
  if (!isAgyEffortBaseCandidate(family)) return unchanged;
  if (!normal.modelNotFound) {
    const builtInTarget = resolveAntigravityModelId(family);
    if (
      normal.error ||
      (normal.provider !== "agy" && normal.provider !== "antigravity") ||
      (normal.model !== family &&
        !(
          normal.model === builtInTarget &&
          AGY_EFFORTS.some((effort) => builtInTarget === `${family}-${effort}`)
        ))
    )
      return unchanged;
  }
  const tiers = (await getAgyEffortInventory()).get(family);
  if (!tiers) return unchanged;
  const reject = (error: Response) => ({ resolved: { ...normal, error }, agyConnectionIds: null });
  // A stored-combo grant covers the dispatched target, so each tier gets its own gate.
  const gateFor = (model: string) =>
    createVisibleResolvedModelGate({ ...options, provider: "agy", model, modelStr });
  const baseRejection = await gateFor(family)([modelStr]);
  if (baseRejection) return reject(baseRejection);

  const nested = body.reasoning as { effort?: unknown } | undefined;
  const rawEffort = body.reasoning_effort !== undefined ? body.reasoning_effort : nested?.effort;
  const effort = effortSchema.safeParse(rawEffort);
  if (!effort.success) {
    return reject(
      errorResponse(400, "Invalid reasoning effort; expected low, medium, high or xhigh")
    );
  }
  if (options.providerId && options.providerId !== "agy" && options.providerId !== "antigravity") {
    return reject(noEligibleAgyConnection());
  }
  const scope = await options.connectionScope();
  for (const tier of effort.data ? [effort.data] : defaultOrder) {
    const model = `${family}-${tier}`;
    const ids = (tiers.get(tier) ?? []).filter(
      (id) =>
        (!scope || scope.includes(id)) &&
        (!options.forcedConnectionId || id === options.forcedConnectionId)
    );
    if (ids.length === 0) continue;
    const target = `agy/${model}`;
    const denied = await gateFor(model)([target]);
    if (denied) {
      if (effort.data || denied.status >= 500) return reject(denied);
      continue;
    }
    const mismatch = await getRequestedModelEndpointMismatch(target, "chat");
    if (mismatch) {
      if (effort.data) return reject(errorResponse(400, mismatch));
      continue;
    }
    const resolved = await resolveModelOrError(target, body, endpoint, headers);
    if (resolved.error) return reject(resolved.error);
    if (
      (resolved.provider !== "antigravity" && resolved.provider !== "agy") ||
      resolved.model !== model
    ) {
      return reject(noEligibleAgyConnection());
    }
    return { resolved: { ...resolved, provider: "agy" }, agyConnectionIds: ids };
  }

  return reject(
    effort.data
      ? errorResponse(400, `Reasoning effort '${effort.data}' is not available for this AGY model`)
      : noEligibleAgyConnection()
  );
}

export function noEligibleAgyConnection() {
  return errorResponse(503, "No eligible Antigravity CLI connection for the selected model");
}

export function consumeAgyRoutingEffort(body: Record<string, unknown>) {
  const result = { ...body };
  delete result.reasoning_effort;
  delete result.effort;
  delete result._omnirouteReasoningRule;
  if (result.reasoning && typeof result.reasoning === "object") {
    const reasoning = { ...result.reasoning } as Record<string, unknown>;
    delete reasoning.effort;
    result.reasoning = reasoning;
  }
  return result;
}

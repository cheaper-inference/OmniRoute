/**
 * Task-aware routing (T05): sends a request to the model configured for the task it asks for.
 * When that model is an `auto` route with nobody to serve it, the request keeps its own model.
 */
import { resolveBuiltinAutoAlias } from "@omniroute/open-sse/services/autoCombo/builtinCatalog.ts";
import { applyTaskAwareRouting } from "@omniroute/open-sse/services/taskAwareRouter.ts";
import { isReservedComboName } from "@/lib/combos/autoNames";
import { getComboForModel, getModelInfoOrRetirementResponse } from "../../services/model";
import { canServeAutoRoute } from "../autoRouting";
import * as log from "../../utils/logger";

/** The built-in `auto` route behind an alias, or the model as it is. */
async function withoutAlias(model: string): Promise<string> {
  if (isReservedComboName(model) || (await getComboForModel(model))) return model;
  const info = await getModelInfoOrRetirementResponse(model);
  if ("error" in info || info.provider !== "auto") return model;
  return resolveBuiltinAutoAlias(model, info.model || "")?.route ?? model;
}

export async function resolveTaskAwareRoute<B extends object>(
  modelStr: string,
  body: B,
  key?: Parameters<typeof canServeAutoRoute>[1]
): Promise<{ modelStr: string; body: B }> {
  const { model, taskType, wasRouted, escalated, complexityScore } = applyTaskAwareRouting(
    modelStr,
    body
  );
  if (!wasRouted) {
    if (taskType !== "chat") {
      log.debug("T05", `Task-Aware: detected="${taskType}" (no override configured)`);
    }
    return { modelStr, body };
  }
  const route = await withoutAlias(model);
  const canServe =
    model === modelStr || (await canServeAutoRoute(route, key, { ignoreSwitch: route !== model }));
  if (!canServe) {
    log.info(
      "T05",
      `Task-Aware: detected="${taskType}" → nobody serves ${model}, keeping ${modelStr}`
    );
    return { modelStr, body };
  }
  const escalation = escalated ? ` (complexity ${complexityScore} escalated)` : "";
  log.info(
    "T05",
    `Task-Aware: detected="${taskType}"${escalation} → model override: ${modelStr} → ${model}`
  );
  return { modelStr: model, body: { ...body, model } };
}

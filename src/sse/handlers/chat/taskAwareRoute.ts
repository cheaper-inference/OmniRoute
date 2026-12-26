/**
 * Task-aware routing (T05): sends a request to the model configured for the task it asks for.
 * When that model is an `auto` route with nobody to serve it, the request keeps its own model.
 */
import { applyTaskAwareRouting } from "@omniroute/open-sse/services/taskAwareRouter.ts";
import { canServeAutoRoute } from "../autoRouting";
import * as log from "../../utils/logger";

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
  if (model !== modelStr && !(await canServeAutoRoute(model, key))) {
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

import { HTTP_STATUS } from "../../config/constants.ts";
import {
  formatModelLifecycleMessage,
  getModelLifecycleDecision,
} from "../../services/modelLifecycle.ts";
import { resolveModelAlias } from "../../services/modelDeprecation.ts";
import { createErrorResult } from "../../utils/error.ts";

type LifecycleLogger = {
  info?: (tag: string, message: string) => unknown;
  warn?: (tag: string, message: string) => unknown;
} | null;

function getModelLifecycleError({
  provider,
  model,
  log,
  baseUrl,
  warnOnDeprecation = false,
}: {
  provider: string;
  model: string;
  log?: LifecycleLogger;
  baseUrl?: unknown;
  warnOnDeprecation?: boolean;
}): ReturnType<typeof createErrorResult> | null {
  const decision = getModelLifecycleDecision(provider, model, undefined, baseUrl);
  const message = formatModelLifecycleMessage(decision);
  if (message && (decision.action === "reject" || warnOnDeprecation)) {
    log?.warn?.("MODEL_LIFECYCLE", message);
  }
  if (decision.action !== "reject" || !message) return null;
  return createErrorResult(
    HTTP_STATUS.GONE,
    message,
    null,
    "model_shutdown",
    "invalid_request_error"
  );
}

/** `baseUrl` is the connection's own endpoint: the vendor's dates do not bind another server. */
export function checkLifecycle(
  provider: string,
  model: string,
  log?: LifecycleLogger,
  baseUrl?: unknown
) {
  return getModelLifecycleError({
    provider,
    // #11503: pass the provider so a globally deprecated id this provider still serves
    // under its original name is left alone instead of rewritten into a 404.
    model: resolveModelAlias(model, provider),
    log,
    baseUrl,
  });
}

export function resolveLifecycle(
  provider: string,
  model: string,
  log?: LifecycleLogger,
  baseUrl?: unknown
) {
  const resolvedModel = resolveModelAlias(model, provider);
  if (resolvedModel !== model) {
    log?.info?.("ALIAS", `Model alias applied: ${model} → ${resolvedModel}`);
  }
  const lifecycleError = getModelLifecycleError({
    provider,
    model: resolvedModel,
    log,
    baseUrl,
    warnOnDeprecation: true,
  });
  return [resolvedModel, resolvedModel === model ? model : resolvedModel, lifecycleError] as const;
}

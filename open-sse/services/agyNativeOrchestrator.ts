export {
  isUniversalOrchestrationActive,
  withinUniversalOrchestration,
} from "./universalOrchestrationScope.ts";

export const AGY_NATIVE_ORCHESTRATOR_UNAVAILABLE = "agy_native_orchestrator_unavailable";

const nativeFailureResponses = new WeakSet<Response>();

export function markAgyNativeOrchestratorFailure(response: Response): Response {
  nativeFailureResponses.add(response);
  return response;
}

export function isAgyNativeOrchestratorFailure(response: Response): boolean {
  return nativeFailureResponses.has(response);
}

export function isAgyNativeOrchestratorUnavailable(
  provider: string,
  code: unknown
): code is typeof AGY_NATIVE_ORCHESTRATOR_UNAVAILABLE {
  return (
    (provider === "agy-acp" || provider === "agy" || provider === "antigravity") &&
    code === AGY_NATIVE_ORCHESTRATOR_UNAVAILABLE
  );
}

const ENTERPRISE_ORCHESTRATOR = "gemini-pro-orchestrator";
// Keep the selector's wire value exact, including the suffixes found in
// official CLI catalog output. The suffix test classifies a supplied value;
// it never constructs one or makes an unoffered value selectable.
const NATIVE_MODEL_VARIANT = /^gemini-pro-orchestrator-[a-z][a-z0-9-]{0,40}$/;
const ORCHESTRATOR_NAME =
  /^(?:antigravity |gemini pro )?orchestrator(?: \([a-z0-9 -]{1,24}\)){0,2}$/i;

export function agyNativeOrchestrator(
  id: string,
  name?: string
): "enterprise-fixed" | "provider-defaults" | null {
  const model = id.replace(/^(?:agy-acp|antigravity|agy)\//, "");
  if (model === ENTERPRISE_ORCHESTRATOR) return "enterprise-fixed";
  return NATIVE_MODEL_VARIANT.test(model) || (name && ORCHESTRATOR_NAME.test(name.trim()))
    ? "provider-defaults"
    : null;
}

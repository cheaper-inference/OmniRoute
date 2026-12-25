/** Starts the attempt of a target the combo is about to dispatch. */
import type { HandleSingleModel } from "../combo/types.ts";
import { applyEmissaryEffort, needsTargetFormat } from "./effort.ts";
import { currentEmissaryScope, runInEmissaryAttempt, type EmissaryAttempt } from "./scope.ts";
import { stepTargetFormat, type UsageStep } from "./targets.ts";

/** The body is a changed copy when Emissary set an effort for this model, else the same one. */
export async function beginTargetAttempt<T extends Record<string, unknown>>(
  comboName: string,
  step: UsageStep,
  body: T,
  sourceFormat: string | null
): Promise<{ attempt: EmissaryAttempt | null; body: T }> {
  const scope = currentEmissaryScope();
  const attempt = scope?.beginAttempt(comboName, step.modelStr) ?? null;
  if (!scope || !attempt?.effort) return { attempt, body };
  try {
    const targetFormat = needsTargetFormat(body, sourceFormat)
      ? await stepTargetFormat(step, scope.host, sourceFormat)
      : null;
    const changed = applyEmissaryEffort(body, attempt.effort, sourceFormat, targetFormat);
    return { attempt, body: changed as T };
  } catch {
    // The effort is a hint: without the target's format the client's own body is sent.
    return { attempt, body };
  }
}

/**
 * Runs each dispatch of a last-resort target as its own attempt; `accept` takes the latest one.
 * The body stays as it is: Emissary wasn't offered these models, so it set no effort for them.
 */
export function trackLastResort(comboName: string, handleSingleModel: HandleSingleModel) {
  let latest: EmissaryAttempt | null = null;
  const dispatch: HandleSingleModel = (body, modelStr, target) => {
    latest = currentEmissaryScope()?.beginAttempt(comboName, modelStr) ?? null;
    return runInEmissaryAttempt(latest, () => handleSingleModel(body, modelStr, target));
  };
  return { dispatch, accept: () => latest?.accept() };
}

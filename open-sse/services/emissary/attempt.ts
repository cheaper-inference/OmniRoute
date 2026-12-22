/** Starts the attempt of a target the combo is about to dispatch. */
import { applyEmissaryEffort } from "./effort.ts";
import { currentEmissaryScope, type EmissaryAttempt } from "./scope.ts";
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
    const targetFormat = await stepTargetFormat(step, scope.host, sourceFormat);
    const changed = applyEmissaryEffort(body, attempt.effort, sourceFormat, targetFormat);
    return { attempt, body: changed as T };
  } catch {
    // The effort is a hint: without the target's format the client's own body is sent.
    return { attempt, body };
  }
}

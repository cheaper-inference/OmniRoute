/** Where a chat request meets Emissary routing: its scope, and the global fallback's attempt. */
import { runWithTurnExecutionOwnership } from "@omniroute/open-sse/handlers/chatCore/turnExecutionContext.ts";
import {
  currentEmissaryScope,
  runInEmissaryAttempt,
  runWithEmissaryScope,
} from "@omniroute/open-sse/services/emissary/scope.ts";
import { runWithTransientBackendRetry } from "@omniroute/open-sse/services/transientBackendRetry.ts";

import { emissaryHost } from "@/lib/emissary/host";

/** Runs one client request in its own turn, with at most one Emissary decision. */
export function runChatTurn<T>(run: () => Promise<T>): Promise<T> {
  return runWithTurnExecutionOwnership(() => runWithEmissaryScope(emissaryHost, run));
}

/** The global fallback answers for an exhausted combo, so its usage counts for the combo's decision. */
export async function runGlobalFallback(
  run: () => Promise<Response>,
  { comboName, model, signal }: { comboName: string; model: string; signal?: AbortSignal }
): Promise<Response> {
  const attempt = currentEmissaryScope()?.beginAttempt(comboName, model) ?? null;
  const response = await runWithTransientBackendRetry(() => runInEmissaryAttempt(attempt, run), {
    signal,
    source: "global-fallback",
  });
  if (response.ok) attempt?.accept();
  return response;
}

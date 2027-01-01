import type { WebFetchResult } from "../handlers/webFetch.ts";
import { buildErrorBody, sanitizeErrorMessage } from "../utils/error.ts";

function failure(status: number, message: string): WebFetchResult {
  return { success: false, status, error: buildErrorBody(status, message).error.message };
}

export async function webFetchHttpFailure(
  provider: string,
  response: Response
): Promise<WebFetchResult> {
  const raw = await response.text().catch(() => `HTTP ${response.status}`);
  return failure(
    response.status,
    sanitizeErrorMessage(`${provider} error ${response.status}: ${raw}`)
  );
}

export function webFetchException(provider: string, err: unknown): WebFetchResult {
  if (err instanceof Error && err.name === "AbortError") {
    return failure(504, `${provider} request timed out`);
  }
  return failure(502, sanitizeErrorMessage(err instanceof Error ? err.message : String(err)));
}

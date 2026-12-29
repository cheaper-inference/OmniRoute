import {
  buildCodeBuddyApiKeyHeaders,
  CODEBUDDY_GATEWAY_HOSTS,
  type CodeBuddyGateway,
} from "../../executors/codebuddy/credentials.ts";

/** Uses the validation or usage caller's active proxy context. */
export async function probeCodeBuddyApiKey(
  provider: CodeBuddyGateway,
  key: string
): Promise<{ valid: boolean; error: string | null }> {
  const response = await fetch(`https://${CODEBUDDY_GATEWAY_HOSTS[provider]}/v3/config`, {
    method: "GET",
    headers: {
      ...buildCodeBuddyApiKeyHeaders(provider, key),
      Accept: "application/json",
      "X-Requested-With": "XMLHttpRequest",
    },
    redirect: "error",
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    await response.body?.cancel();
    if (response.status === 401 || response.status === 403) {
      return { valid: false, error: "Invalid or expired CodeBuddy API key" };
    }
    return { valid: false, error: `CodeBuddy config API error (${response.status})` };
  }

  const payload: unknown = await response.json().catch(() => null);
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { valid: false, error: "Invalid CodeBuddy config response" };
  }
  if ("code" in payload && payload.code !== 0 && payload.code !== "0") {
    return { valid: false, error: "CodeBuddy config rejected the API key" };
  }
  return { valid: true, error: null };
}

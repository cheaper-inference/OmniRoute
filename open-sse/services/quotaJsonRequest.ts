// The caller binds the provider endpoint and connection proxy.
// Keep HTTP status available for provider-specific fallback decisions.
export async function fetchQuotaJson(
  apiKey: string,
  request: (init: RequestInit) => Promise<Response | null>
): Promise<{ status: number; data: unknown } | null> {
  try {
    const response = await request({
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(8_000),
    });
    if (!response) return null;
    if (!response.ok) return { status: response.status, data: null };
    const data = await response.json();
    return { status: response.status, data };
  } catch {
    return null;
  }
}

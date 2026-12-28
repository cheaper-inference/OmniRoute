import { randomUUID } from "node:crypto";
import { request } from "undici";

const header = "x-omniroute-relay-check";

/**
 * Probe the Worker directly without a target. An upstream response cannot
 * supply evidence for this request. Older Workers simply lack the challenge.
 */
export async function checkCloudflareRelay(relayUrl: string, auth: string, parent?: AbortSignal) {
  const challenge = randomUUID();
  const deadline = AbortSignal.timeout(5_000);
  try {
    const { statusCode, headers, body } = await request(relayUrl, {
      method: "GET",
      headers: { "x-relay-auth": auth, [header]: challenge, "cache-control": "no-store" },
      signal: parent ? AbortSignal.any([parent, deadline]) : deadline,
      headersTimeout: 5_000,
      bodyTimeout: 5_000,
    });
    await body.dump({ limit: 4096 });
    if (headers[header] !== challenge) return;
    if (statusCode === 204) return "accepted" as const;
    if (statusCode === 401) return "rejected" as const;
  } catch {
    // An unavailable endpoint supplies no evidence about its credential.
  }
}

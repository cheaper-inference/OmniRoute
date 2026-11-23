import test from "node:test";
import assert from "node:assert/strict";
import { observeMuseSubscriptionUsage } from "../../open-sse/services/museSubscriptionUsage.ts";
import { getMuseUsage } from "../../open-sse/services/usage/museCode.ts";
import { createProviderConnection, getProviderConnectionById } from "../../src/lib/db/providers.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { museUsageQuotas } from "../../open-sse/services/museSubscriptionUsage.ts";

const observedAt = "2025-01-01T00:00:00.000Z";
const reading = {
  observedAt,
  weekly: { usedPercent: 17, resetAt: "2100-01-01T00:00:00.000Z", windowSeconds: 604800 },
};
test("oversized subscription evidence does not present prior reading as last response", async () => {
  const connection = (await createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "synthetic freshness",
    accessToken: "synthetic",
    providerSpecificData: { subscriptionUsage: reading },
  })) as { id: string };
  const event = {
    type: "response.subscription_usage",
    padding: "x".repeat(9 * 1024 * 1024),
    subscription: { weekly: { used_percent: 99, resets_at: 4102444800 } },
  };
  const text = `event: response.subscription_usage\ndata: ${JSON.stringify(event)}\n\n`;
  const response = await observeMuseSubscriptionUsage({
    provider: "muse-code",
    connectionId: connection.id,
    isProbe: async () => false,
    response: new Response(text, { headers: { "content-type": "text/event-stream" } }),
  });
  assert.equal(await response.text(), text);
  const saved = (await getProviderConnectionById(connection.id)) as {
    providerSpecificData: Record<string, unknown>;
  };
  const current = saved.providerSpecificData.subscriptionUsage as typeof reading;
  assert.equal(current.weekly.usedPercent, 99);
  const usage = await getMuseUsage(undefined, saved.providerSpecificData, connection.id);
  assert.equal(usage.observedAt, current.observedAt);
  assert.deepEqual(usage.quotas, museUsageQuotas(current));
  assert.match(String(usage.message), /Last recorded usage/);
  assert.doesNotMatch(String(usage.message), /last response/);
  resetDbInstance();
});

test("malformed later usage makes prior quota indeterminate", async () => {
  const connection = await createProviderConnection({
    provider: "muse-code",
    authType: "oauth",
    name: "bad synthetic",
    accessToken: "synthetic",
    providerSpecificData: { subscriptionUsage: reading },
  });
  const wire = `event: response.subscription_usage\ndata: {"type":"response.subscription_usage","padding":"${"x".repeat(1100000)}",INVALID}\n\n`;
  const response = await observeMuseSubscriptionUsage({
    provider: "muse-code",
    connectionId: connection.id,
    isProbe: async () => false,
    response: new Response(wire, { headers: { "content-type": "text/event-stream" } }),
  });
  assert.equal(await response.text(), wire);
  await new Promise((r) => setTimeout(r, 50));
  const row = await getProviderConnectionById(connection.id);
  const result = await getMuseUsage(undefined, row?.providerSpecificData, connection.id);
  assert.equal(result.status, "indeterminate");
  assert.equal(result.quotas, undefined);
});

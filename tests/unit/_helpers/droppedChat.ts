import type { TestContext } from "node:test";

import { POST } from "@/app/api/v1/chat/completions/route.ts";
import { createApiKey } from "@/lib/db/apiKeys.ts";
import { createCombo } from "@/lib/db/combos.ts";
import { createProviderConnection, updateProviderConnection } from "@/lib/db/providers.ts";

import { scriptUpstream } from "./scriptedUpstream.ts";

/** A network failure with the code that Node gives it. */
export const networkFailure = (code: string) =>
  new TypeError("fetch failed", { cause: Object.assign(new Error(code), { code }) });

/**
 * Asks the model through the chat route, by its name and as the only target of a combo, whole and
 * streamed, while every connection drops after the request was sent. Returns the status and the
 * number of requests of each case.
 */
export async function chatWhileConnectionsDrop(t: TestContext, provider: string, model: string) {
  const { key } = await createApiKey(provider, "test-machine");
  const { id } = await createProviderConnection({
    provider,
    authType: "apikey",
    name: provider,
    apiKey: "unit-test-key",
    isActive: true,
    testStatus: "active",
  });
  const combo = `only-${provider}`;
  await createCombo({ name: combo, strategy: "priority", models: [{ provider, model }] });

  const outcomes: Record<string, [number, number]> = {};
  for (const name of [combo, `${provider}/${model}`]) {
    for (const stream of [false, true]) {
      await updateProviderConnection(id, { testStatus: "active", rateLimitedUntil: null });
      const calls = scriptUpstream(t, networkFailure("ECONNRESET"));
      const messages = [{ role: "user", content: "Hello" }];
      const response = await POST(
        new Request("http://localhost/v1/chat/completions", {
          method: "POST",
          headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
          body: JSON.stringify({ model: name, messages, stream }),
        })
      );
      await response.text();
      t.mock.restoreAll();
      outcomes[`${name}${stream ? " streamed" : ""}`] = [response.status, calls.length];
    }
  }
  return outcomes;
}

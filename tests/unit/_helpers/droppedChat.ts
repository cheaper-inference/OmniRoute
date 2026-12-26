import type { TestContext } from "node:test";

import { clearAllModelLockouts } from "@omniroute/open-sse/services/accountFallback.ts";
import { POST } from "@/app/api/v1/chat/completions/route.ts";
import { createApiKey } from "@/lib/db/apiKeys.ts";
import { createCombo } from "@/lib/db/combos.ts";
import {
  createProviderConnection,
  deleteProviderConnectionsByProvider,
  getProviderConnectionById,
  updateProviderConnection,
} from "@/lib/db/providers.ts";

import { scriptUpstream, type Reply } from "./scriptedUpstream.ts";

/** A network failure with the code that Node gives it. */
export const networkFailure = (code: string) =>
  new TypeError("fetch failed", { cause: Object.assign(new Error(code), { code }) });

/** The status of a failure. A stream that took over a second answered 200 before it failed. */
function failureStatus({ status }: Response, text: string): number {
  const late = status === 200 && text.match(/^data: (\{"error":.*)$/m);
  return late ? JSON.parse(late[1]).error.status : status;
}

const GREETING: object[] = [{ role: "user", content: "Hello" }];

/** Makes one account of the provider the only one, and returns ways to chat with it. */
export async function connectForChat(provider: string, timeoutMs?: number) {
  await deleteProviderConnectionsByProvider(provider);
  const { id } = await createProviderConnection({
    provider,
    authType: "apikey",
    name: provider,
    apiKey: "unit-test-key",
    isActive: true,
    testStatus: "active",
    ...(timeoutMs ? { providerSpecificData: { timeoutMs } } : {}),
  });
  const { key } = await createApiKey(provider, "test-machine");

  /** Sends the messages through the chat route. */
  const ask = (model: string, stream = false, signal?: AbortSignal, messages = GREETING) =>
    POST(
      new Request("http://localhost/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model, messages, stream }),
        signal,
      })
    );
  /** Whether the account may be used right away. */
  const isReady = async () => {
    const { testStatus, rateLimitedUntil } = await getProviderConnectionById(id);
    return testStatus === "active" && !rateLimitedUntil;
  };
  return { id, ask, isReady };
}

/**
 * Asks the model through the chat route, by its name and as the only target of a combo, whole and
 * streamed, while every request upstream gets `reply`. Yields the outcome of each chat.
 */
export async function* chatWhileUpstreamFails(
  t: TestContext,
  { provider, model, reply, timeoutMs, messages }: FailingUpstream
) {
  const { id, ask, isReady } = await connectForChat(provider, timeoutMs);
  const combo = `only-${id}`;
  await createCombo({ name: combo, strategy: "priority", models: [{ provider, model }] });
  for (const name of [`${provider}/${model}`, combo]) {
    for (const stream of [false, true]) {
      // Neither the account nor the model waits for the failure of the chat before.
      await updateProviderConnection(id, { testStatus: "active", rateLimitedUntil: null });
      clearAllModelLockouts();
      const calls = scriptUpstream(t, reply);
      const response = await ask(name, stream, undefined, messages);
      const text = await response.text();
      t.mock.restoreAll();
      const chat = `${name}${stream ? " streamed" : ""}: ${text}`;
      const status = failureStatus(response, text);
      yield { chat, status, sent: calls.length, ready: await isReady() };
    }
  }
}

interface FailingUpstream {
  provider: string;
  model: string;
  reply: Reply;
  /** The time limit saved in the connection. */
  timeoutMs?: number;
  /** What is asked, a greeting by default. */
  messages?: object[];
}

import assert from "node:assert/strict";
import test from "node:test";

import { PROVIDER_ID_TO_ALIAS } from "../../open-sse/config/providerModels.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(resetDbInstance);

const gateways = [
  { id: "piapi", alias: "pi", chatUrl: "https://api.piapi.ai/v1/chat/completions" },
  { id: "getgoapi", alias: "ggo", chatUrl: "https://getgoapi.com/v1/chat/completions" },
  { id: "laozhang", alias: "lz", chatUrl: "https://api.laozhang.ai/v1/chat/completions" },
];

for (const { id, alias, chatUrl } of gateways) {
  test(`${alias}/x resolves to the ${id} chat provider`, () => {
    assert.equal(parseModel(`${alias}/x`).provider, id);
    assert.equal(PROVIDER_ID_TO_ALIAS[id], alias);
  });

  test(`${alias}/x sends a streaming Chat Completions request to ${id} with Bearer auth`, async (t) => {
    const apiKey = "gateway-test-key";
    const sse = 'data: {"choices":[{"delta":{"content":"Hello"}}]}\n\ndata: [DONE]\n\n';
    const fetchMock = t.mock.method(
      globalThis,
      "fetch",
      async (..._args: Parameters<typeof fetch>) =>
        new Response(sse, { headers: { "content-type": "text/event-stream" } })
    );
    const { provider, model } = parseModel(`${alias}/x`);
    assert.ok(provider);
    assert.equal(model, "x");

    const executor = await getExecutor(provider);
    const body = { model, messages: [{ role: "user", content: "Hello" }], stream: true };
    const { response } = await executor.execute({
      model,
      body,
      stream: true,
      credentials: { apiKey },
    });

    assert.equal(fetchMock.mock.callCount(), 1);
    const [url, init] = fetchMock.mock.calls[0].arguments;
    assert.equal(String(url), chatUrl);
    assert.equal(init?.method, "POST");
    assert.equal(new Headers(init?.headers).get("authorization"), `Bearer ${apiKey}`);
    assert.partialDeepStrictEqual(JSON.parse(String(init?.body)), body);
    assert.equal(response.headers.get("content-type"), "text/event-stream");
    assert.equal(await response.text(), sse);
  });
}

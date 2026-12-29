import assert from "node:assert/strict";
import { after, test } from "node:test";

import {
  OpencodeExecutor,
  resolveOpencodeTargetFormat,
} from "../../open-sse/executors/opencode.ts";
import { prepareUpstreamBody } from "../../open-sse/handlers/chatCore/upstreamBody.ts";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

after(() => resetDbInstance());

const cases = [
  { provider: "opencode-go", model: "gpt-6-luna", endpoint: "responses", stripTemperature: true },
  { provider: "opencode-go", model: "gpt-5.6-luna", endpoint: "responses", stripTemperature: true },
  {
    provider: "opencode-go",
    model: "deepseek-v4-flash",
    endpoint: "responses",
    stripTemperature: false,
  },
  {
    provider: "opencode-go",
    model: "glm-5.3-flash",
    endpoint: "chat/completions",
    stripTemperature: false,
  },
  {
    provider: "opencode-zen",
    model: "gpt-5.6-luna",
    endpoint: "responses",
    stripTemperature: false,
  },
];

for (const { provider, model, endpoint, stripTemperature } of cases) {
  test(`${provider}/${model} sends the supported sampling parameters to /${endpoint}`, async (t) => {
    const requests: Array<{ url: string; body: Record<string, unknown> }> = [];
    t.mock.method(globalThis, "fetch", async (url: URL | string, init: RequestInit) => {
      requests.push({ url: String(url), body: JSON.parse(String(init.body)) });
      return Response.json({});
    });

    const targetFormat = resolveOpencodeTargetFormat(provider, model);
    const credentials = { apiKey: "test-key" };
    const translatedBody = translateRequest(
      FORMATS.OPENAI,
      targetFormat,
      model,
      {
        model,
        messages: [{ role: "user", content: "hello" }],
        temperature: 0.2,
        top_p: 0.9,
      },
      false,
      credentials,
      provider
    );
    const body = await prepareUpstreamBody({
      translatedBody,
      modelToCall: model,
      provider,
      targetFormat,
      credentials,
    });
    const executor = new OpencodeExecutor(provider);
    await executor.execute({ model, body, credentials, stream: false });

    assert.equal(requests.length, 1);
    const [request] = requests;
    assert.ok(request.url.endsWith(`/${endpoint}`), request.url);
    assert.equal(request.body.top_p, 0.9);
    assert.equal(Object.hasOwn(request.body, "temperature"), !stripTemperature);
    if (!stripTemperature) assert.equal(request.body.temperature, 0.2);
  });
}

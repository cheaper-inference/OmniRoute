import assert from "node:assert/strict";
import test from "node:test";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import {
  AI_PROVIDERS,
  isLocalProvider,
  isSelfHostedChatProvider,
  providerAllowsOptionalApiKey,
  resolveProviderId,
} from "../../src/shared/constants/providers.ts";
import { resolveLocalProviderBaseUrl } from "../../src/shared/utils/localProviderBaseUrl.ts";

const provider = "rapid-mlx";
const model = "mlx-community/Qwen3.5-4B-MLX-4bit";

test.after(() => resetDbInstance());

test("Rapid-MLX is a key-optional local provider with model passthrough", () => {
  const entry = AI_PROVIDERS[provider];

  assert.ok(entry);
  assert.equal(entry.name, "Rapid-MLX");
  assert.deepEqual(entry.serviceKinds, ["llm"]);
  assert.equal(entry.localDefault, "http://localhost:8000/v1");
  assert.equal(entry.passthroughModels, true);
  assert.equal(resolveProviderId("rapidmlx"), provider);
  assert.equal(isLocalProvider(provider), true);
  assert.equal(isSelfHostedChatProvider(provider), true);
  assert.equal(providerAllowsOptionalApiKey(provider), true);
  assert.equal(resolveLocalProviderBaseUrl(provider, undefined), entry.localDefault);
});

test("Rapid-MLX builds chat URLs from the local default or a connection override", () => {
  const executor = new DefaultExecutor(provider);

  assert.equal(executor.buildUrl(model, false, 0, {}), "http://localhost:8000/v1/chat/completions");
  assert.equal(
    executor.buildUrl(model, true, 0, {
      providerSpecificData: { baseUrl: "http://127.0.0.1:8100/v1/" },
    }),
    "http://127.0.0.1:8100/v1/chat/completions"
  );
  assert.equal(executor.buildHeaders({}, false).Authorization, undefined);
});

test("Rapid-MLX model prefixes resolve to the local provider and preserve upstream IDs", () => {
  for (const prefix of [provider, "rapidmlx"]) {
    const parsed = parseModel(`${prefix}/${model}`);
    assert.equal(parsed.provider, provider);
    assert.equal(parsed.model, model);
  }
});

test("Rapid-MLX validates a keyless connection at its configured models URL", async (t) => {
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async (_input: URL | RequestInfo, _init?: RequestInit) => Response.json({ data: [] })
  );

  const result = await validateProviderApiKey({
    provider,
    providerSpecificData: { baseUrl: "http://localhost:8000/v1" },
  });

  assert.equal(result.valid, true);
  assert.equal(fetchMock.mock.callCount(), 1);
  const [url, init] = fetchMock.mock.calls[0].arguments;
  assert.equal(String(url), "http://localhost:8000/v1/models");
  assert.equal(new Headers(init?.headers).has("Authorization"), false);
});

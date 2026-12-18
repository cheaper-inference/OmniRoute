import assert from "node:assert/strict";
import test from "node:test";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import {
  createProviderSchema,
  updateProviderConnectionSchema,
  validateProviderApiKeySchema,
} from "../../src/shared/validation/schemas/provider.ts";

const origin = "https://ark.ap-southeast.bytepluses.com";

test("BytePlus routes chat by connection and keeps Standard as the legacy default", () => {
  const executor = new DefaultExecutor("byteplus");
  for (const [mode, path] of [
    [undefined, "/api/v3"],
    ["standard", "/api/v3"],
    ["coding", "/api/coding/v3"],
    ["old-unknown-value", "/api/v3"],
  ] as const) {
    const credentials = { apiKey: "ark-test-key", providerSpecificData: { endpointMode: mode } };
    for (const stream of [true, false]) {
      assert.equal(
        executor.buildUrl("seed-2.0", stream, 0, credentials),
        `${origin}${path}/chat/completions`
      );
    }
  }
});

test("BytePlus validates Standard and Coding keys on their selected chat surface", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", async () => Response.json({ choices: [] }));

  for (const [endpointMode, path, validationModelId, model] of [
    ["standard", "/api/v3", undefined, "seed-2.0"],
    ["coding", "/api/coding/v3", "  my-ark-endpoint  ", "my-ark-endpoint"],
  ] as const) {
    const result = await validateProviderApiKey({
      provider: "byteplus",
      apiKey: "ark-test-key",
      providerSpecificData: { endpointMode, validationModelId },
    });
    assert.equal(result.valid, true);
    const [url, init] = fetch.mock.calls.at(-1)?.arguments as [RequestInfo, RequestInit];
    assert.equal(String(url), `${origin}${path}/chat/completions`);
    assert.equal(init.method, "POST");
    assert.equal(new Headers(init.headers).get("Authorization"), "Bearer ark-test-key");
    assert.equal(JSON.parse(String(init.body)).model, model);
  }
});

test("BytePlus surfaces plan and model errors as valid-key warnings", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch");
  for (const [status, code, message] of [
    [403, "AccessDenied", "This key cannot use the Coding Plan surface"],
    [400, "InvalidSubscription", "The selected plan is inactive"],
    [404, "ModelNotOpen", "The selected model is not enabled"],
  ] as const) {
    fetch.mock.mockImplementation(async () =>
      Response.json({ error: { code, message } }, { status })
    );
    const result = await validateProviderApiKey({
      provider: "byteplus",
      apiKey: "ark-test-key",
      providerSpecificData: { endpointMode: "coding" },
    });
    assert.equal(result.valid, true, code);
    assert.equal(result.error, null);
    assert.match(result.warning ?? "", new RegExp(message));
  }
});

test("BytePlus still identifies invalid keys by HTTP status or upstream auth error", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch");
  for (const [status, code] of [
    [401, "AccessDenied"],
    [403, "AuthenticationError"],
    [400, "InvalidApiKey"],
  ] as const) {
    fetch.mock.mockImplementation(async () => Response.json({ error: { code } }, { status }));
    const result = await validateProviderApiKey({ provider: "byteplus", apiKey: "ark-bad-key" });
    assert.equal(result.valid, false, code);
    assert.equal(result.error, "Invalid API key");
  }
});

test("the validation request accepts the two known ModelArk modes only", () => {
  for (const endpointMode of ["standard", "coding"]) {
    const result = validateProviderApiKeySchema.parse({ provider: "byteplus", endpointMode });
    assert.equal(result.endpointMode, endpointMode);
  }
  assert.equal(
    validateProviderApiKeySchema.safeParse({ provider: "byteplus", endpointMode: "other" }).success,
    false
  );
});

test("connection creation and updates validate the stored ModelArk mode", () => {
  for (const [endpointMode, expected] of [
    ["standard", true],
    ["coding", true],
    ["unknown", false],
  ] as const) {
    const providerSpecificData = { endpointMode };
    assert.equal(
      createProviderSchema.safeParse({
        provider: "byteplus",
        name: "Ark",
        apiKey: "ark-test-key",
        providerSpecificData,
      }).success,
      expected
    );
    assert.equal(
      updateProviderConnectionSchema.safeParse({ providerSpecificData }).success,
      expected
    );
  }
});

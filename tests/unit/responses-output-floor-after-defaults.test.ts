import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import { createTempDataDir } from "../_setup/tempDataDir.ts";

const { dir, cleanup } = createTempDataDir("omniroute-responses-floor-defaults-");
process.env.APP_LOG_TO_FILE = "false";
process.env.OMNIROUTE_PLUGINS_DIR = path.join(dir, "plugins");

const { getModelCompatOverrides } = await import("../../src/lib/db/models.ts");
const { indexModelRequestDefaults } = await import("../../open-sse/config/modelRequestDefaults.ts");
const { PUT } = await import("../../src/app/api/provider-models/route.ts");
const { prepareUpstreamBody } = await import("../../open-sse/handlers/chatCore/upstreamBody.ts");

// OpenAI Responses answers 400 to max_output_tokens below 16. The floor is applied when the
// request is translated, before a model's saved defaults are written to the wire. A saved
// default of 5 therefore went out as 5, and the floor never saw it.

test.after(cleanup);

function save(provider: string, modelId: string, requestDefaults: unknown) {
  return PUT(
    new Request("http://localhost/api/provider-models", {
      method: "PUT",
      body: JSON.stringify({ provider, modelId, requestDefaults }),
    })
  );
}

async function upstream(provider: string, model: string, rawBody: Record<string, unknown> = {}) {
  return prepareUpstreamBody({
    provider,
    modelToCall: model,
    targetFormat: "openai-responses",
    credentials: null,
    rawBody,
    translatedBody: { model, input: "hi", ...rawBody },
    modelRequestDefaultsById: indexModelRequestDefaults(getModelCompatOverrides(provider)),
  });
}

for (const provider of ["openai", "azure-openai"]) {
  test(`${provider}: a saved maxTokens default below 16 is raised to 16 on a Responses target`, async () => {
    assert.equal((await save(provider, "gpt-5.5-pro", { maxTokens: 5 })).status, 200);
    const body = await upstream(provider, "gpt-5.5-pro");
    assert.equal(body.max_output_tokens, 16);
  });

  test(`${provider}: a saved maxTokens default of 16 or more is kept`, async () => {
    assert.equal((await save(provider, "gpt-5.5-pro", { maxTokens: 200 })).status, 200);
    const body = await upstream(provider, "gpt-5.5-pro");
    assert.equal(body.max_output_tokens, 200);
  });
}

test("a client max_output_tokens still wins over a saved default, and the floor still applies to it", async () => {
  assert.equal((await save("openai", "gpt-5.5-pro", { maxTokens: 200 })).status, 200);
  const body = await upstream("openai", "gpt-5.5-pro", { max_output_tokens: 7 });
  assert.equal(body.max_output_tokens, 16);
});

test("another provider's Responses target is left alone", async () => {
  assert.equal((await save("xai", "grok-4.6", { maxTokens: 5 })).status, 200);
  const body = await upstream("xai", "grok-4.6");
  assert.equal(body.max_output_tokens, 5);
});

test("a Chat target is left alone", async () => {
  assert.equal((await save("openai", "gpt-4o", { maxTokens: 5 })).status, 200);
  const body = await prepareUpstreamBody({
    provider: "openai",
    modelToCall: "gpt-4o",
    targetFormat: "openai",
    credentials: null,
    rawBody: {},
    translatedBody: { model: "gpt-4o", messages: [{ role: "user", content: "hi" }] },
    modelRequestDefaultsById: indexModelRequestDefaults(getModelCompatOverrides("openai")),
  });
  assert.equal(body.max_tokens, 5);
  assert.equal(body.max_output_tokens, undefined);
});

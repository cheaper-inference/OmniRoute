import test from "node:test";
import assert from "node:assert/strict";

import { fluenceProvider } from "../../open-sse/config/providers/registry/fluence/index.ts";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";
import { NAMED_OPENAI_STYLE_PROVIDERS } from "../../src/app/api/providers/[id]/models/discovery/providerSets.ts";

// Source: GET https://api.fluence.cloud/v1/models (checked 2026-12-21).

test("fluence registry entry points at the OpenAI-compatible endpoint with bearer auth", () => {
  assert.equal(fluenceProvider.id, "fluence");
  assert.equal(fluenceProvider.baseUrl, "https://api.fluence.cloud/v1/chat/completions");
  assert.equal(fluenceProvider.format, "openai");
  assert.equal(fluenceProvider.authType, "apikey");
  assert.equal(fluenceProvider.authHeader, "bearer");
  assert.equal(fluenceProvider.passthroughModels, true);
});

test("fluence seed catalog lists models under their upstream ids", () => {
  const flash = fluenceProvider.models.find((m) => m.id === "deepseek/deepseek-v4.1-flash");
  assert.ok(flash, "deepseek/deepseek-v4.1-flash missing from the registry seed");
  assert.equal(flash.contextLength, 1048576);
  assert.equal(flash.maxOutputTokens, 384000);
  assert.equal(flash.toolCalling, true);
  const glm = fluenceProvider.models.find((m) => m.id === "z-ai/glm-5.3-flash");
  assert.ok(glm, "z-ai/glm-5.3-flash missing from the registry seed");
  assert.equal(glm.maxOutputTokens, 131072);
});

test("fluence is registered, shown as an API-key gateway and served from its live catalog", () => {
  assert.equal(REGISTRY.fluence, fluenceProvider);
  const gateway = APIKEY_PROVIDERS.fluence;
  assert.equal(gateway.name, "Fluence");
  assert.equal(gateway.website, "https://inference.fluence.cloud");
  assert.ok(NAMED_OPENAI_STYLE_PROVIDERS.has("fluence"));
});

test("fluence checks a key on its authenticated route, not on the public model list", async (t) => {
  const keyRoute = "https://api.fluence.cloud/v1/key";
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    calls.push(String(url));
    // The public list answers any key, so a check that reads it accepts a wrong one.
    if (String(url) !== keyRoute) return Response.json({ data: [{ id: "public-model" }] });
    const key = new Headers(init?.headers).get("authorization");
    if (key === "Bearer good-key") return Response.json({ data: { plan: null } });
    return Response.json({}, { status: key === "Bearer restricted-key" ? 403 : 401 });
  });

  const check = (apiKey: string) => validateProviderApiKey({ provider: "fluence", apiKey });
  for (const apiKey of ["wrong-key", "restricted-key"]) {
    const refused = await check(apiKey);
    assert.equal(refused.valid, false);
    // A 401 reads "Invalid API key"; a bare 403 adds the status and likely causes.
    assert.match(refused.error, /^Invalid API key/);
  }
  assert.equal((await check("good-key")).valid, true);
  assert.deepEqual(calls, [keyRoute, keyRoute, keyRoute]);
});

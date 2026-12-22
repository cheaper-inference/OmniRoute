import test from "node:test";
import assert from "node:assert/strict";

import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import {
  attachMistralVibePlanWarning,
  MISTRAL_VIBE_PLAN_WARNING,
} from "../../src/lib/providers/validation/mistral.ts";
import { clearVibeWhoamiCache } from "../../open-sse/executors/mistral-vibe/httpTransport.ts";
import { MISTRAL_VIBE_WHOAMI_URL } from "../../open-sse/config/mistralVibe.ts";
import { surfacesValidationWarning } from "../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/providerValidateRequestBody.ts";

const originalFetch = globalThis.fetch;

type WhoamiAnswer = "chat" | "api" | "broken";

/**
 * Stub the two endpoints a `mistral` validation can reach: the registry's
 * `/v1/models` probe and the Vibe plan lookup. Every other request fails loudly
 * so a new network path cannot slip in unnoticed.
 */
function stubMistralFetch(options: { whoami: WhoamiAnswer; modelsStatus?: number }) {
  const calls: string[] = [];
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    calls.push(url);

    if (url.startsWith(MISTRAL_VIBE_WHOAMI_URL)) {
      if (options.whoami === "broken") {
        return new Response(JSON.stringify({ error: "unavailable" }), { status: 503 });
      }
      return new Response(JSON.stringify({ plan_type: options.whoami }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (url.endsWith("/models")) {
      const status = options.modelsStatus ?? 200;
      return new Response(
        JSON.stringify(
          status === 200 ? { data: [{ id: "mistral-small-latest" }] } : { error: "nope" }
        ),
        { status, headers: { "Content-Type": "application/json" } }
      );
    }

    throw new Error(`Unexpected validation request: ${url} (${init?.method || "GET"})`);
  }) as typeof fetch;
  return calls;
}

test.afterEach(() => {
  clearVibeWhoamiCache();
  globalThis.fetch = originalFetch;
});

test("mistral validation keeps a Vibe plan key valid and warns that it belongs to mistral-vibe (#23769)", async () => {
  const calls = stubMistralFetch({ whoami: "chat" });

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "vibe-plan-key-23769",
  });

  assert.equal(result.valid, true);
  assert.equal(result.error, null);
  assert.equal(typeof result.warning, "string");
  assert.match(result.warning, /Mistral Vibe plan key/);
  assert.match(result.warning, /mistral-vibe/);
  assert.match(result.warning, /api_budget/);
  assert.match(result.warning, /vibe_budget/);
  assert.match(result.warning, /metadata\.call_source/);
  assert.match(result.warning, /MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED/);
  assert.deepEqual(calls.filter((url) => url.startsWith(MISTRAL_VIBE_WHOAMI_URL)).length, 1);
});

test("mistral validation with a custom base URL does not forward the key to the Vibe console (#23769)", async () => {
  const calls = stubMistralFetch({ whoami: "chat" });

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "gateway-key-23769",
    providerSpecificData: { baseUrl: "https://gateway.example/v1" },
  });

  assert.equal(result.valid, true);
  assert.equal(result.warning ?? null, null);
  assert.equal(
    calls.filter((url) => url.startsWith(MISTRAL_VIBE_WHOAMI_URL)).length,
    0,
    "a key scoped to a custom endpoint must not be sent to Mistral Console"
  );
});

test("mistral validation leaves a Studio plan key valid without the Vibe warning (#23769)", async () => {
  stubMistralFetch({ whoami: "api" });

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "studio-plan-key-23769",
  });

  assert.equal(result.valid, true);
  assert.equal(result.error, null);
  assert.equal(result.warning ?? null, null);
});

test("mistral validation stays valid without a warning when the plan lookup fails (#23769)", async () => {
  stubMistralFetch({ whoami: "broken" });

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "unknown-plan-key-23769",
  });

  assert.equal(result.valid, true);
  assert.equal(result.error, null);
  assert.equal(result.warning ?? null, null);
});

test("a failed mistral validation never asks for the plan and keeps its error (#23769)", async () => {
  const calls = stubMistralFetch({ whoami: "chat", modelsStatus: 401 });

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "invalid-key-23769",
  });

  assert.equal(result.valid, false);
  assert.equal(result.error, "Invalid API key");
  assert.equal(
    calls.filter((url) => url.startsWith(MISTRAL_VIBE_WHOAMI_URL)).length,
    0,
    "an invalid key must not trigger a plan lookup"
  );
});

test("attachMistralVibePlanWarning keeps an existing warning and leaves invalid results alone (#23769)", async () => {
  const untouched = { valid: false, error: "Invalid API key", warning: null };
  assert.equal(await attachMistralVibePlanWarning(untouched, "key"), untouched);

  stubMistralFetch({ whoami: "chat" });
  const withExisting = await attachMistralVibePlanWarning(
    { valid: true, error: null, warning: "Provider accepted the key but is rate limited (429)" },
    "vibe-plan-key-with-warning"
  );
  assert.match(withExisting.warning || "", /^This key is a Mistral Vibe plan key\./);
  assert.match(withExisting.warning || "", /rate limited \(429\)$/);
  assert.equal(withExisting.valid, true);
});

test("surfacesValidationWarning admits the providers whose add/edit dialogs show a validation warning (#23769)", () => {
  assert.equal(surfacesValidationWarning("mistral"), true);
  assert.equal(surfacesValidationWarning("byteplus"), true);
  assert.equal(surfacesValidationWarning("openai"), false);
  assert.equal(surfacesValidationWarning("mistral-vibe"), false);
  assert.equal(surfacesValidationWarning(null), false);
  assert.equal(surfacesValidationWarning(undefined), false);
  assert.equal(MISTRAL_VIBE_PLAN_WARNING.includes("mistral-vibe"), true);
});

// The `emissary` catalog entry holds the key of the Emissary router: it is validated against
// the router-model list and never serves chat.
import assert from "node:assert/strict";
import test from "node:test";

import { getExecutor } from "../../open-sse/executors/index.ts";
import {
  decisionsOnlyChatMessage,
  isDecisionsOnlyModel,
  isDecisionsOnlyProvider,
} from "../../open-sse/config/decisionsProviders.ts";
import {
  resolveEmissaryEndpoint,
  type EmissaryTransport,
  type EmissaryTransportInit,
} from "../../open-sse/services/emissary/client.ts";
import { getModelEndpointDecision } from "../../open-sse/services/modelEndpointPolicy.ts";
import { APIKEY_PROVIDERS } from "../../src/shared/constants/providers.ts";

const core = await import("../../src/lib/db/core.ts");
const { createProviderNode, createProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { isReservedProviderPrefix } =
  await import("../../src/shared/constants/reservedProviderPrefixes.ts");
const { validateEmissaryProvider } = await import("../../src/lib/providers/validation/emissary.ts");
const { validateProviderApiKey } = await import("../../src/lib/providers/validation.ts");
const { resolveModelOrError } = await import("../../src/sse/handlers/chatHelpers.ts");
const { getSpecialtyOnlyChatRejection } =
  await import("../../src/sse/handlers/chat/reservedAutoComboRouting.ts");
const { isBaseUrlOverrideEligibleProvider } =
  await import("../../src/app/(dashboard)/dashboard/providers/[id]/providerPageHelpers.ts");

delete process.env.OMNIROUTE_EMISSARY_BASE_URL;
delete process.env.OMNIROUTE_EMISSARY_API_KEY;

test.after(() => core.resetDbInstance());

const EMISSARY_REFUSAL =
  'Provider "emissary" routes requests and does not serve chat. Pick the "emissary" router strategy on an auto combo.';

function fakeTransport(respond: () => Response | Promise<Response>) {
  const calls: { url: string; init: EmissaryTransportInit }[] = [];
  const transport: EmissaryTransport = async (url, init) => {
    calls.push({ url, init });
    return respond();
  };
  return { calls, transport };
}

const routerModels = () => Response.json({ default: null, router_models: [] });

test("catalog entry", () => {
  const entry = APIKEY_PROVIDERS.emissary;
  assert.deepEqual(entry.serviceKinds, []);
  assert.equal(entry.website, "https://withemissary.com");
  assert.match(entry.authHint, /Settings → Credentials/);
  assert.match(entry.authHint, /router strategy/);
  assert.match(entry.apiHint, /token usage/);
  assert.match(entry.apiHint, /fee/);
});

test("chat is refused with its own message", async () => {
  assert.equal(isDecisionsOnlyProvider("emissary"), true);
  assert.equal(decisionsOnlyChatMessage("emissary"), EMISSARY_REFUSAL);
  assert.equal(
    decisionsOnlyChatMessage("typesafe"),
    'Provider "typesafe" is a System One decisions provider. Use POST /v1/systemone.'
  );
  await assert.rejects(getExecutor("emissary"), (error: Error & { status?: number }) => {
    assert.equal(error.status, 400);
    assert.equal(error.message, EMISSARY_REFUSAL);
    return true;
  });
  for (const provider of ["typesafe", "subq", "nace"]) {
    await assert.rejects(getExecutor(provider), {
      message: `Provider "${provider}" is a System One decisions provider and does not support chat completions; use the /v1/systemone endpoint instead.`,
    });
  }
});

test("chat handlers refuse emissary without pointing at System One", async () => {
  const resolved = (await resolveModelOrError("emissary/x", { messages: [] })) as {
    error: Response;
  };
  assert.equal(resolved.error.status, 400);
  assert.equal((await resolved.error.json()).error.message, EMISSARY_REFUSAL);

  const rejection = await getSpecialtyOnlyChatRejection("emissary/x", "/v1/chat/completions");
  assert.equal(rejection?.errorMessage, EMISSARY_REFUSAL);
  const systemOne = await getSpecialtyOnlyChatRejection("typesafe/jev-latest", "/v1/responses");
  assert.equal(
    systemOne?.errorMessage,
    "Model 'typesafe/jev-latest' is a decision-only model and cannot be used on POST /v1/responses. Use POST /v1/systemone instead."
  );
});

test("emissary models are never chat models", () => {
  assert.equal(isDecisionsOnlyModel("emissary/x"), true);
  assert.equal(getModelEndpointDecision("emissary", "x").chatSelectable, false);
});

test("key validation: 200 is valid and only reads the router models", async () => {
  const { calls, transport } = fakeTransport(routerModels);
  assert.deepEqual(await validateEmissaryProvider({ apiKey: " em-key ", transport }), {
    valid: true,
    error: null,
    method: "emissary_router_models",
  });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.withemissary.com/v1/router-models");
  assert.equal(calls[0].init.method, "GET");
  assert.equal(calls[0].init.headers.Authorization, "Bearer em-key");
});

test("key validation: the operator's base URL is used", async () => {
  process.env.OMNIROUTE_EMISSARY_BASE_URL = "https://emissary.example.test/";
  try {
    const { calls, transport } = fakeTransport(routerModels);
    await validateEmissaryProvider({ apiKey: "em-key", transport });
    assert.equal(calls[0].url, "https://emissary.example.test/v1/router-models");
  } finally {
    delete process.env.OMNIROUTE_EMISSARY_BASE_URL;
  }
});

test("key validation: 401 and 403 are an invalid key", async () => {
  for (const status of [401, 403]) {
    const { transport } = fakeTransport(() => new Response("upstream says no", { status }));
    assert.deepEqual(await validateEmissaryProvider({ apiKey: "em-key", transport }), {
      valid: false,
      error: "Invalid API key",
    });
  }
});

test("key validation: 429 doesn't fail a good key", async () => {
  const { transport } = fakeTransport(() => new Response("upstream says wait", { status: 429 }));
  assert.deepEqual(await validateEmissaryProvider({ apiKey: "em-key", transport }), {
    valid: true,
    error: null,
    method: "emissary_router_models",
    warning: "Rate limited, but credentials appear valid",
  });
});

test("key validation: an empty key makes no call", async () => {
  const { calls, transport } = fakeTransport(routerModels);
  for (const apiKey of ["", "  ", null, undefined]) {
    assert.deepEqual(await validateEmissaryProvider({ apiKey, transport }), {
      valid: false,
      error: "API key is required",
    });
  }
  assert.equal(calls.length, 0);
});

test("key validation: 5xx and timeout report a reason code only", async () => {
  const failing = fakeTransport(() => new Response("secret upstream text", { status: 503 }));
  assert.deepEqual(
    await validateEmissaryProvider({ apiKey: "em-key", transport: failing.transport }),
    { valid: false, error: "Emissary unreachable (http_5xx)" }
  );
  const timingOut = fakeTransport(() => {
    throw Object.assign(new Error("https://api.withemissary.com em-key"), { code: "TIMEOUT" });
  });
  assert.deepEqual(
    await validateEmissaryProvider({ apiKey: "em-key", transport: timingOut.transport }),
    { valid: false, error: "Emissary unreachable (timeout)" }
  );
});

test("the provider validation route reaches the validator, ignoring connection URLs", async () => {
  const originalFetch = globalThis.fetch;
  const urls: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    urls.push(String(input));
    return routerModels();
  }) as typeof fetch;
  try {
    const result = await validateProviderApiKey({
      provider: "emissary",
      apiKey: "em-key",
      providerSpecificData: { baseUrl: "https://elsewhere.example.test" },
    });
    assert.equal(result.method, "emissary_router_models");
    assert.deepEqual(urls, ["https://api.withemissary.com/v1/router-models"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("a custom node with the prefix emissary is not the Emissary connection", async () => {
  // New nodes are rejected on the prefix; this one stands for a node saved before that.
  assert.equal(isReservedProviderPrefix("emissary"), true);
  const node = await createProviderNode({
    id: "openai-compatible-chat-11111111-1111-4111-8111-111111111111",
    type: "openai-compatible",
    name: "Look-alike",
    prefix: "emissary",
    apiType: "chat",
    baseUrl: "https://lookalike.example.test/v1",
  });
  const nodeConnection = await createProviderConnection({
    provider: node.id,
    authType: "apikey",
    name: "look-alike",
    apiKey: "node-key",
  });
  assert.equal(await resolveEmissaryEndpoint({ connectionId: nodeConnection.id }), null);

  const own = await createProviderConnection({
    provider: "emissary",
    authType: "apikey",
    name: "emissary",
    apiKey: "em-key",
  });
  assert.deepEqual(await resolveEmissaryEndpoint({ connectionId: own.id }), {
    baseUrl: "https://api.withemissary.com",
    apiKey: "em-key",
  });
});

test("no base URL override in the edit dialog", () => {
  assert.equal(isBaseUrlOverrideEligibleProvider("emissary"), false);
});

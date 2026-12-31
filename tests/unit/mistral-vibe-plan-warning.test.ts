// A Vibe plan key passes the Studio `mistral` probe and then bills the plan's
// small api_budget, so the key must say so while the operator still looks at
// it. These cases pin the warning to the plan lookup and nothing else: a
// missing plan answer, or a failed key, must leave the verdict alone.
import assert from "node:assert/strict";
import test from "node:test";
import type { TestContext } from "node:test";

import { validateProviderApiKey } from "../../src/lib/providers/validation.ts";
import {
  MISTRAL_VIBE_PLAN_KEY_WARNING,
  withMistralVibePlanWarning,
} from "../../src/lib/providers/validation/mistralVibePlan.ts";
import { clearVibeWhoamiCache } from "../../open-sse/executors/mistral-vibe/httpTransport.ts";
import { getRegistryEntry } from "../../open-sse/config/providerRegistry.ts";
import { surfacesValidationWarning } from "../../src/shared/providers/validationWarnings.ts";

const WHOAMI = "/api/vibe/whoami";

type FetchCalls = { mock: { calls: Array<{ arguments: unknown[] }> } };

function fetchStub(t: TestContext, whoami: () => Response): FetchCalls {
  return t.mock.method(globalThis, "fetch", async (input: unknown) => {
    const url = String(input);
    if (url.includes(WHOAMI)) return whoami();
    return Response.json({ object: "list", data: [{ id: "mistral-large-latest" }] });
  });
}

function whoamiCalls(fetchMock: FetchCalls): number {
  return fetchMock.mock.calls.filter((call) => String(call.arguments[0]).includes(WHOAMI)).length;
}

function warningText(result: { warning?: unknown }): string {
  return typeof result.warning === "string" ? result.warning : "";
}

test.afterEach(() => {
  clearVibeWhoamiCache();
});

test("a chat-plan key under the Studio provider warns and stays valid", async (t) => {
  clearVibeWhoamiCache();
  const fetchMock = fetchStub(t, () => Response.json({ plan_type: "chat" }));

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "mstrl-chat-plan-key",
  });

  assert.equal(result.valid, true);
  assert.equal(result.error, null);
  assert.equal(result.warning, MISTRAL_VIBE_PLAN_KEY_WARNING);
  assert.equal(whoamiCalls(fetchMock), 1);
});

test("a Studio api-plan key is reported unchanged and still answers whoami", async (t) => {
  clearVibeWhoamiCache();
  const fetchMock = fetchStub(t, () => Response.json({ plan_type: "api" }));

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "mstrl-studio-plan-key",
  });

  assert.equal(result.valid, true);
  assert.equal(result.warning ?? null, null);
  assert.equal(whoamiCalls(fetchMock), 1);
});

test("a failed plan lookup leaves the passing verdict alone", async (t) => {
  clearVibeWhoamiCache();
  fetchStub(t, () => Response.json({ error: "down" }, { status: 500 }));

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "mstrl-unanswered-plan-key",
  });

  assert.equal(result.valid, true);
  assert.equal(warningText(result), "");
});

test("a plan lookup that never answers does not stall or fail the key", async (t) => {
  clearVibeWhoamiCache();
  t.mock.method(globalThis, "fetch", (input: unknown, init?: RequestInit) => {
    const url = String(input);
    if (!url.includes(WHOAMI)) {
      return Promise.resolve(Response.json({ object: "list", data: [{ id: "mistral-large" }] }));
    }
    return new Promise<Response>((_resolve, reject) => {
      init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
    });
  });

  const startedAt = Date.now();
  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "mstrl-hanging-plan-key",
  });

  assert.equal(result.valid, true);
  assert.equal(warningText(result), "");
  // The lookup is bounded by whoami's own 5 s deadline, not by the request.
  assert.ok(Date.now() - startedAt < 15_000);
});

test("another OpenAI-like provider never asks Mistral about its key", async (t) => {
  clearVibeWhoamiCache();
  const fetchMock = fetchStub(t, () => Response.json({ plan_type: "chat" }));

  const result = await validateProviderApiKey({ provider: "openai", apiKey: "sk-openai-key" });

  assert.equal(result.valid, true);
  assert.equal(warningText(result), "");
  assert.equal(whoamiCalls(fetchMock), 0);
});

test("a Vibe CLI connection is not told to move to Vibe CLI", async (t) => {
  clearVibeWhoamiCache();
  const fetchMock = fetchStub(t, () => Response.json({ plan_type: "chat" }));

  const result = await validateProviderApiKey({
    provider: "mistral-vibe",
    apiKey: "mvibe-chat-plan-key",
  });

  assert.equal(result.valid, true);
  assert.equal(warningText(result), "");
  assert.equal(whoamiCalls(fetchMock), 0);
});

test("a rejected key never reaches the plan lookup", async (t) => {
  clearVibeWhoamiCache();
  const fetchMock = t.mock.method(globalThis, "fetch", async (input: unknown) => {
    const url = String(input);
    if (url.includes(WHOAMI)) return Response.json({ plan_type: "chat" });
    return Response.json({ error: { message: "Unauthorized" } }, { status: 401 });
  });

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "mstrl-rejected-key",
  });

  assert.equal(result.valid, false);
  assert.equal(warningText(result), "");
  assert.equal(whoamiCalls(fetchMock), 0);
});

test("a base-URL override keeps the key away from Mistral's plan lookup", async (t) => {
  clearVibeWhoamiCache();
  const fetchMock = fetchStub(t, () => Response.json({ plan_type: "chat" }));

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "gw-key-not-a-mistral-key",
    providerSpecificData: { baseUrl: "https://gateway.example.com/v1" },
  });

  assert.equal(result.valid, true);
  assert.equal(warningText(result), "");
  assert.equal(whoamiCalls(fetchMock), 0);
});

test("a model-list override on another host also keeps the key away", async (t) => {
  clearVibeWhoamiCache();
  const fetchMock = t.mock.method(globalThis, "fetch", async (input: unknown) => {
    const url = String(input);
    if (url.includes(WHOAMI)) return Response.json({ plan_type: "chat" });
    if (url.includes("gw.example.com")) {
      return Response.json({ object: "list", data: [{ id: "mistral-large" }] });
    }
    return Response.json({ object: "list", data: [{ id: "mistral-large" }] });
  });

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "mstrl-models-url-key",
    providerSpecificData: { modelsUrl: "https://gw.example.com/v1/models" },
  });

  assert.equal(result.valid, true);
  assert.equal(warningText(result), "");
  assert.equal(whoamiCalls(fetchMock), 0);
});

test("a model-list override written with one slash is still foreign", async (t) => {
  clearVibeWhoamiCache();
  const fetchMock = t.mock.method(globalThis, "fetch", async (input: unknown) => {
    const url = String(input);
    if (url.includes(WHOAMI)) return Response.json({ plan_type: "chat" });
    return Response.json({ object: "list", data: [{ id: "mistral-large" }] });
  });

  // The explicit override goes to the URL parser even with just one slash.
  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "mstrl-single-slash-key",
    providerSpecificData: { modelsUrl: "https:/gw.example/v1/models" },
  });

  assert.equal(result.valid, true);
  assert.deepEqual(
    fetchMock.mock.calls.map(({ arguments: [url] }) => new URL(String(url)).href),
    ["https://gw.example/v1/models"]
  );
  assert.equal(warningText(result), "");
  assert.equal(whoamiCalls(fetchMock), 0);
});

test("an uppercase scheme on a gateway override is still foreign", async (t) => {
  clearVibeWhoamiCache();
  const fetchMock = t.mock.method(globalThis, "fetch", async (input: unknown) => {
    const url = String(input);
    if (url.includes(WHOAMI)) return Response.json({ plan_type: "chat" });
    return Response.json({ object: "list", data: [{ id: "mistral-large" }] });
  });

  // `new URL` folds the scheme's case, so this resolves to https://gw.example
  // and the key must not reach Mistral's console.
  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "mstrl-uppercase-scheme-key",
    providerSpecificData: { modelsUrl: "HTTPS://gw.example/v1/models" },
  });

  assert.equal(result.valid, true);
  assert.deepEqual(
    fetchMock.mock.calls.map(({ arguments: [url] }) => new URL(String(url)).href),
    ["https://gw.example/v1/models"]
  );
  assert.equal(warningText(result), "");
  assert.equal(whoamiCalls(fetchMock), 0);
});

test("the plan lookup follows the parsed origin of an explicit model list", async (t) => {
  const calls = fetchStub(t, () => Response.json({ plan_type: "chat" }));
  const base = "https://api.mistral.ai/v1";
  const passed = { valid: true, warning: "" };
  for (const override of ["htt\tps://gw.example/models", "//gw.example/models"]) {
    const result = await withMistralVibePlanWarning(passed, "fixture-gateway", base, override);
    assert.equal(result.warning, "");
    assert.equal(whoamiCalls(calls), 0);
  }
  const local = await withMistralVibePlanWarning(passed, "fixture-local", base, "/v1/models");
  assert.equal(local.warning, MISTRAL_VIBE_PLAN_KEY_WARNING);
  assert.equal(whoamiCalls(calls), 1);
});

test("the guard accepts the endpoint the Mistral provider actually uses", async (t) => {
  clearVibeWhoamiCache();
  fetchStub(t, () => Response.json({ plan_type: "chat" }));
  // The guard derives its origin from one constant while the probe reads the
  // registry entry; this fails if those two drift apart.
  const mistralBaseUrl = getRegistryEntry("mistral")?.baseUrl;
  assert.equal(typeof mistralBaseUrl, "string");

  const result = await validateProviderApiKey({
    provider: "mistral",
    apiKey: "mstrl-registry-endpoint-key",
    providerSpecificData: { baseUrl: mistralBaseUrl },
  });

  assert.equal(result.warning, MISTRAL_VIBE_PLAN_KEY_WARNING);
});

test("a non-string warning is left as the upstream wrote it", async () => {
  clearVibeWhoamiCache();
  const result = await withMistralVibePlanWarning(
    { valid: true, error: null, warning: { code: "plan" } },
    "mstrl-object-warning-key",
    "https://api.mistral.ai/v1"
  );

  assert.deepEqual(result.warning, { code: "plan" });
});

test("an existing warning keeps its place ahead of the Vibe hint", async (t) => {
  clearVibeWhoamiCache();
  t.mock.method(globalThis, "fetch", async () => Response.json({ plan_type: "chat" }));

  const result = await withMistralVibePlanWarning(
    { valid: true, error: null, warning: "Rate limited, but credentials are valid" },
    "mstrl-appended-warning-key",
    "https://api.mistral.ai/v1"
  );

  assert.equal(
    result.warning,
    `Rate limited, but credentials are valid. ${MISTRAL_VIBE_PLAN_KEY_WARNING}`
  );
});

test("a warning that already ends a sentence keeps its own stop", async (t) => {
  clearVibeWhoamiCache();
  t.mock.method(globalThis, "fetch", async () => Response.json({ plan_type: "chat" }));

  const result = await withMistralVibePlanWarning(
    { valid: true, error: null, warning: "The key works." },
    "mstrl-ended-warning-key",
    "https://api.mistral.ai/v1"
  );

  assert.equal(result.warning, `The key works. ${MISTRAL_VIBE_PLAN_KEY_WARNING}`);
});

test("the warning is offered for the providers that act on it", () => {
  assert.equal(surfacesValidationWarning("mistral"), true);
  assert.equal(surfacesValidationWarning("byteplus"), true);
  // Aliases travel through the same gate: the dialogs can be handed either name.
  assert.equal(surfacesValidationWarning("bpm"), true);
  assert.equal(surfacesValidationWarning("openai"), false);
  assert.equal(surfacesValidationWarning(undefined), false);
});

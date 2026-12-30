// `omniroute setup` offered "Google AI" with the provider id `google`. The server has no such
// provider, and setup writes the connection straight to the database, so nothing reported it.
// Every choice of the setup list must be an id that the server accepts for a connection, and the
// `--test-provider` probe must know that same id.
import { afterEach, test } from "node:test";
import assert from "node:assert/strict";

const { COMMON_PROVIDERS, resolveProviderChoice } =
  await import("../../bin/cli/provider-catalog.mjs");
const { testProviderApiKey } = await import("../../bin/cli/provider-test.mjs");
const { isManagedProviderConnectionId } = await import("../../src/lib/providers/catalog.ts");

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

/** Provider id that setup saves for each number of the printed list. */
function setupChoices(): string[] {
  return COMMON_PROVIDERS.map((_: unknown, index: number) =>
    resolveProviderChoice(String(index + 1))
  );
}

test("every provider of the setup list is one the server accepts", () => {
  const choices = setupChoices();
  assert.ok(choices.length > 0);
  assert.deepEqual(
    choices.filter((id) => !isManagedProviderConnectionId(id)),
    []
  );
});

test("--test-provider has a probe for every provider of the setup list", async () => {
  globalThis.fetch = (async () => new Response("{}", { status: 200 })) as typeof fetch;

  const unsupported: string[] = [];
  for (const provider of setupChoices()) {
    const result = await testProviderApiKey({ provider, apiKey: "test-key" });
    if (result.unsupported || !result.valid) unsupported.push(provider);
  }
  assert.deepEqual(unsupported, []);
});

test("the Google AI choice is probed at the Gemini API", async () => {
  const hosts: string[] = [];
  globalThis.fetch = (async (input: string | URL | Request) => {
    hosts.push(new URL(input instanceof Request ? input.url : String(input)).host);
    return new Response("{}", { status: 200 });
  }) as typeof fetch;

  const google = COMMON_PROVIDERS.find((entry: { name: string }) => entry.name === "Google AI");
  assert.equal(google?.id, "gemini");
  const result = await testProviderApiKey({ provider: "gemini", apiKey: "test-key" });
  assert.equal(result.valid, true);
  assert.deepEqual(hosts, ["generativelanguage.googleapis.com"]);
});

/** Runs the Google AI probe against one stubbed upstream answer. */
async function probeGemini(status: number, body: unknown) {
  globalThis.fetch = (async () => new Response(JSON.stringify(body), { status })) as typeof fetch;
  return testProviderApiKey({ provider: "gemini", apiKey: "test-key" });
}

function googleError(code: number, status: string, message: string, reason?: string) {
  const details = reason
    ? [{ "@type": "type.googleapis.com/google.rpc.ErrorInfo", reason, domain: "googleapis.com" }]
    : [];
  return { error: { code, status, message, details } };
}

// Google answers a bad key with 400, not 401. The server test refuses those answers
// (validateGeminiLikeProvider), and the CLI probe saves its result on the connection, so it
// must not report them as a working key.
for (const [reason, message] of [
  ["API_KEY_INVALID", "API key not valid. Please pass a valid API key."],
  ["API_KEY_EXPIRED", "API key expired. Please renew the API key."],
]) {
  test(`the Google AI probe refuses a 400 with ${reason}`, async () => {
    const result = await probeGemini(400, googleError(400, "INVALID_ARGUMENT", message, reason));
    assert.deepEqual(result, { valid: false, error: "Invalid API key", statusCode: 400 });

    // The reason alone is enough: the wording of the message is not a contract.
    const reworded = await probeGemini(400, googleError(400, "INVALID_ARGUMENT", "", reason));
    assert.deepEqual(reworded, { valid: false, error: "Invalid API key", statusCode: 400 });
  });
}

test("the Google AI probe fails on any other refusal without blaming the key", async () => {
  const location = "User location is not supported for the API use.";
  assert.deepEqual(await probeGemini(400, googleError(400, "FAILED_PRECONDITION", location)), {
    valid: false,
    error: "Validation failed: 400",
    statusCode: 400,
  });
  assert.deepEqual(await probeGemini(404, {}), {
    valid: false,
    error: "Validation failed: 404",
    statusCode: 404,
  });
});

test("the Google AI probe accepts a key that is only out of quota", async () => {
  const result = await probeGemini(429, googleError(429, "RESOURCE_EXHAUSTED", "Quota exceeded."));
  assert.deepEqual(result, { valid: true, error: null, statusCode: 429 });
});

test("the Google AI probe accepts a saved base URL that already ends in /models", async () => {
  const paths: string[] = [];
  globalThis.fetch = (async (input: string | URL | Request) => {
    paths.push(new URL(input instanceof Request ? input.url : String(input)).pathname);
    return new Response("{}", { status: 200 });
  }) as typeof fetch;

  for (const suffix of ["", "/", "/models", "/models/"]) {
    const baseUrl = `https://generativelanguage.googleapis.com/v1beta${suffix}`;
    await testProviderApiKey({ provider: "gemini", apiKey: "test-key", baseUrl });
  }
  assert.deepEqual(paths, Array(4).fill("/v1beta/models"));
});

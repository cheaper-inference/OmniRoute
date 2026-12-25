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

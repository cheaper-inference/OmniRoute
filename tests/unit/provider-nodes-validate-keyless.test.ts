import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-validate-keyless-"));
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { setSafeOutboundPinnedFetchTestOverride } =
  await import("../../src/shared/network/safeOutboundFetch.ts");
const { POST } = await import("../../src/app/api/provider-nodes/validate/route.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

function validate(body: Record<string, unknown>) {
  return POST(
    new Request("http://localhost/api/provider-nodes/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

function mockProbes(t: TestContext) {
  const calls: { url: string; headers: Headers }[] = [];
  t.mock.method(dns.promises, "lookup", async () => [{ address: "203.0.113.10", family: 4 }]);
  setSafeOutboundPinnedFetchTestOverride(() => (input, init) => globalThis.fetch(input, init));
  t.after(() => setSafeOutboundPinnedFetchTestOverride(undefined));
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, headers: new Headers(init?.headers) });
    return url.endsWith("/models") ? new Response(null, { status: 404 }) : Response.json({});
  });
  return calls;
}

const baseUrl = "https://proxy.example.com/v1";
const credentialCases = [
  { name: "empty key", apiKey: "" },
  { name: "omitted key", apiKey: undefined },
  { name: "supplied key", apiKey: "test-key" },
];

for (const type of ["openai-compatible", "anthropic-compatible"]) {
  for (const { name, apiKey } of credentialCases) {
    test(`${type}: sends the expected credentials for ${name} on models and chat probes`, async (t) => {
      const calls = mockProbes(t);
      const response = await validate({ baseUrl, type, apiKey, modelId: "my-model" });

      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), { valid: true, error: null, method: "chat" });
      assert.deepEqual(
        calls.map(({ url }) => url),
        [`${baseUrl}/models`, `${baseUrl}/chat/completions`]
      );
      const isAnthropic = type === "anthropic-compatible";
      const expectedHeaders = {
        authorization: apiKey ? `Bearer ${apiKey}` : null,
        apiKey: isAnthropic && apiKey ? apiKey : null,
        version: isAnthropic ? "2023-06-01" : null,
      };
      assert.deepEqual(
        calls.map(({ headers }) => ({
          authorization: headers.get("authorization"),
          apiKey: headers.get("x-api-key"),
          version: headers.get("anthropic-version"),
        })),
        [expectedHeaders, expectedHeaders]
      );
    });
  }
}

for (const { name, apiKey } of credentialCases) {
  test(`audio-transcriptions: sends the expected credentials for ${name}`, async (t) => {
    const calls = mockProbes(t);
    const response = await validate({
      baseUrl,
      type: "openai-compatible",
      apiType: "audio-transcriptions",
      apiKey,
      modelId: "whisper-1",
    });

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), {
      valid: true,
      error: null,
      method: "audio-transcriptions",
    });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, `${baseUrl}/audio/transcriptions`);
    assert.equal(calls[0].headers.get("authorization"), apiKey ? `Bearer ${apiKey}` : null);
    assert.equal(calls[0].headers.get("x-api-key"), null);
  });
}

test("a keyless validation still applies the outbound URL guard", async (t) => {
  const calls = mockProbes(t);
  const response = await validate({
    baseUrl: "http://169.254.169.254/latest/meta-data",
    type: "openai-compatible",
  });

  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "Blocked cloud-metadata endpoint" });
  assert.equal(calls.length, 0);
});

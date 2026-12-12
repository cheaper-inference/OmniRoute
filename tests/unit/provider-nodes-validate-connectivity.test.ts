import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-validate-connectivity-"));
process.env.DATA_DIR = dataDir;
process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS = "false";
process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS = "true";
process.env.OUTBOUND_SSRF_GUARD_ENABLED = "true";
delete process.env.INITIAL_PASSWORD;

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { POST } = await import("../../src/app/api/provider-nodes/validate/route.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

function validate(baseUrl = "http://192.0.2.10/v1") {
  return POST(
    new Request("http://localhost/api/provider-nodes/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ baseUrl, apiKey: "sk-test" }),
    })
  );
}

function fetchFailure(code: string) {
  const cause = Object.assign(new Error("transport detail"), { code });
  return new TypeError("fetch failed", { cause });
}

for (const [name, failure, expected] of [
  ["DNS failure", fetchFailure("ENOTFOUND"), /^DNS lookup failed/],
  ["refused connection", fetchFailure("ECONNREFUSED"), /^Connection refused/],
  ["probe timeout", new DOMException("Operation aborted", "AbortError"), /^Connection timed out/],
  ["connect timeout", fetchFailure("UND_ERR_CONNECT_TIMEOUT"), /^Connection timed out/],
] as const) {
  test(`${name} returns a negative validation result`, async (t) => {
    t.mock.method(globalThis, "fetch", async () => {
      throw failure;
    });

    const response = await validate();
    assert.equal(response.status, 200);
    const result = await response.json();
    assert.equal(result.valid, false);
    assert.match(result.error, expected);
    assert.doesNotMatch(result.error, /transport detail|192\.0\.2\.10/);
  });
}

test("refused loopback connection retains the Docker hint", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw fetchFailure("ECONNREFUSED");
  });

  const response = await validate("http://127.0.0.1:11434/v1");
  assert.equal(response.status, 200);
  const result = await response.json();
  assert.equal(result.valid, false);
  assert.match(result.error, /Connection refused.*Docker.*host\.docker\.internal/);
});

test("a blocked redirect remains a service error", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.redirect("https://example.com"));

  const response = await validate();
  assert.equal(response.status, 503);
  const result = await response.json();
  assert.match(result.error, /^Redirect blocked/);
  assert.equal("valid" in result, false);
});

test("an unexpected fetch exception remains an internal error", async (t) => {
  t.mock.method(globalThis, "fetch", async () => {
    throw new TypeError("Unexpected internal failure");
  });

  const response = await validate();
  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), { error: "Validation failed" });
});

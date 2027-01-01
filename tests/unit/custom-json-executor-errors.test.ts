import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const previous = process.env.DATA_DIR;
const dir = mkdtempSync(join(tmpdir(), "custom-json-errors-"));
process.env.DATA_DIR = dir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { executeCustomJson } = await import("../../open-sse/executors/customJson.ts");

test.after(() => {
  resetDbInstance();
  if (previous === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previous;
  rmSync(dir, { recursive: true, force: true });
});

async function run() {
  const result = await executeCustomJson({
    model: "example",
    stream: false,
    body: { messages: [{ role: "user", content: "hello" }] },
    credentials: {
      providerSpecificData: {
        baseUrl: "https://api.example.com/run",
        customJson: {
          method: "POST",
          authType: "none",
          requestTemplate: { input: "{{prompt}}" },
          responsePath: "answer",
        },
      },
    },
  });
  assert.ok(!(result instanceof Response));
  return result.response;
}

test("a non-Error fetch rejection produces a generic endpoint failure", async (t) => {
  const request = t.mock.method(globalThis, "fetch", () =>
    Promise.reject({ detail: "private detail" })
  );
  const response = await run();
  assert.equal(request.mock.callCount(), 1);
  assert.equal(response.status, 502);
  const text = await response.text();
  assert.match(text, /Custom JSON endpoint request failed/);
  assert.doesNotMatch(text, /private detail/);
});

test("a response read failure uses the invalid JSON fallback", async (t) => {
  const reply = new Response();
  t.mock.method(reply, "text", () => Promise.reject("private detail"));
  t.mock.method(globalThis, "fetch", async () => reply);
  const response = await run();
  assert.equal(response.status, 502);
  const text = await response.text();
  assert.match(text, /Custom JSON response: invalid JSON/);
  assert.doesNotMatch(text, /private detail/);
});

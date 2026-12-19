import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "omniroute-image-background-"));
process.env.DATA_DIR = dataDir;
process.env.HOME = dataDir;
process.env.OMNIROUTE_PLUGINS_DIR = join(dataDir, "plugins");

const { POST } = await import("@/app/api/v1/images/generations/route");
const { createProviderConnection, createProviderNode } = await import("@/lib/db/providers");
const { addCustomModel } = await import("@/lib/db/models");
const { shutdownDbInstance } = await import("@/lib/db/core");
const { closeCallLogSaves } = await import("@/lib/usage/callLogs");

const prefix = "background-fixture";
const provider = "openai-compatible-chat-background-fixture";
const model = "fixture-image-model";
const baseUrl = "https://image-background.example.test/v1";
const png =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aGQAAAABJRU5ErkJggg==";

test.before(async () => {
  await createProviderNode({
    id: provider,
    type: "openai-compatible",
    prefix,
    name: "Image background fixture",
    apiType: "chat",
    baseUrl,
  });
  await createProviderConnection({
    provider,
    authType: "apikey",
    name: "Fixture connection",
    apiKey: "fixture-only",
    isActive: true,
    testStatus: "active",
    providerSpecificData: { baseUrl },
  });
  await addCustomModel(provider, model, model, "manual", "images-generations", ["images"]);
});

test.after(async () => {
  await closeCallLogSaves();
  await shutdownDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

async function generate(t: TestContext, fields: Record<string, unknown>, upstreamStatus = 200) {
  const attempts: Array<Record<string, unknown>> = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
    assert.equal(String(input), `${baseUrl}/images/generations`);
    attempts.push(JSON.parse(String(init?.body)));
    return upstreamStatus === 200
      ? Response.json({ created: 1, data: [{ b64_json: png }] })
      : Response.json(
          { error: { message: "This image model does not support that background." } },
          { status: upstreamStatus }
        );
  });
  const response = await POST(
    new Request("http://localhost/v1/images/generations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        model: `${prefix}/${model}`,
        prompt: "A blue circle",
        quality: "low",
        response_format: "b64_json",
        ...fields,
      }),
    })
  );
  return { status: response.status, result: await response.json(), attempts };
}

for (const background of ["transparent", "opaque", "auto"]) {
  test(`forwards background=${background} without activating container or animation handling`, async (t) => {
    const { status, result, attempts } = await generate(t, { background, frame_count: 4 });
    assert.equal(status, 200, JSON.stringify(result));
    assert.deepEqual(attempts, [
      { model, prompt: "A blue circle", background, quality: "low", response_format: "b64_json" },
    ]);
    assert.deepEqual(result, { created: 1, data: [{ b64_json: png }] });
  });
}

for (const fields of [{}, { background: null, output_format: null }]) {
  test(`leaves default options and response unchanged for ${JSON.stringify(fields)}`, async (t) => {
    const { status, result, attempts } = await generate(t, fields);
    assert.equal(status, 200, JSON.stringify(result));
    assert.deepEqual(attempts, [
      { model, prompt: "A blue circle", quality: "low", response_format: "b64_json" },
    ]);
    assert.deepEqual(result, { created: 1, data: [{ b64_json: png }] });
  });
}

test("an explicit output format still activates container metadata", async (t) => {
  const { status, result, attempts } = await generate(t, {
    background: "transparent",
    output_format: "png",
  });
  assert.equal(status, 200, JSON.stringify(result));
  assert.equal(attempts[0]?.background, "transparent");
  assert.equal(attempts[0]?.output_format, "png");
  assert.deepEqual(result, {
    created: 1,
    output_format: "png",
    data: [{ b64_json: png, mime_type: "image/png" }],
  });
});

test("invalid background returns a clear error without provider dispatch", async (t) => {
  const { status, result, attempts } = await generate(t, { background: "neon" });
  assert.equal(status, 400, JSON.stringify(result));
  assert.equal(attempts.length, 0);
  assert.match(result.error.message, /background/i);
});

test("does not replace a model-specific upstream rejection", async (t) => {
  const { status, result, attempts } = await generate(t, { background: "transparent" }, 400);
  assert.equal(status, 400);
  assert.equal(attempts[0]?.background, "transparent");
  assert.match(result.error.message, /does not support that background/i);
});

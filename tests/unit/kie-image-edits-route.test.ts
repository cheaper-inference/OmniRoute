import assert from "node:assert/strict";
import { createServer } from "node:net";
import test, { type TestContext } from "node:test";
import { resolveProxyForRequest } from "../../open-sse/utils/proxyFetch.ts";
import { POST } from "../../src/app/api/v1/images/edits/route.ts";
import { createApiKey } from "../../src/lib/db/apiKeys.ts";
import { createCombo } from "../../src/lib/db/combos.ts";
import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { createProxyAndAssign } from "../../src/lib/db/proxies.ts";
import { waitForCallLogSaves } from "../../src/lib/usage/callLogs.ts";
import {
  dataUrl,
  installFakeKie,
  KIE_KEY,
  KIE_RESULT_URL,
  KIE_UPLOAD_URL,
  pngBytes,
} from "./_helpers/fakeKie.ts";

const PROMPT = "make the apple green";
const CREATE_URL = "https://api.kie.ai/api/v1/jobs/createTask";

const connection = await createProviderConnection({
  provider: "kie",
  authType: "apikey",
  name: "kie-edits",
  apiKey: KIE_KEY,
  isActive: true,
  testStatus: "active",
});
const other = await createProviderConnection({
  provider: "openrouter",
  authType: "apikey",
  name: "other-edits",
  apiKey: "synthetic-other-key",
  isActive: true,
  testStatus: "active",
});
const caller = await createApiKey("kie-edits", "test-machine", [], {
  allowedConnections: [connection.id, other.id],
});

test.after(async () => {
  await waitForCallLogSaves(2000);
  resetDbInstance();
});

function fake(t: TestContext) {
  const kie = installFakeKie();
  t.after(kie.restore);
  return kie;
}

async function edit(body: FormData | Record<string, unknown>) {
  const headers = new Headers({ authorization: `Bearer ${caller.key}` });
  const multipart = body instanceof FormData;
  if (!multipart) headers.set("content-type", "application/json");
  const response = await POST(
    new Request("http://localhost/v1/images/edits", {
      method: "POST",
      headers,
      body: multipart ? body : JSON.stringify({ prompt: PROMPT, ...body }),
    })
  );
  return { status: response.status, body: await response.json() };
}

function form(fields: Record<string, string>, photos: Buffer[], mask?: Buffer): FormData {
  const data = new FormData();
  data.append("prompt", PROMPT);
  for (const [name, value] of Object.entries(fields)) data.append(name, value);
  for (const photo of photos) data.append("image[]", new Blob([new Uint8Array(photo)]), "a.png");
  if (mask) data.append("mask", new Blob([new Uint8Array(mask)]), "mask.png");
  return data;
}

test("a KIE edit uploads every photo of the form and returns the result", async (t) => {
  const kie = fake(t);
  const input = JSON.stringify({ quality: "high" });
  const { status, body } = await edit(
    form({ model: "kie/seedream/4.5-edit", size: "1024x1536", input }, [pngBytes(1), pngBytes(2)])
  );
  assert.equal(status, 200);
  assert.equal(body.data[0].url, KIE_RESULT_URL);
  assert.deepEqual(
    kie.uploads.map((upload) => upload.bytes),
    [pngBytes(1), pngBytes(2)]
  );
  assert.deepEqual(kie.jobs[0].payload, {
    model: "seedream/4.5-edit",
    input: {
      quality: "high",
      prompt: PROMPT,
      aspect_ratio: "2:3",
      image_urls: ["https://tempfile.example/1.png", "https://tempfile.example/2.png"],
    },
  });
  await waitForCallLogSaves(2000);
  const paths = getDbInstance()
    .prepare("SELECT DISTINCT path FROM call_logs WHERE provider = 'kie'")
    .all() as Array<{ path: string }>;
  assert.deepEqual(
    paths.map(({ path }) => path),
    ["/v1/images/edits"]
  );
});

test("a KIE Flux Kontext edit keeps the photo bytes", async (t) => {
  const kie = fake(t);
  const { status } = await edit(form({ model: "kie/flux/kontext" }, [pngBytes(9, 64)]));
  assert.equal(status, 200);
  assert.deepEqual(kie.uploads[0].bytes, pngBytes(9, 64));
  assert.equal(kie.jobs[0].url, "https://api.kie.ai/api/v1/flux/kontext/generate");
  assert.equal(kie.jobs[0].payload.inputImage, "https://tempfile.example/1.png");
});

test("KIE Ideogram v3 Reframe and v3 Edit receive the photo, and the mask when it has one", async (t) => {
  const kie = fake(t);
  const image = dataUrl(pngBytes(1));
  assert.equal((await edit({ model: "kie/ideogram/v3-reframe", image })).status, 200);
  assert.equal(
    (await edit(form({ model: "kie/ideogram/v3-edit" }, [pngBytes(1)], pngBytes(2)))).status,
    200
  );
  assert.deepEqual(
    kie.jobs.map((job) => job.payload.input),
    [
      { prompt: PROMPT, aspect_ratio: "1:1", image_url: "https://tempfile.example/1.png" },
      {
        prompt: PROMPT,
        aspect_ratio: "1:1",
        image_url: "https://tempfile.example/2.png",
        mask_url: "https://tempfile.example/3.png",
      },
    ]
  );
});

for (const [label, model, photos, mask, message] of [
  ["a text-to-image model", "seedream/4.5-text-to-image", 1, false, /does not take a reference/],
  ["the legacy 4o model", "gpt4o-image", 1, false, /does not take a reference/],
  ["a second photo", "qwen/image-edit", 2, false, /at most 1 reference/],
  ["a sixth photo", "grok-imagine/image-to-image", 6, false, /at most 5 reference/],
  ["a mask the model ignores", "qwen/image-edit", 1, true, /does not support masks/],
  ["a missing mask", "ideogram/v3-edit", 1, false, /requires a mask/],
] as Array<[string, string, number, boolean, RegExp]>) {
  test(`a KIE edit refuses ${label} before any upload`, async (t) => {
    const kie = fake(t);
    const files = Array.from({ length: photos }, (_, i) => pngBytes(i + 1));
    const { status, body } = await edit(
      form({ model: `kie/${model}` }, files, mask ? pngBytes(99) : undefined)
    );
    assert.equal(status, 400);
    assert.match(body.error.message, message);
    assert.deepEqual(kie.urls, []);
  });
}

test("a KIE edit refuses more than 30 MiB of photos before any upload", async (t) => {
  const kie = fake(t);
  const half = 16 * 1024 * 1024;
  const { status, body } = await edit(
    form({ model: "kie/seedream/4.5-edit" }, [pngBytes(1, half), pngBytes(2, half)])
  );
  assert.equal(status, 400);
  assert.match(body.error.message, /30 MiB in one request/);
  assert.deepEqual(kie.urls, []);
});

test("a KIE edit stays inside the caller key's connections", async (t) => {
  const kie = fake(t);
  const other = await createApiKey("kie-outside", "test-machine", [], {
    allowedConnections: ["00000000-0000-4000-8000-000000000000"],
  });
  const response = await POST(
    new Request("http://localhost/v1/images/edits", {
      method: "POST",
      headers: { authorization: `Bearer ${other.key}`, "content-type": "application/json" },
      body: JSON.stringify({
        model: "kie/seedream/4.5-edit",
        prompt: PROMPT,
        image: dataUrl(pngBytes(1)),
      }),
    })
  );
  assert.ok(response.status >= 400 && response.status < 500);
  assert.deepEqual(kie.urls, []);
});

test("an edit combo skips KIE text models and runs the first KIE model that takes photos", async (t) => {
  const kie = fake(t);
  const name = "kie-edit-combo";
  const models = ["kie/seedream/4.5-text-to-image", "kie/google-imagen/nano-banana-2"];
  await createCombo({ name, strategy: "priority", models });
  const { status, body } = await edit({ model: name, image: dataUrl(pngBytes(4)) });
  assert.equal(status, 200);
  assert.equal(body.data[0].url, KIE_RESULT_URL);
  assert.deepEqual(
    kie.jobs.map((job) => job.payload.model),
    ["nano-banana-2"]
  );
});

test("a masked edit combo only runs the KIE model that honors the mask", async (t) => {
  const kie = fake(t);
  const name = "kie-mask-combo";
  const models = ["kie/seedream/4.5-edit", "kie/ideogram/v3-edit"];
  await createCombo({ name, strategy: "priority", models });
  const { status } = await edit(form({ model: name }, [pngBytes(1)], pngBytes(2)));
  assert.equal(status, 200);
  assert.deepEqual(
    kie.jobs.map((job) => job.payload.model),
    ["ideogram/v3-edit"]
  );
});

const MIB = 1024 * 1024;
const TWO_PHOTOS = { images: [dataUrl(pngBytes(1)), dataUrl(pngBytes(2))] };
const GIF = { image: dataUrl(Buffer.from("GIF89a....."), "image/gif") };
const OTHER_MODEL = "openrouter/google/gemini-3.1-flash-image-preview";

for (const [label, refusing, accepting, request] of [
  ["takes fewer photos", "qwen/image-edit", "seedream/4.5-edit", TWO_PHOTOS],
  [
    "takes smaller photos",
    "qwen/image-edit",
    "seedream/4.5-edit",
    { image: dataUrl(pngBytes(1, 10 * MIB)) },
  ],
  [
    "lacks the option sent",
    "seedream/4.5-edit",
    "flux/kontext",
    { image: dataUrl(pngBytes(1)), input: { outputFormat: "png" } },
  ],
  ["needs a mask", "ideogram/v3-edit", "seedream/4.5-edit", { image: dataUrl(pngBytes(1)) }],
] as Array<[string, string, string, Record<string, unknown>]>) {
  test(`an edit combo passes over a KIE model that ${label}`, async (t) => {
    const kie = fake(t);
    const name = `kie-skips ${label}`;
    await createCombo({
      name,
      strategy: "priority",
      models: [`kie/${refusing}`, `kie/${accepting}`],
    });
    const { status, body } = await edit({ model: name, ...request });
    assert.equal(status, 200, JSON.stringify(body));
    assert.equal(kie.jobs.length, 1);
  });
}

test("an edit combo whose KIE models all refuse the request says why", async (t) => {
  const kie = fake(t);
  const name = "kie-all-refuse";
  const models = ["kie/qwen/image-edit", "kie/ideogram/v3-reframe"];
  await createCombo({ name, strategy: "priority", models });
  const { status, body } = await edit({ model: name, ...TWO_PHOTOS });
  assert.equal(status, 400);
  assert.match(body.error.message, /at most 1 reference/);
  assert.deepEqual(kie.urls, []);
});

/** Answer for the other provider and leave the rest to the fake KIE. */
function answerOther(answer: () => Response) {
  const inner = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) =>
    new URL(String(input)).hostname === "openrouter.ai"
      ? answer()
      : inner(input, init)) as typeof globalThis.fetch;
}

for (const [label, photos, mask] of [
  ["photos", [pngBytes(1), pngBytes(2)], pngBytes(3)],
  ["mask", [pngBytes(1)], Buffer.from("GIF89a.....")],
] as Array<[string, Buffer[], Buffer]>) {
  test(`a masked edit whose ${label} KIE refuses stays with the other provider`, async (t) => {
    const kie = fake(t);
    answerOther(() => Response.json({ data: [{ b64_json: "b3RoZXI=" }] }));
    const name = `kie-refused ${label}`;
    const models = [OTHER_MODEL, "kie/ideogram/v3-edit"];
    await createCombo({ name, strategy: "priority", models });
    const { status, body } = await edit(form({ model: name }, photos, mask));
    assert.equal(status, 200, JSON.stringify(body));
    assert.deepEqual(kie.urls, []);
  });
}

for (const [label, model, request] of [
  ["the photo count", "qwen/image-edit", TWO_PHOTOS],
  ["the photo format", "seedream/4.5-edit", GIF],
] as Array<[string, string, Record<string, unknown>]>) {
  test(`a KIE model that refuses ${label} does not hide the other provider's outage`, async (t) => {
    const kie = fake(t);
    answerOther(() => Response.json({ error: { message: "busy" } }, { status: 503 }));
    const name = `kie-hides ${label}`;
    await createCombo({ name, strategy: "priority", models: [OTHER_MODEL, `kie/${model}`] });
    const { status, body } = await edit({ model: name, ...request });
    assert.equal(status, 503, JSON.stringify(body));
    assert.deepEqual(kie.urls, []);
  });
}

// Last: it assigns a proxy to the only KIE connection.
test("the upload and the job of a KIE edit leave through the connection's proxy", async (t) => {
  // Only the reachability probe touches this listener. The provider calls are fake.
  const server = createServer((socket) => socket.end());
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise<void>((resolve) => server.close(() => resolve())));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  await createProxyAndAssign(
    { name: "kie-proxy", type: "http", host: "127.0.0.1", port: address.port },
    { scope: "account", scopeId: connection.id }
  );
  const kie = fake(t);
  const seen: Array<[string, string]> = [];
  const inner = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    seen.push([String(input), String(resolveProxyForRequest(String(input)).source)]);
    return inner(input, init);
  }) as typeof globalThis.fetch;
  const image = dataUrl(pngBytes(1));
  assert.equal((await edit({ model: "kie/seedream/4.5-edit", image })).status, 200);
  assert.equal(kie.jobs.length, 1);
  assert.deepEqual(seen.slice(0, 2), [
    [KIE_UPLOAD_URL, "context"],
    [CREATE_URL, "context"],
  ]);
});

import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import { join } from "node:path";
import test, { type TestContext } from "node:test";
import { setImmediate as tick } from "node:timers/promises";
import OpenAI, { toFile } from "openai";
import sharp from "sharp";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const offline = installOfflineCatalogNetwork();
const h = await createChatPipelineHarness("minimax-images");
const generations = await import("../../src/app/api/v1/images/generations/route.ts");
const edits = await import("../../src/app/api/v1/images/edits/route.ts");
const scoped =
  await import("../../src/app/api/v1/providers/[provider]/images/generations/route.ts");
const { handleImageGeneration } = await import("../../open-sse/handlers/imageGeneration.ts");
const { runImageComboTargets } = await import("../../open-sse/services/imageCombo.ts");
const { _setEgressProbeForTests, clearEgressCache } = await import("../../src/lib/proxyEgress.ts");
const { invalidateDbCache } = await import("../../src/lib/db/readCache.ts");
const model = "MiniMax-H3-Image";
const cn = `minimax-cn/${model}`;
const fast = `minimax/${model}-Highspeed`;
const url = "https://cdn.invalid/one.jpg?sig=private-output";
const prompt = "a private-test-prompt with blue sky";
const requests: Request[] = [];
const success = () =>
  Response.json({ created: 42, data: [{ url }], usage: { generated_images: 1, cost_usd: 0.03 } });
let respond: (req: Request) => Response | Promise<Response> = success;
let key: string;
let cnId: string;
let intlId: string;
let client: OpenAI;
// Finish async setup before registering tests: a top-level await in between
// tests can let the root after hook close the harness while loading this file.
const png = await sharp({ create: { width: 256, height: 128, channels: 3, background: "#3084b2" } })
  .png()
  .toBuffer();

async function route(request: Request) {
  switch (new URL(request.url).pathname) {
    case "/v1/images/generations":
      return generations.POST(request);
    case "/v1/images/edits":
      return edits.POST(request);
    case "/v1/providers/minimax-cn/images/generations":
      return scoped.POST(request, { params: Promise.resolve({ provider: "minimax-cn" }) });
    default:
      throw new Error("Unexpected route");
  }
}
function post(
  body: Record<string, unknown>,
  path = "images/generations",
  authKey = key,
  headers: Record<string, string> = {}
) {
  return route(h.buildRequest({ url: `http://localhost/v1/${path}`, body, authKey, headers }));
}

test.before(async () => {
  _setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0, success: true }));
  await h.resetStorage();
  process.env.REQUIRE_API_KEY = "true";
  offline.activate();
  const china = await h.seedConnection("minimax-cn", { apiKey: `sk-cp-${randomUUID()}` });
  const international = await h.seedConnection("minimax");
  assert.ok(china && international);
  cnId = String(china.id);
  intlId = String(international.id);
  key = String((await h.seedApiKey({ noLog: true, allowedConnections: [cnId, intlId] })).key);
  client = new OpenAI({
    apiKey: key,
    maxRetries: 0,
    baseURL: "http://localhost/v1",
    fetch: (input, init) => route(new Request(input, init)),
  });
  invalidateDbCache();
  globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    requests.push(request);
    return respond(request);
  };
});
test.beforeEach(() => {
  requests.length = 0;
  respond = success;
});
test.after(async () => {
  try {
    await tick();
    await h.callLogsDb.waitForCallLogSaves(10000);
    clearEgressCache();
    _setEgressProbeForTests(null);
    await h.cleanup();
    assert.deepEqual(
      offline.unexpectedRequests.filter(
        (s) =>
          !s.startsWith("https://registry.npmjs.org/") && !s.startsWith("https://api.github.com/")
      ),
      []
    );
  } finally {
    await offline.restore();
  }
});

test("H3 reaches native /images/generations via the shared image dispatcher", async () => {
  const r = await handleImageGeneration({
    body: { model: `minimax/${model}`, prompt, n: 1, size: "1536x864" },
    credentials: { apiKey: "fixture-token" },
    log: null,
  });
  assert.equal(requests[0]?.url, "https://api.minimax.io/v1/images/generations");
  assert.equal(r.success, true);
  assert.equal((await requests[0].json()).size, "1536x864");
});

test("an unknown H3 version never falls through to legacy Image-01", async () => {
  for (const id of [`${cn}-unknown`, `minimax/${model}-unknown`, "minimax-cn/image-01"]) {
    const result = await handleImageGeneration({
      body: { model: id, prompt },
      credentials: { apiKey: "fixture-token" },
      log: null,
    });
    assert.equal(result.success, false);
  }
  assert.equal(requests.length, 0);
});

test("SDK generation: one regional POST, ordered partial batch and a single debit for successes", async () => {
  const db = h.core.getDbInstance();
  const before = db.prepare<{ n: number }>("SELECT count(*) AS n FROM usage_history").get();
  assert.ok(before);
  const usage = {
    generated_images: 1,
    cost_usd: 0.6,
    input_tokens: 7,
    output_tokens: 20,
    total_tokens: 27,
    input_tokens_details: { text_tokens: 7, image_tokens: 0 },
    output_tokens_details: { image_tokens: 20 },
  };
  const image = { url, size: "1536x1024", revised_prompt: "Blue skies at sunrise" };
  respond = () =>
    Response.json({
      created: 42,
      data: [image, { error: { code: "1027", message: "private-failure" }, url }],
      output_format: "jpeg",
      request_id: "trace-123",
      usage,
      secret: "never-echo",
    });
  const result = await client.images
    .generate({ model: cn, prompt, n: 2, size: "1536x1024", response_format: "url", stream: false })
    .withResponse();
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "https://api.minimax.cn/v1/images/generations");
  assert.deepEqual(await requests[0].json(), {
    model,
    prompt,
    n: 2,
    size: "1536x1024",
    response_format: "url",
    stream: false,
  });
  assert.deepEqual(result.data, {
    created: 42,
    data: [image, { error: { code: "1027", message: "output image failed content safety check" } }],
    output_format: "jpeg",
    request_id: "trace-123",
    usage,
  });
  assert.doesNotMatch(JSON.stringify(result.data), /never-echo|private-failure/);
  assert.equal(result.response.headers.get("x-omniroute-cost-status"), "known");
  const row = db
    .prepare(
      "SELECT model,connection_id,billing_quantity,provider_cost_usd,tokens_input,tokens_output FROM usage_history ORDER BY rowid DESC LIMIT 1"
    )
    .get();
  assert.deepEqual(row, {
    model,
    connection_id: cnId,
    billing_quantity: 1,
    provider_cost_usd: 0.6,
    tokens_input: 7,
    tokens_output: 20,
  });
  assert.deepEqual(db.prepare("SELECT count(*) AS n FROM usage_history").get(), {
    n: Number(before.n) + 1,
  });
});

const reference = "https://example.com/photo/1.jpg?sig=private-reference";
const dataUri = "data:image/png;base64," + png.toString("base64");
function receipts() {
  return h.core
    .getDbInstance()
    .prepare<Record<string, unknown>>(
      "SELECT endpoint,model,connection_id,billing_unit,billing_quantity,provider_cost_usd FROM usage_history ORDER BY rowid"
    )
    .all();
}

test("an unpriced partial edit records only delivered images, without storing image content", async () => {
  const before = receipts().length;
  const encoded = Buffer.from("private-image-bytes").toString("base64");
  const image = { b64_json: encoded, revised_prompt: prompt, size: "2720x1536" };
  const usage = { generated_images: 1, input_tokens: 17, output_tokens: 34, total_tokens: 51 };
  respond = () =>
    Response.json({
      created: 123,
      data: [{ ...image, error: { code: "1027", message: reference } }, image],
      request_id: "trace-edit",
      output_format: "jpeg",
      usage: { ...usage, debug: reference },
    });
  const response = await post(
    {
      model: fast,
      prompt,
      images: [{ image_url: reference }],
      response_format: "b64_json",
      n: 2,
      area: "2K",
    },
    "images/edits"
  );
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("x-omniroute-cost-status"), "unknown");
  assert.equal(response.headers.has("x-omniroute-response-cost"), false);
  assert.deepEqual(await response.json(), {
    created: 123,
    data: [{ error: { code: "1027", message: "output image failed content safety check" } }, image],
    request_id: "trace-edit",
    output_format: "jpeg",
    usage,
  });
  assert.equal(requests.length, 1);
  assert.equal(receipts().length, before + 1);
  const db = h.core.getDbInstance();
  const receipt = db
    .prepare<Record<string, unknown>>("SELECT * FROM usage_history ORDER BY rowid DESC LIMIT 1")
    .get();
  assert.ok(receipt);
  assert.equal(receipt.billing_unit, "image");
  assert.equal(receipt.billing_quantity, 1);
  assert.equal(receipt.provider_cost_usd, null);
  assert.equal(receipt.calculated_cost_usd, null);
  assert.equal(receipt.tokens_input, 17);
  assert.equal(receipt.tokens_output, 34);
  assert.ok(await h.callLogsDb.waitForCallLogSaves(10000));
  const requestId = response.headers.get("x-omniroute-request-id");
  assert.ok(requestId && requestId !== "trace-edit");
  const log = db.prepare("SELECT * FROM call_logs WHERE id = ?").get(requestId);
  assert.ok(log);
  const persisted = JSON.stringify([receipt, log]);
  assert.doesNotMatch(persisted, /private-|example\.com|sk-cp-/);
  assert.ok(!persisted.includes(encoded) && !persisted.includes(key));
});

test("Highspeed is an explicit regional choice; n=10 is one unpriced batch", async () => {
  respond = () => Response.json({ data: Array.from({ length: 10 }, (_, i) => ({ url: url + i })) });
  const response = await post({
    model: fast,
    prompt,
    n: 10,
    area: "4K",
    aspect_ratio: "16:9",
    output_format: "webp",
    aigc_watermark: false,
  });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("x-omniroute-cost-status"), "unknown");
  assert.equal((await response.json()).data.length, 10);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "https://api.minimax.io/v1/images/generations");
  assert.equal((await requests[0].json()).model, model + "-Highspeed");
  assert.deepEqual(receipts().at(-1), {
    model: model + "-Highspeed",
    connection_id: intlId,
    endpoint: "/v1/images/generations",
    billing_unit: "image",
    billing_quantity: 10,
    provider_cost_usd: null,
  });
});

test("JSON edits preserve mixed remote, file-id and inline references; no local GETs", async () => {
  const images = [reference, "mm_file://abc-123", dataUri].map((image_url) => ({ image_url }));
  const response = await post(
    { model: cn, prompt, images, area: "2K", aspect_ratio: "3:2" },
    "images/edits"
  );
  assert.equal(response.status, 200);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "https://api.minimax.cn/v1/images/edits");
  assert.deepEqual(await requests[0].json(), {
    model,
    prompt,
    images,
    area: "2K",
    aspect_ratio: "3:2",
  });
  assert.equal(receipts().at(-1)?.endpoint, "/v1/images/edits");
});

test("SDK multipart: both references, scalar options and base64 response", async () => {
  respond = () => Response.json({ data: [{ b64_json: "AQID" }] });
  const response = await client.images.edit({
    model: fast,
    prompt,
    image: [
      await toFile(png, "one.png", { type: "image/png" }),
      await toFile(png, "two.png", { type: "image/png" }),
    ],
    response_format: "b64_json",
    output_format: "webp",
    output_compression: 81,
    size: "1024x1024",
    stream: false,
  });
  assert.deepEqual(response.data, [{ b64_json: "AQID" }]);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "https://api.minimax.io/v1/images/edits");
  const form = await requests[0].formData();
  const files = form.getAll("image[]");
  assert.equal(files.length, 2);
  assert.deepEqual(Buffer.from(await (files[1] as File).arrayBuffer()), png);
  assert.equal(form.get("model"), model + "-Highspeed");
  assert.equal(form.get("output_compression"), "81");
  assert.equal(form.get("stream"), "false");
});

function sse(...events: Record<string, unknown>[]) {
  return new Response(
    ": keepalive\n\n" +
      events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`).join(""),
    { headers: { "Content-Type": "text/event-stream" } }
  );
}
for (const edit of [false, true])
  test(`SDK streaming ${edit ? "edit" : "generation"}: partial failure is delivered; only the success is billed`, async () => {
    const prefix = edit ? "image_edit" : "image_generation";
    respond = () =>
      sse(
        {
          type: prefix + ".partial_failed",
          image_index: 1,
          created: 99,
          code: "1027",
          message: "private-error",
        },
        {
          type: prefix + ".partial_succeeded",
          image_index: 0,
          url,
          created: 100,
          output_format: "jpeg",
          size: "5440x3072",
          revised_prompt: "Morning light",
        },
        {
          type: prefix + ".completed",
          created: 101,
          usage: { generated_images: 1, cost_usd: 0.2 },
          request_id: "request-1",
        }
      );
    const params = { model: cn, prompt, n: 2, stream: true as const };
    const before = receipts().length;
    const events = edit
      ? await client.images.edit({
          ...params,
          image: await toFile(png, "1.png", { type: "image/png" }),
        })
      : await client.images.generate(params);
    const frames: { type: string }[] = [];
    for await (const frame of events) frames.push(frame);
    assert.deepEqual(
      frames.map((frame) => frame.type),
      ["partial_failed", "partial_succeeded", "completed"].map((x) => prefix + "." + x)
    );
    assert.doesNotMatch(JSON.stringify(frames), /private-error/);
    assert.deepEqual(frames[0], {
      type: prefix + ".partial_failed",
      image_index: 1,
      model,
      created: 99,
      code: "1027",
      message: "output image failed content safety check",
    });
    assert.deepEqual(frames[1], {
      type: prefix + ".partial_succeeded",
      model,
      image_index: 0,
      url,
      created: 100,
      output_format: "jpeg",
      size: "5440x3072",
      revised_prompt: "Morning light",
    });
    assert.deepEqual(frames[2], {
      type: prefix + ".completed",
      model,
      created: 101,
      usage: { generated_images: 1, cost_usd: 0.2 },
      request_id: "request-1",
    });
    assert.equal(requests.length, 1);
    assert.equal(receipts().length, before + 1);
    assert.equal(receipts().at(-1)?.billing_quantity, 1);
    assert.equal(receipts().at(-1)?.provider_cost_usd, 0.2);
  });

test("built-in prompt enhancement stays in a single Images request with no size override", async () => {
  const full = "🐈".repeat(32_000);
  respond = () =>
    Response.json({
      created: 10,
      data: [{ url, revised_prompt: "A more precise description", size: "5440x3072" }],
    });
  const result = await post({ model: cn, prompt: full });
  assert.equal(result.status, 200);
  assert.equal((await result.json()).data[0].revised_prompt, "A more precise description");
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "https://api.minimax.cn/v1/images/generations");
  assert.deepEqual(await requests[0].json(), { model, prompt: full });
  assert.equal((await post({ model: cn, prompt: full + "!" })).status, 400);
  assert.equal(requests.length, 1);
});

const emptyUsage = {
  generated_images: 0,
  input_tokens: 0,
  output_tokens: 0,
  total_tokens: 0,
  input_tokens_details: { text_tokens: 0, image_tokens: 0 },
  output_tokens_details: { image_tokens: 0 },
};

test("all-failed edit returns a complete safe HTTP error and never bills or retries", async () => {
  const before = receipts().length;
  respond = (req) =>
    Response.json(
      {
        type: "error",
        error: {
          message: `private-detail ${req.headers.get("authorization")} (1000)`,
          type: "server_error",
          http_code: "500",
        },
        created: 123,
        data: [
          { error: { code: "1027", message: `private-failure ${reference}` } },
          { error: { code: 1000, message: "private-detail" }, url, revised_prompt: prompt },
        ],
        usage: { ...emptyUsage, debug: "private-debug" },
        request_id: "trace-err",
        secret: "private-detail",
      },
      { status: 500 }
    );
  const response = await post(
    { model: cn, prompt, images: [{ image_url: reference }], n: 2 },
    "images/edits"
  );
  assert.equal(response.status, 500);
  assert.equal(response.headers.get("x-should-retry"), "false");
  const body = await response.json();
  assert.doesNotMatch(JSON.stringify(body), /private-|sk-cp-|Bearer/);
  assert.equal(body.type, "error");
  assert.equal(body.error.type, "server_error");
  assert.equal(body.error.http_code, "500");
  assert.match(body.error.message, /\(1000\)$/);
  assert.equal(body.request_id, "trace-err");
  assert.equal(body.created, 123);
  assert.deepEqual(body.usage, emptyUsage);
  assert.deepEqual(body.data, [
    { error: { code: "1027", message: "output image failed content safety check" } },
    { error: { code: "1000", message: "image generation failed" } },
  ]);
  assert.equal(receipts().length, before);
  assert.equal(requests.length, 1);
});

test("streaming rejection before headers remains JSON with a safe trace and native HTTP code", async () => {
  const before = receipts().length;
  respond = () =>
    Response.json(
      {
        type: "error",
        error: { type: "private-type", message: `private-error ${reference} (2056)` },
        request_id: "trace-429",
      },
      { status: 429 }
    );
  const response = await post({ model: fast, prompt, stream: true });
  assert.equal(response.status, 429);
  assert.match(response.headers.get("content-type") ?? "", /application\/json/);
  assert.equal(response.headers.get("x-should-retry"), "false");
  const body = await response.json();
  assert.doesNotMatch(JSON.stringify(body), /private-/);
  assert.equal(body.request_id, "trace-429");
  assert.equal(body.error.type, "rate_limit_error");
  assert.equal(body.error.http_code, "429");
  assert.equal(body.error.code, "minimax_2056");
  assert.match(body.error.message, /\(2056\)$/);
  assert.equal(receipts().length, before);
  assert.equal(requests.length, 1);
});

test("failed edit SSE sends indexed failures and one terminal error with zero usage and no debit", async () => {
  const before = receipts().length;
  const failed = {
    type: "image_edit.partial_failed",
    code: "1027",
    message: "private-diagnostic",
    created: 123,
  };
  respond = () =>
    sse(
      { ...failed, image_index: 1 },
      { ...failed, image_index: 0 },
      {
        type: "error",
        error: {
          type: "unprocessable_entity_error",
          message: "private-reason (1027)",
          http_code: "422",
        },
        request_id: "trace-422",
        usage: emptyUsage,
      }
    );
  const response = await post(
    { model: cn, prompt, n: 2, stream: true, images: [{ image_url: reference }] },
    "images/edits"
  );
  assert.equal(response.status, 200);
  const text = await response.text();
  assert.doesNotMatch(text, /private-|completed/);
  const events = text
    .split("\n")
    .filter((line) => line.startsWith("data: "))
    .map((line) => JSON.parse(line.slice(6)));
  assert.equal(events.length, 3);
  assert.deepEqual(
    events.slice(0, 2).map((event) => event.image_index),
    [1, 0]
  );
  assert.equal(events[2].type, "error");
  assert.equal(events[2].error.http_code, "422");
  assert.match(events[2].error.message, /\(1027\)$/);
  assert.deepEqual(events[2].usage, emptyUsage);
  assert.equal(events[2].request_id, "trace-422");
  assert.equal(events[2].data, undefined);
  assert.equal(events[2].created, undefined);
  assert.equal(receipts().length, before);
  assert.equal(requests.length, 1);
});

test("invalid inputs, masks and unsupported streaming never submit, even on scoped routes", async () => {
  const images = [{ image_url: reference }];
  for (const extra of [
    { mask: dataUri, images },
    { image: "http://127.0.0.1/a" },
    { images: [] },
    { images: Array(17).fill(images[0]) },
    { images, stream: true, response_format: "b64_json" },
    { images, n: 11 },
    { images, size: "1024x1024", area: "1K" },
  ]) {
    assert.equal((await post({ model: cn, prompt, ...extra }, "images/edits")).status, 400);
  }
  assert.equal(
    (await post({ model, prompt, n: 11 }, "providers/minimax-cn/images/generations")).status,
    400
  );
  assert.equal(requests.length, 0);
});

test("key policy checks model, region and images permissions before any reference or credential egress", async () => {
  const standard = await h.seedApiKey({ allowedModels: [cn], allowedConnections: [cnId] });
  const foreign = await h.seedApiKey({ allowedConnections: [intlId] });
  const chat = await h.seedApiKey();
  await h.apiKeysDb.updateApiKeyPermissions(chat.id, { allowedEndpoints: ["chat"] });
  invalidateDbCache();
  const payload = { model: cn, prompt };
  for (const path of [
    "images/generations",
    "images/edits",
    "providers/minimax-cn/images/generations",
  ]) {
    const body = path === "images/edits" ? { ...payload, image: reference } : payload;
    assert.equal((await post(body, path, chat.key)).status, 403);
    assert.equal((await post(body, path, foreign.key)).status, 403);
    assert.equal(
      (await post({ ...body, model: cn + "-Highspeed" }, path, standard.key)).status,
      403
    );
  }
  assert.equal(requests.length, 0);
});

test("no retry for an upstream refusal, including a second usable account and default SDK retries", async () => {
  const secondary = await h.seedConnection("minimax-cn", { name: "second-account" });
  assert.ok(secondary);
  const broad = await h.seedApiKey({ allowedConnections: [cnId, String(secondary.id)] });
  invalidateDbCache();
  const retrying = new OpenAI({
    apiKey: broad.key,
    baseURL: "http://localhost/v1",
    fetch: (input, init) => route(new Request(input, init)),
  });
  const before = receipts().length;
  respond = () => Response.json({ error: { message: "private-error (2068)" } }, { status: 503 });
  await assert.rejects(retrying.images.generate({ model: cn + "-Highspeed", prompt }), {
    status: 503,
    code: "minimax_2068",
  });
  assert.equal(requests.length, 1);
  assert.equal(receipts().length, before);
  assert.equal((await requests[0].json()).model, model + "-Highspeed");
});

function h3Claims() {
  return h.core
    .getDbInstance()
    .prepare("SELECT * FROM key_value WHERE namespace='minimax-h3-submission'")
    .all();
}

test("idempotency claims are independent, scoped, durable and acquired after validation", async () => {
  const headers = { "idempotency-key": "private-dedupe-key", "x-request-id": "private-request" };
  const path = "images/generations";
  const body = { model: cn, prompt };
  assert.equal((await post({ ...body, n: 0 }, path, key, headers)).status, 400);
  const start = Promise.withResolvers<void>();
  const finish = Promise.withResolvers<Response>();
  respond = () => {
    start.resolve();
    return finish.promise;
  };
  const pending = post(body, path, key, headers);
  await start.promise;
  const duplicate = await post({ model, prompt }, "providers/minimax-cn/images/generations", key, {
    ...headers,
    "x-request-id": "new",
  });
  assert.equal(duplicate.status, 409);
  assert.equal(duplicate.headers.get("x-should-retry"), "false");
  finish.resolve(new Response(null, { status: 504 }));
  assert.equal((await pending).status, 504);
  assert.equal((await post(body, path, key, { ...headers, "idempotency-key": "new" })).status, 409);
  assert.equal(requests.length, 1);
  respond = success;
  const other = await h.seedApiKey({ allowedConnections: [cnId] });
  assert.equal((await post(body, path, other.key, headers)).status, 200);
  assert.equal(requests.length, 2);
  const rows = h3Claims();
  assert.equal(rows.length, 4);
  assert.doesNotMatch(JSON.stringify(rows), /private-/);
});

test("cancellation after dispatch reaches exactly one provider; a replay is refused", async () => {
  const ac = new AbortController();
  const entered = Promise.withResolvers<void>();
  respond = () => {
    entered.resolve();
    return new Promise<Response>(() => {});
  };
  const headers = { "idempotency-key": "aborted-request" };
  const body = { model: cn, prompt };
  const req = h.buildRequest({
    url: "http://localhost/v1/images/generations",
    body,
    authKey: key,
    headers,
  });
  const pending = route(new Request(req, { signal: ac.signal }));
  await entered.promise;
  ac.abort();
  assert.equal((await pending).status, 499);
  assert.ok(requests[0].signal.aborted);
  assert.equal((await post(body, "images/generations", key, headers)).status, 409);
  assert.equal(requests.length, 1);
});

test("H3 cannot dispatch through a retryable image combo", async () => {
  const result = await runImageComboTargets([{ modelStr: cn }, { modelStr: fast }], {
    resolveProvider: () => ({ provider: "minimax-cn", model }),
    resolveCredentials: async () => assert.fail("must not select credentials"),
    dispatch: async () => assert.fail("must not submit"),
  });
  assert.equal(result.outcome, "terminal");
});

test("native H3 claims commit at FULL or higher and restore the connection level", async (t) => {
  const { tryOpenSync } = await import("../../src/lib/db/adapters/driverFactory.ts");
  const { claimImageSubmission } = await import("../../src/lib/db/imageSubmission.ts");
  const db = tryOpenSync(join(h.TEST_DATA_DIR, "h3-native.sqlite"));
  if (!db) return t.skip("requires a native SQLite driver");
  t.after(() => db.close());
  db.exec(`
    PRAGMA journal_mode = MEMORY;
    CREATE TABLE key_value (namespace TEXT, key TEXT, value TEXT, PRIMARY KEY (namespace, key));
  `);
  const headers = new Headers({ "x-request-id": randomUUID() });
  const claim = (caller: string) => claimImageSubmission(caller, headers, db);
  assert.throws(() => claim("caller"), /durable journal/);

  db.exec("PRAGMA journal_mode = WAL; PRAGMA synchronous = NORMAL");
  assert.equal(db.pragma("journal_mode", { simple: true }), "wal");
  const sync = db.prepare<{ synchronous: number }>("SELECT synchronous FROM pragma_synchronous");
  const levels: number[] = [];
  const immediate = db.immediate.bind(db);
  t.mock.method(db, "immediate", (fn: () => void) => {
    immediate(() => {
      levels.push(sync.get()!.synchronous);
      fn();
    });
  });

  const unknown = { ...db, inTransaction: undefined };
  assert.throws(() => claimImageSubmission("caller", headers, unknown), /durable transaction/);
  const ignored = { ...db, exec: () => undefined };
  assert.throws(() => claimImageSubmission("caller", headers, ignored), /synchronous level/);
  assert.equal(db.prepare("SELECT 1 FROM key_value").get(), undefined);
  assert.equal(claim("caller"), true);
  assert.equal(sync.get()?.synchronous, 1);
  assert.equal(claim("caller"), false);
  assert.equal(sync.get()?.synchronous, 1);

  db.exec("PRAGMA synchronous = EXTRA");
  assert.equal(claim("other"), true);
  assert.equal(sync.get()?.synchronous, 3);
  db.exec("PRAGMA journal_mode = DELETE; PRAGMA synchronous = FULL");
  assert.equal(claim("rollback-journal"), true);
  assert.equal(sync.get()?.synchronous, 2);
  db.exec("PRAGMA journal_mode = WAL");
  db.exec("PRAGMA synchronous = OFF; DROP TABLE key_value");
  assert.throws(() => claim("failed"), /no such table/);
  assert.equal(sync.get()?.synchronous, 0);
  assert.deepEqual(levels, [2, 2, 3, 3, 2]);
});

test("a sql.js reservation requires a supported directory sync and a durable write", async () => {
  const { createSqlJsAdapter } = await import("../../src/lib/db/adapters/sqljsAdapter.ts");
  const { claimImageSubmission } = await import("../../src/lib/db/imageSubmission.ts");
  const file = join(h.TEST_DATA_DIR, "h3-claims.sqlite");
  const db = await createSqlJsAdapter(file);
  const headers = new Headers({ "x-request-id": randomUUID() });
  try {
    db.exec(
      "CREATE TABLE key_value (namespace TEXT, key TEXT, value TEXT, PRIMARY KEY (namespace, key))"
    );
    // Exercise the unsupported platform on every runner. Keep the override synchronous.
    const platform = Object.getOwnPropertyDescriptor(process, "platform")!;
    try {
      Object.defineProperty(process, "platform", { ...platform, value: "win32" });
      assert.throws(() => claimImageSubmission("caller", headers, db), /Cannot persist H3/);
      const clientKey = new Headers({ "idempotency-key": randomUUID() });
      assert.throws(() => claimImageSubmission("caller", clientKey, db), /Cannot persist H3/);
    } finally {
      Object.defineProperty(process, "platform", platform);
    }
    assert.equal(db.prepare("SELECT 1 FROM key_value").get(), undefined);
    if (process.platform === "win32") return;

    assert.equal(claimImageSubmission("caller", headers, db), true);
    // Observe the published image before the original adapter closes or its timer fires.
    const reopened = await createSqlJsAdapter(file);
    try {
      assert.equal(claimImageSubmission("caller", headers, reopened), false);
    } finally {
      reopened.close();
    }
    const unavailable = {
      ...db,
      flush() {
        throw new Error("write failed");
      },
    };
    const other = new Headers({ "idempotency-key": randomUUID() });
    assert.throws(() => claimImageSubmission("caller", other, unavailable), /write failed/);
    db.immediate(() => {
      assert.throws(() => claimImageSubmission("nested", headers, db));
    });
    assert.equal(claimImageSubmission("nested", headers, db), true);
  } finally {
    db.close();
  }
});

test(
  "a sql.js directory fsync failure after rename blocks the H3 submission",
  { skip: process.platform === "win32" },
  async (t) => {
    const { createSqlJsAdapter, SqlJsPostRenameDurabilityError } =
      await import("../../src/lib/db/adapters/sqljsAdapter.ts");
    const { claimImageSubmission } = await import("../../src/lib/db/imageSubmission.ts");
    const file = join(h.TEST_DATA_DIR, "h3-directory-sync.sqlite");
    const db = await createSqlJsAdapter(file);
    const headers = new Headers({ "x-request-id": randomUUID() });
    const fsync = fs.fsyncSync;
    let attempts = 0;
    try {
      db.exec(
        "CREATE TABLE key_value (namespace TEXT, key TEXT, value TEXT, PRIMARY KEY (namespace, key))"
      );
      t.mock.method(fs, "fsyncSync", (fd: number) => {
        if (fs.fstatSync(fd).isDirectory() && ++attempts === 1) {
          throw new Error("simulated directory fsync failure");
        }
        fsync(fd);
      });
      assert.throws(
        () => claimImageSubmission("caller", headers, db),
        SqlJsPostRenameDurabilityError
      );
      assert.ok(fs.existsSync(file));
      // The image was published. Retry only the pending sync and keep the claim.
      db.flush?.();
      assert.equal(attempts, 2);
      assert.equal(claimImageSubmission("caller", headers, db), false);
    } finally {
      db.close();
    }
  }
);

for (const stop of ["eof", "duplicate", "cancel"] as const) {
  test(`stream ${stop}: account once for delivered images, without inferring terminal usage`, async () => {
    const auth = await h.seedApiKey({ noLog: true, allowedConnections: [cnId] });
    const before = receipts().length;
    const frames = [2, 0].map((image_index) => ({
      type: "image_generation.partial_succeeded",
      image_index,
      url: `${url}-${image_index}`,
      created: 100 + image_index,
    }));
    if (stop === "duplicate") frames.push(frames[0]);
    respond = () =>
      new Response(
        new ReadableStream<Uint8Array>({
          start(controller) {
            for (const event of frames) {
              controller.enqueue(
                new TextEncoder().encode(`event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`)
              );
            }
            if (stop !== "cancel") controller.close();
          },
        }),
        { headers: { "content-type": "text/event-stream" } }
      );
    const response = await post(
      { model: cn, prompt, stream: true, n: 3 },
      "images/generations",
      auth.key
    );
    assert.equal(response.status, 200);
    const reader = response.body!.getReader();
    const read = async () => new TextDecoder().decode((await reader.read()).value);
    for (const index of [2, 0]) {
      const frame = await read();
      assert.match(frame, /event: image_generation\.partial_succeeded/);
      assert.ok(frame.includes(`"image_index":${index}`));
    }
    if (stop === "cancel") {
      await reader.cancel();
      assert.ok(
        await h.waitFor(() => requests[0].signal.aborted && receipts().length > before, 10000)
      );
    } else {
      assert.match(await read(), /^event: error\n/);
      assert.equal((await reader.read()).done, true);
    }
    assert.equal(requests.length, 1);
    assert.equal(receipts().length, before + 1);
    const row = receipts().at(-1);
    assert.equal(row?.billing_quantity, 2);
    assert.equal(row?.provider_cost_usd, null);
    assert.equal(row?.connection_id, cnId);
    const id = response.headers.get("x-omniroute-request-id");
    const log = await h.waitFor(
      () =>
        h.core
          .getDbInstance()
          .prepare<{ api_key_id: string }>("SELECT * FROM call_logs WHERE id = ?")
          .get(id),
      10000
    );
    assert.equal(log?.api_key_id, auth.id);
    assert.doesNotMatch(JSON.stringify(log), /private-|cdn\.invalid/);
  });
}

test("an interrupted stream with only failed partials has no image charge", async () => {
  const before = receipts().length;
  respond = () => sse({ type: "image_generation.partial_failed", image_index: 0, code: "1027" });
  const result = await post({ model: cn, prompt, stream: true, n: 2 });
  assert.match(await result.text(), /event: error\n/);
  assert.equal(receipts().length, before);
  assert.equal(requests.length, 1);
});

test("an interrupted H3 batch debits the key's per-image tariff only for successful slots", async () => {
  const { getApiKeyUsageLimitStatus } = await import("../../src/lib/usage/apiKeyUsageLimits.ts");
  await h.settingsDb.updatePricing({ "minimax-cn": { [model]: { output_cost_per_image: 0.03 } } });
  const auth = await h.seedApiKey({ noLog: true, allowedConnections: [cnId] });
  await h.apiKeysDb.updateApiKeyPermissions(auth.id, {
    usageLimitEnabled: true,
    weeklyUsageLimitUsd: 1,
  });
  const image = { type: "image_generation.partial_succeeded", url };
  respond = () =>
    sse(
      { ...image, image_index: 1 },
      { type: "image_generation.partial_failed", image_index: 0, code: "1027" },
      { ...image, image_index: 3 }
    );
  const response = await post(
    { model: cn, prompt, n: 4, stream: true },
    "images/generations",
    auth.key
  );
  assert.match(await response.text(), /event: error\n/);
  assert.equal(requests.length, 1);
  const metadata = await h.apiKeysDb.getApiKeyMetadata(auth.key);
  assert.ok(metadata);
  assert.equal((await getApiKeyUsageLimitStatus(metadata)).weeklySpentUsd, 0.06);
});

async function h3ProxyFixture(t: TestContext) {
  const { resolveProxyForRequest } = await import("../../open-sse/utils/proxyFetch.ts");
  const names = ["HTTPS_PROXY", "ALL_PROXY", "NO_PROXY"].flatMap((k) => [k, k.toLowerCase()]);
  names.push("PROXY_FAIL_OPEN", "PROXY_AUTO_SELECT_ENABLED");
  const saved = names.map((name) => [name, process.env[name]] as const);
  t.after(() => {
    for (const [name, value] of saved) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });
  for (const name of names) delete process.env[name];
  process.env.PROXY_AUTO_SELECT_ENABLED = "false";

  const seen: Array<string | null> = [];
  respond = (request) => {
    seen.push(resolveProxyForRequest(request.url).proxyUrl);
    return success();
  };
  function send(operation: string, authKey: string, headers?: Record<string, string>) {
    const body =
      operation === "edits" ? { model: cn, prompt, image: reference } : { model: cn, prompt };
    return post(body, `images/${operation}`, authKey, headers);
  }
  return { seen, send };
}

test("H3 blocks a dead proxy pool before claiming or billing unless bypassed", async (t) => {
  const { createProxy, addProxyToScopePool, deleteProxyById } =
    await import("../../src/lib/db/proxies.ts");
  const { getProviderConnectionById, updateProviderConnection } =
    await import("../../src/lib/db/providers.ts");
  const { setBudget, checkBudget, deleteBudget } = await import("../../src/domain/costRules.ts");
  const { seen, send } = await h3ProxyFixture(t);
  const caller = await h.seedApiKey({ noLog: true, allowedConnections: [cnId] });
  setBudget(caller.id, { dailyLimitUsd: 1 });
  t.after(() => deleteBudget(caller.id));

  async function addMember(status: "dead" | "active") {
    const host = `${status}-relay.test`;
    const proxy = await createProxy({ name: host, type: "vercel", host, port: 443, status });
    assert.ok(proxy);
    t.after(async () => {
      await deleteProxyById(proxy.id, { force: true });
    });
    assert.ok(await addProxyToScopePool("account", cnId, proxy.id));
  }
  await addMember("dead");
  const headers = { "idempotency-key": randomUUID() };
  const claims = h3Claims();
  const before = receipts().length;
  for (const operation of ["generations", "edits"]) {
    const response = await send(operation, caller.key, headers);
    assert.equal(response.status, 502);
    assert.equal(response.headers.get("x-should-retry"), "false");
  }
  assert.equal(requests.length, 0);
  assert.deepEqual(h3Claims(), claims);
  assert.equal(receipts().length, before);
  assert.equal(checkBudget(caller.id).periodUsed, 0);

  process.env.PROXY_FAIL_OPEN = "true";
  assert.equal((await send("generations", caller.key, headers)).status, 200);
  delete process.env.PROXY_FAIL_OPEN;
  assert.equal(checkBudget(caller.id).periodUsed, 0.03);

  await addMember("active");
  assert.equal((await send("edits", caller.key)).status, 200);
  const connection = await getProviderConnectionById(cnId);
  assert.ok(connection);
  t.after(async () => {
    await updateProviderConnection(cnId, { proxyEnabled: connection.proxyEnabled });
  });
  await updateProviderConnection(cnId, { proxyEnabled: false });
  assert.equal((await send("generations", caller.key)).status, 200);
  assert.deepEqual(seen, [null, "https://active-relay.test", null]);
});

test("H3 re-check refuses a budget store failure before claiming or billing", async (t) => {
  const { upsertBudgetRule } = await import("../../src/lib/db/budgetRules.ts");
  const { sqliteBudgetCounterStore } = await import("../../src/lib/db/budgetCounters.ts");
  const caller = await h.seedApiKey({ noLog: true, allowedConnections: [cnId] });
  upsertBudgetRule(
    { scopeType: "key", scopeId: caller.id, kind: "per_member", period: "monthly", amountUsd: 10 },
    null
  );
  const previous = process.env.BUDGET_RULES_ERROR_POLICY;
  process.env.BUDGET_RULES_ERROR_POLICY = "fail_closed";
  t.after(() => {
    if (previous === undefined) delete process.env.BUDGET_RULES_ERROR_POLICY;
    else process.env.BUDGET_RULES_ERROR_POLICY = previous;
  });
  const read = sqliteBudgetCounterStore.read.bind(sqliteBudgetCounterStore);
  let reads = 0;
  t.mock.method(sqliteBudgetCounterStore, "read", (counter: Parameters<typeof read>[0]) => {
    if (counter.subjectId === caller.id && ++reads > 1) {
      throw new Error("synthetic private store detail");
    }
    return read(counter);
  });
  const claims = h3Claims();
  const receiptCount = receipts().length;
  const response = await post({ model: cn, prompt }, "images/generations", caller.key);
  assert.equal(reads, 2, "the route preflight passed and the H3 re-check failed");
  assert.equal(response.status, 503);
  const payload = await response.json();
  assert.equal(payload.error.code, "budget_unavailable");
  assert.doesNotMatch(payload.error.message, /private store detail/);
  assert.equal(requests.length, 0);
  assert.deepEqual(h3Claims(), claims);
  assert.equal(receipts().length, receiptCount);
});

test("a failed edit combo lookup cannot fall through to a paid H3 request", async (t) => {
  const { routingConfigRepositories } =
    await import("../../src/lib/db/repositories/routingConfigRepositories.ts");
  t.mock.method(routingConfigRepositories.combos, "findByName", async () => {
    throw new Error("private-lookup-error");
  });
  const response = await post({ model: cn, prompt, image: reference }, "images/edits");
  assert.equal(response.status, 500);
  assert.doesNotMatch(await response.text(), /private-lookup-error/);
  assert.equal(requests.length, 0);
});

test("an H3 edit combo cannot fall through to a billable OpenRouter target", async () => {
  const other = await h.seedConnection("openrouter");
  assert.ok(other);
  const auth = await h.seedApiKey({
    noLog: true,
    allowedConnections: [cnId, intlId, String(other.id)],
  });
  const backup = "openrouter/google/gemini-3.1-flash-image-preview";
  respond = () => Response.json({ data: [{ b64_json: png.toString("base64") }] });
  for (const [index, target] of [cn, fast].entries()) {
    const name = `unsafe-h3-edit-${index}`;
    await h.combosDb.createCombo({ name, strategy: "priority", models: [target, backup] });
    invalidateDbCache();
    const response = await post({ model: name, prompt, image: dataUri }, "images/edits", auth.key);
    assert.equal(response.status, 400);
    assert.match(await response.text(), /direct MiniMax H3/);
    assert.equal(requests.length, 0);
  }
});

test("a stored edit combo takes precedence over an H3 model for JSON and multipart images", async () => {
  const other = await h.seedConnection("openrouter");
  assert.ok(other);
  const auth = await h.seedApiKey({ noLog: true, allowedConnections: [intlId, String(other.id)] });
  await h.combosDb.createCombo({
    name: model,
    strategy: "priority",
    models: ["openrouter/google/gemini-3.1-flash-image-preview"],
  });
  const denied = await h.seedApiKey({ allowedCombos: ["other-combo"], allowedModels: [model] });
  invalidateDbCache();
  const refused = await post({ model, prompt, image: reference }, "images/edits", denied.key);
  assert.equal(refused.status, 403);
  assert.equal(requests.length, 0);
  respond = () => Response.json({ data: [{ b64_json: png.toString("base64") }] });
  const json = await post(
    { model, prompt, images: [{ image_url: dataUri }] },
    "images/edits",
    auth.key
  );
  assert.equal(json.status, 200);
  const body = new FormData();
  body.set("prompt", prompt);
  body.set("model", model);
  body.set("image", new Blob([new Uint8Array(png)], { type: "image/png" }), "image.png");
  const multipart = await edits.POST(
    new Request("http://localhost/v1/images/edits", {
      method: "POST",
      headers: { Authorization: `Bearer ${auth.key}` },
      body,
    })
  );
  assert.equal(multipart.status, 200);
  assert.equal(requests.length, 2);
  for (const request of requests) {
    assert.equal(new URL(request.url).hostname, "openrouter.ai");
    assert.ok((await request.text()).includes(png.toString("base64")));
  }
});

test("H3 generation and editing resolve the caller's proxy on a shared connection", async (t) => {
  const { createProxy } = await import("../../src/lib/db/proxies.ts");
  const { updateProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { seen, send } = await h3ProxyFixture(t);
  await h.settingsDb.updateSettings({ perKeyProxyEnabled: true });
  await updateProviderConnection(cnId, { proxyEnabled: true, perKeyProxyEnabled: true });
  t.after(async () => {
    await updateProviderConnection(cnId, { perKeyProxyEnabled: false });
    await h.settingsDb.updateSettings({ perKeyProxyEnabled: false });
  });
  for (const operation of ["generations", "edits"]) {
    const host = `${operation}-relay.test`;
    const proxy = await createProxy({ name: host, type: "vercel", host, port: 443 });
    assert.ok(proxy);
    const caller = await h.seedApiKey({ allowedConnections: [cnId] });
    await h.apiKeysDb.updateApiKeyPermissions(caller.id, { proxyId: proxy.id });
    assert.equal((await send(operation, caller.key)).status, 200);
  }
  assert.deepEqual(seen, ["https://generations-relay.test", "https://edits-relay.test"]);
});

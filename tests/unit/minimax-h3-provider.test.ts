import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";

import type {
  H3Failure,
  H3Stream,
} from "../../open-sse/handlers/imageGeneration/providers/minimaxH3.ts";
import { installOfflineCatalogNetwork } from "../_helpers/offlineCatalogNetwork.ts";
import "../_setup/isolateDataDir.ts";

const offline = installOfflineCatalogNetwork();
const { requestMinimaxH3 } =
  await import("../../open-sse/handlers/imageGeneration/providers/minimaxH3.ts");
const { isDirectFetchContext, runWithDirectFetchContext } =
  await import("../../open-sse/utils/proxyFetch.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

const apiKey = `fixture+${randomUUID()}/key`;
const accessToken = `fixture-${randomUUID()}`;
const model = "MiniMax-H3-Image";
const url = "https://assets.invalid/output.jpg?token=signed-value";
const reference = "https://assets.invalid/input.jpg";
const prompt = "一只橘猫";
const blocked = { error: { code: "1027", message: "output image failed content safety check" } };
const zeroUsage = {
  generated_images: 0,
  input_tokens: 0,
  output_tokens: 0,
  total_tokens: 0,
  input_tokens_details: { text_tokens: 0, image_tokens: 0 },
  output_tokens_details: { image_tokens: 0 },
};
const request = {
  provider: "minimax-cn",
  model,
  operation: "generations",
  credentials: { apiKey, accessToken },
  body: { prompt },
} as const;
const calls: { url: string; init: RequestInit; direct: boolean }[] = [];
let respond: () => Response | Promise<Response>;

test.beforeEach(() => {
  calls.length = 0;
  offline.activate();
  respond = () => Response.json({ data: [{ url }] });
  globalThis.fetch = async (input, init = {}) => {
    calls.push({ url: String(input), init, direct: isDirectFetchContext() });
    return respond();
  };
});

test.after(async () => {
  resetDbInstance();
  await offline.restore();
  assert.deepEqual(offline.unexpectedRequests, []);
});

function assertSafe(value: unknown) {
  const text = JSON.stringify(value);
  assert.doesNotMatch(text, /private-|untrusted\.invalid/);
  for (const secret of [apiKey, encodeURIComponent(apiKey), accessToken]) {
    assert.ok(!text.includes(secret));
  }
}

test("fixed CN and international hosts; only the caller selects the direct context", async () => {
  const credentials = {
    ...request.credentials,
    providerSpecificData: {
      baseUrl: "https://untrusted.invalid",
      customHeaders: { Cookie: apiKey },
    },
  };
  const body = {
    model: "ignore-this-model",
    prompt,
    size: "1536x864",
    n: 1,
    response_format: "url",
  };
  const cn = await requestMinimaxH3({ ...request, credentials, body });
  assert.ok("data" in cn);
  assert.deepEqual(cn.data.data, [{ url }]);
  assert.ok(Number.isSafeInteger(cn.data.created));
  const international = await runWithDirectFetchContext(() =>
    requestMinimaxH3({
      ...request,
      provider: "minimax",
      credentials: { accessToken },
      model: `${model}-Highspeed`,
    })
  );
  assert.ok("data" in international);
  assert.deepEqual(
    calls.map(({ url, direct }) => [url, direct]),
    [
      ["https://api.minimax.cn/v1/images/generations", false],
      ["https://api.minimax.io/v1/images/generations", true],
    ]
  );
  assert.deepEqual(JSON.parse(String(calls[0].init.body)), { ...body, model });
  assert.deepEqual(JSON.parse(String(calls[1].init.body)), { model: `${model}-Highspeed`, prompt });
  for (const [i, { init }] of calls.entries()) {
    assert.equal(init.method, "POST");
    assert.equal(init.cache, "no-store");
    assert.equal(init.redirect, "manual");
    assert.ok(init.signal instanceof AbortSignal);
    assert.deepEqual(Object.fromEntries(new Headers(init.headers)), {
      authorization: `Bearer ${i === 0 ? apiKey : accessToken}`,
      "content-type": "application/json",
    });
  }
});

test("beforeSubmit runs synchronously once after validation and can deny the sole fetch", async () => {
  const order: string[] = [];
  const denied: H3Failure = { success: false, status: 409, error: "Duplicate image request" };
  const beforeSubmit = () => {
    order.push("reserve");
    return denied;
  };
  for (const override of [
    { body: { prompt: " " } },
    { credentials: {} },
    { credentials: { apiKey: "line\nbreak" } },
    { provider: "minimax.invalid" },
    { model: "image-01" },
    { signal: AbortSignal.abort(new Error("private-reason")) },
  ]) {
    const result = await requestMinimaxH3({ ...request, ...override, beforeSubmit });
    assert.equal(result.success, false);
    assertSafe(result);
  }
  assert.equal(order.length, 0);
  assert.equal(await requestMinimaxH3({ ...request, beforeSubmit }), denied);
  assert.deepEqual(order, ["reserve"]);
  assert.equal(calls.length, 0);
  respond = () => {
    order.push("fetch");
    return Response.json({ data: [{ url }] });
  };
  const pending = requestMinimaxH3({
    ...request,
    beforeSubmit: () => {
      order.push("allow");
      return null;
    },
  });
  assert.deepEqual(order, ["reserve", "allow", "fetch"]);
  assert.equal((await pending).success, true);
  assert.equal(calls.length, 1);
});

test("batch edit preserves positions, safe item errors and measured usage without downloading references", async () => {
  const usage = {
    generated_images: 2,
    input_tokens: 340,
    output_tokens: 120,
    total_tokens: 460,
    cost_usd: 0.25,
    input_tokens_details: { text_tokens: 240, image_tokens: 100 },
    output_tokens_details: { image_tokens: 120 },
  };
  const first = { url, size: "5440x3072", revised_prompt: "橘猫在阳光下" };
  const second = { url: "https://assets.invalid/second.jpg" };
  respond = () =>
    Response.json({
      created: 1234,
      output_format: "jpeg",
      request_id: "request-1",
      debug: apiKey,
      data: [
        { ...first, b64_json: "private-content", internal: accessToken },
        { url, error: { code: 1027, message: "private-failure" } },
        { ...second, revised_prompt: accessToken, size: "private-size" },
      ],
      usage: {
        ...usage,
        secret: apiKey,
        input_tokens_details: { ...usage.input_tokens_details, cached_tokens: 12, debug: apiKey },
        output_tokens_details: {
          ...usage.output_tokens_details,
          text_tokens: 8,
          debug: "private-debug",
        },
      },
    });
  const body = { n: 3, prompt, images: [{ image_url: reference }] };
  const result = await requestMinimaxH3({ ...request, operation: "edits", body });
  assert.deepEqual(result, {
    success: true,
    data: {
      created: 1234,
      output_format: "jpeg",
      request_id: "request-1",
      data: [first, blocked, second],
      usage,
    },
    usage,
  });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.minimax.cn/v1/images/edits");
  assert.deepEqual(JSON.parse(String(calls[0].init.body)), { ...body, model });
});

test("multipart edit lets fetch set the boundary and only returns the native Base64 image", async () => {
  // PNG signature + IHDR with 128 x 128 dimensions.
  const bytes = Buffer.from("89504e470d0a1a0a0000000d494844520000008000000080", "hex");
  respond = () =>
    Response.json({
      base_resp: { status_code: 0 },
      data: [{ url, b64_json: "AQID" }],
      usage: { input_tokens: -1, output_tokens: "2", total_tokens: 3.5, cost_usd: -2 },
    });
  const result = await requestMinimaxH3({
    ...request,
    provider: "minimax",
    operation: "edits",
    body: { prompt, response_format: "b64_json" },
    files: [{ bytes, mime: "image/png" }],
  });
  assert.ok("data" in result);
  assert.deepEqual(result.data.data, [{ b64_json: "AQID" }]);
  assert.equal(result.usage, undefined);
  assert.equal(calls[0].url, "https://api.minimax.io/v1/images/edits");
  const { init } = calls[0];
  assert.ok(init.body instanceof FormData);
  assert.equal(init.body.get("model"), model);
  assert.ok(init.body.get("image[]") instanceof Blob);
  assert.equal(new Headers(init.headers).get("content-type"), null);
});

test("generation keeps Base64 positions and revised prompts; an error overrides any image in its slot", async () => {
  respond = () =>
    Response.json({
      data: [
        { b64_json: "BAUG", error: { code: "1027", message: apiKey } },
        { b64_json: "AQID", revised_prompt: prompt },
        { error: { code: 1000, message: `private-message ${accessToken}` } },
      ],
      usage: { generated_images: 3, input_tokens: 25 },
    });
  const result = await requestMinimaxH3({
    ...request,
    body: { n: 3, prompt, response_format: "b64_json" },
  });
  assert.ok("data" in result);
  assert.deepEqual(result.data.data, [
    blocked,
    { b64_json: "AQID", revised_prompt: prompt },
    { error: { code: "1000", message: "image generation failed" } },
  ]);
  assert.deepEqual(result.usage, { input_tokens: 25 });
  assertSafe(result);
  assert.equal(calls.length, 1);
});

test("all-failed JSON keeps the HTTP envelope and every failure without forwarding upstream diagnostics", async () => {
  for (const [status, type, codes, primary] of [
    [422, "unprocessable_entity_error", ["1026", "1027"], "1027"],
    [402, "insufficient_balance_error", ["1008", "1008"], "1008"],
    [500, "server_error", ["1027", "1000"], "1000"],
  ] as const) {
    const payload = {
      type: "error",
      error: { type, http_code: String(status), message: `private-detail ${apiKey} (${primary})` },
      created: 1792308678,
      request_id: "021792308678142a2c883cf675b9804d",
      data: codes.map((code) => ({
        url,
        error: { code, message: "private-content", accessToken },
      })),
      usage: { ...zeroUsage, debug: apiKey },
      debug: apiKey,
    };
    respond = () => Response.json(payload, { status });
    const result = await requestMinimaxH3({ ...request, body: { prompt, n: 2 } });
    assert.equal(result.success, false);
    assert.equal(result.status, status);
    assert.equal(result.code, primary);
    assert.equal(result.body?.type, "error");
    assert.deepEqual(result.body?.error, {
      type,
      http_code: String(status),
      message: result.error,
    });
    assert.ok(result.error.endsWith(`(${primary})`));
    assert.equal(result.body?.created, payload.created);
    assert.deepEqual(
      result.body?.data?.map(({ error }) => error.code),
      codes
    );
    assert.equal(result.body?.request_id, payload.request_id);
    assert.deepEqual(result.body?.usage, zeroUsage);
    assert.ok(!JSON.stringify(result).includes(url));
    assertSafe(result);
  }
  assert.equal(calls.length, 3);
});

test("invalid images, duplicate single images and reflected credentials cannot count as success", async () => {
  const unsafe = [
    "http://assets.invalid/image",
    "data:image/png;base64,AQID",
    "https://u:p@assets.invalid/",
    "https://127.0.0.1/",
    "https://localhost/",
    "https://[::ffff:127.0.0.1]/",
    `https://${Array(5).fill("x".repeat(52)).join(".")}/`,
    "https://assets.invalid/\ud800",
    "https://assets.invalid/\nextra",
    `https://assets.invalid/${apiKey}`,
    `https://assets.invalid/${encodeURIComponent(apiKey)}`,
    `https://assets.invalid/${accessToken}`,
    `https://assets.invalid/${"a".repeat(4096)}`,
  ];
  for (const data of [[], [null], [{ url }, { url }], ...unsafe.map((url) => [{ url }])]) {
    respond = () => Response.json({ data });
    const result = await requestMinimaxH3(request);
    assert.equal(result.success, false);
    assertSafe(result);
  }
  for (const b64_json of [
    "",
    "AQI",
    "AQ I",
    "AQ=I",
    "AB==",
    Buffer.from(`secret: ${apiKey}`).toString("base64"),
    // The credential straddles a 1 MiB window in the encoded image.
    Buffer.concat([Buffer.alloc(768 * 1024 - 6), Buffer.from(apiKey)]).toString("base64"),
    "private-content",
    "data:image/png;base64,AQID",
  ]) {
    respond = () => Response.json({ data: [{ url, b64_json }] });
    const result = await requestMinimaxH3({
      ...request,
      body: { prompt, response_format: "b64_json" },
    });
    assert.equal(result.success, false);
    assertSafe(result);
  }
});

test("Base64 accepts large responses within the H3 cap and honors an explicit smaller byte limit", async (t) => {
  const saved = process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES;
  t.after(() => {
    if (saved === undefined) delete process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES;
    else process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES = saved;
  });
  delete process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES;
  const input = {
    ...request,
    body: { prompt, size: "5000x4000", output_format: "png", response_format: "b64_json" },
  };
  // Exercise admission using Content-Length, without allocating a large fixture in every CI run.
  const fixture = (size: number) =>
    Response.json(
      { data: [{ b64_json: "AQID" }] },
      { headers: { "content-length": String(size) } }
    );
  respond = () => fixture(80 * 1024 * 1024);
  assert.equal((await requestMinimaxH3(input)).success, true);
  respond = () => fixture(128 * 1024 * 1024 + 1);
  const oversize = await requestMinimaxH3(input);
  assert.equal(oversize.success, false);
  assert.equal(oversize.submissionState, "ambiguous");
  process.env.OMNIROUTE_MAX_NONSTREAMING_RESPONSE_BYTES = "16";
  respond = () => Response.json({ data: [{ b64_json: "AQID" }] });
  const limited = await requestMinimaxH3(input);
  assert.equal(limited.success, false);
  assert.equal(limited.submissionState, "ambiguous");
  assert.equal(calls.length, 3);
});

test("HTTPS scheme case and escaped characters in signed image URLs are preserved", async () => {
  const signed = "HTTPS://assets.invalid/image?signature=a%2Bb%2Fc%3D&expires=123";
  respond = () => Response.json({ data: [{ url: signed }] });
  const result = await requestMinimaxH3(request);
  assert.ok("data" in result);
  assert.deepEqual(result.data.data, [{ url: signed }]);
  assert.equal(calls.length, 1);
});

test("HTTP, envelope and per-item errors preserve only safe codes, including trailing plan codes", async () => {
  const message = `private-provider-failure ${apiKey}`;
  const cases: [number, unknown, number, string | undefined][] = [
    [429, { error: { type: "rate_limit_error", message: `${message} (2056)` } }, 429, "2056"],
    [429, { error: { code: "insufficient_quota", message: `${message} (2067)` } }, 429, "2067"],
    [402, { error: { message: `${message} (2067)  ` } }, 402, "2067"],
    [402, { error: { message: `${message} （2068）` } }, 402, "2068"],
    [403, { error: { code: 2056, message } }, 403, "2056"],
    [200, { base_resp: { status_code: "2056", status_msg: message } }, 429, "2056"],
    [200, { base_resp: { status_code: 1000, status_msg: `${message} (2068)` } }, 402, "2068"],
    [200, { data: [{ url }, { error: { code: "2056", message } }] }, 429, "2056"],
    [
      200,
      { data: [{ url, error: { code: "insufficient_quota", message } }] },
      429,
      "quota_exceeded",
    ],
    [200, { data: [{ error: { message: `${message} (1027)` } }] }, 422, "1027"],
    [200, { error: { code: apiKey, message }, data: [{ url }] }, 502, undefined],
    [503, { data: [{ url }] }, 503, undefined],
  ];
  for (const [http, payload, status, code] of cases) {
    respond = () => Response.json(payload, { status: http });
    const result = await requestMinimaxH3(request);
    assert.equal(result.success, false);
    assert.equal(result.status, status);
    assert.equal(result.code, code);
    assertSafe(result);
  }
  assert.equal(calls.length, cases.length);
});

test("redirects and oversized bodies are cancelled, malformed responses never escape", async () => {
  let cancelled = 0;
  const body = () =>
    new ReadableStream<Uint8Array>({
      cancel() {
        cancelled++;
      },
    });
  const followed = new Response(body());
  Object.defineProperty(followed, "redirected", { value: true });
  const cases = [
    new Response(body(), { status: 307, headers: { Location: "https://untrusted.invalid/" } }),
    followed,
    new Response(body(), { headers: { "content-length": "999999999" } }),
    new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(new Uint8Array(2 * 1024 * 1024 + 1));
        },
        cancel() {
          cancelled++;
        },
      })
    ),
    new Response("private-malformed"),
  ];
  for (const response of cases) {
    respond = () => response;
    const result = await requestMinimaxH3(request);
    assert.equal(result.success, false);
    assertSafe(result);
  }
  assert.equal(calls.length, cases.length);
  assert.equal(cancelled, 4);
});

test("HTTP timeouts, a disconnected socket and cancellation during a JSON read are never replayed", async () => {
  for (const status of [408, 504]) {
    respond = () => new Response("private-timeout", { status });
    const failure = await requestMinimaxH3(request);
    assert.equal(failure.success, false);
    assert.equal(failure.status, status);
    assert.equal(failure.submissionState, "ambiguous");
  }
  respond = () => {
    throw new Error(`private-network ${apiKey}`);
  };
  const failure = await requestMinimaxH3(request);
  assert.equal(failure.success, false);
  assert.equal(failure.submissionState, "ambiguous");
  assertSafe(failure);
  const reading = Promise.withResolvers<void>();
  const controller = new AbortController();
  let cancelled = false;
  respond = () =>
    new Response(
      new ReadableStream(
        {
          pull() {
            reading.resolve();
          },
          cancel() {
            cancelled = true;
          },
        },
        { highWaterMark: 0 }
      )
    );
  const pending = requestMinimaxH3({ ...request, signal: controller.signal });
  await reading.promise;
  controller.abort(new Error(`private-cancel ${apiKey}`));
  const aborted = await pending;
  assert.equal(aborted.success, false);
  assert.equal(aborted.status, 499);
  assert.equal(aborted.submissionState, "ambiguous");
  assertSafe(aborted);
  assert.equal(calls.length, 4);
  assert.equal(calls[3].init.signal?.aborted, true);
  assert.equal(cancelled, true);
});

test("the 610-second deadline bounds a fetch that ignores cancellation", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  respond = () => new Promise<Response>(() => {});
  const pending = requestMinimaxH3(request);
  t.mock.timers.tick(609_999);
  assert.equal(calls[0].init.signal?.aborted, false);
  t.mock.timers.tick(1);
  const failure = await pending;
  assert.equal(failure.success, false);
  assert.equal(failure.status, 504);
  assert.equal(failure.submissionState, "ambiguous");
  assert.equal(calls[0].init.signal?.aborted, true);
  assert.equal(calls.length, 1);
});

test("a response arriving after caller cancellation gets closed without another submission", async () => {
  const controller = new AbortController();
  const late = Promise.withResolvers<Response>();
  const cancelled = Promise.withResolvers<void>();
  respond = () => late.promise;
  const pending = requestMinimaxH3({ ...request, signal: controller.signal });
  controller.abort();
  const failure = await pending;
  assert.equal(failure.success, false);
  assert.equal(failure.submissionState, "ambiguous");
  late.resolve(
    new Response(
      new ReadableStream({
        cancel() {
          cancelled.resolve();
        },
      })
    )
  );
  await cancelled.promise;
  assert.equal(calls.length, 1);
});

const streamHeaders = { "content-type": "text/event-stream; charset=utf-8" };
const partial = { type: "image_generation.partial_succeeded", created: 10, image_index: 0, url };
const completed = { type: "image_generation.completed", created: 20 };

function wire(item: { type: string; [key: string]: unknown }) {
  return `event: ${item.type}\r\ndata: ${JSON.stringify(item)}\r\n\r\n`;
}

async function openStream(
  n = 1,
  signal?: AbortSignal,
  operation: "generations" | "edits" = "generations"
): Promise<H3Stream> {
  const body = { prompt, stream: true, n, ...(operation === "edits" && { image: reference }) };
  const result = await requestMinimaxH3({ ...request, operation, body, signal });
  assert.ok("stream" in result);
  return result;
}

function chunkedUpstream() {
  let upstream!: ReadableStreamDefaultController<Uint8Array>;
  let cancels = 0;
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      upstream = controller;
    },
    cancel() {
      cancels++;
    },
  });
  respond = () => new Response(source, { headers: streamHeaders });
  return {
    write(text: string) {
      // Split CRLF, JSON syntax and multibyte text across actual stream reads.
      for (const byte of new TextEncoder().encode(text)) upstream.enqueue(Uint8Array.of(byte));
    },
    disconnect() {
      upstream.error(new Error(`private-disconnect ${apiKey}`));
    },
    get cancelled() {
      return cancels;
    },
  };
}

async function readFrame(reader: ReadableStreamDefaultReader<Uint8Array>) {
  const { value, done } = await reader.read();
  assert.equal(done, false);
  const text = new TextDecoder().decode(value);
  assertSafe(text);
  const [name, line, ...tail] = text.split("\n");
  assert.deepEqual(tail, ["", ""]);
  assert.match(line, /^data: /);
  const item = JSON.parse(line.slice(6));
  assert.equal(name, `event: ${item.type}`);
  return item;
}

test("chunked SSE emits native partials immediately, then settles all positions in image order", async () => {
  const upstream = chunkedUpstream();
  const stream = await openStream(3);
  let settled = false;
  void stream.done.then(() => {
    settled = true;
  });
  const reader = stream.stream.getReader();
  const last = {
    ...partial,
    image_index: 2,
    url: "https://assets.invalid/2.png",
    revised_prompt: prompt,
    output_format: "png",
    size: "1024x1024",
  };
  upstream.write(
    `: private-comment\r\nid: ${apiKey}\r\n${wire({ ...last, b64_json: "private-b64", debug: apiKey, model: accessToken })}`
  );
  assert.deepEqual(await readFrame(reader), { ...last, model });
  assert.equal(settled, false);
  upstream.write(
    wire({
      type: "image_generation.partial_failed",
      created: 12,
      image_index: 1,
      code: "1027",
      message: `private-failure ${apiKey}`,
      url,
      debug: "private-debug",
    })
  );
  const failure = await readFrame(reader);
  assert.equal(failure.type, "image_generation.partial_failed");
  assert.equal(failure.code, "1027");
  assert.equal(failure.message, blocked.error.message);
  assert.equal(failure.image_index, 1);
  assert.equal(failure.url, undefined);
  assert.equal(settled, false);
  upstream.write(wire({ ...partial, revised_prompt: apiKey }));
  assert.deepEqual(await readFrame(reader), { ...partial, model });
  assert.equal(settled, false);
  const usage = {
    generated_images: 2,
    input_tokens: 234,
    cost_usd: 0.5,
    output_tokens_details: { image_tokens: 10 },
  };
  upstream.write(
    wire({
      ...completed,
      request_id: "req-123",
      debug: "private-debug",
      data: [{ url }],
      usage: { ...usage, apiKey, output_tokens_details: { image_tokens: 10, other: accessToken } },
    })
  );
  assert.deepEqual(await readFrame(reader), { ...completed, request_id: "req-123", model, usage });
  assert.equal((await reader.read()).done, true);
  assert.deepEqual(await stream.done, {
    success: true,
    usage,
    data: {
      created: 20,
      usage,
      request_id: "req-123",
      output_format: "png",
      data: [{ url }, blocked, { url: last.url, revised_prompt: prompt, size: last.size }],
    },
  });
  assert.equal(upstream.cancelled, 1);
  assert.equal(calls.length, 1);
});

test("SSE accepts a final bare CR delimiter and ignores fields after completion", async () => {
  const body = (wire(partial) + wire(completed)).replaceAll("\r\n", "\r");
  for (const tail of ["", "unknown: trailing\r\r"]) {
    respond = () => new Response(body + tail, { headers: streamHeaders });
    const stream = await openStream();
    assert.equal((await stream.done).success, true);
    assert.doesNotMatch(await new Response(stream.stream).text(), /trailing/);
  }
});

test("edit SSE preserves its event family and settles without waiting for a downstream read", async () => {
  const edit = { ...partial, type: "image_edit.partial_succeeded" };
  const end = { ...completed, type: "image_edit.completed" };
  const event = wire(edit).replace(',"created"', ',\r\ndata: "created"');
  respond = () =>
    new Response(`: keepalive\r\n\r\n${event}${wire(end)}`, { headers: streamHeaders });
  const stream = await openStream(1, undefined, "edits");
  assert.deepEqual(await stream.done, { success: true, data: { created: 20, data: [{ url }] } });
  const reader = stream.stream.getReader();
  assert.equal(new TextDecoder().decode((await reader.read()).value), ": keepalive\n\n");
  assert.deepEqual(await readFrame(reader), { ...edit, model });
  assert.deepEqual(await readFrame(reader), { ...end, model });
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://api.minimax.cn/v1/images/edits");
});

test("streaming HTTP rejection stays JSON; native SSE error ends the stream with a safe plan code", async () => {
  const error = {
    type: "private-type",
    http_code: "402",
    message: `private-error ${apiKey} (2067)`,
  };
  respond = () => Response.json({ error }, { status: 402 });
  const result = await requestMinimaxH3({ ...request, body: { prompt, stream: true } });
  assert.equal(result.success, false);
  assert.equal(result.code, "2067");
  assertSafe(result);
  respond = () =>
    new Response(
      wire({
        type: "error",
        error,
        request_id: accessToken,
        usage: { generated_images: 0, input_tokens: 0, debug: "private-debug" },
      }),
      { headers: streamHeaders }
    );
  const stream = await openStream();
  const failure = await stream.done;
  assert.equal(failure.success, false);
  assert.equal(failure.code, "2067");
  assert.equal(failure.status, 402);
  assertSafe(failure);
  const reader = stream.stream.getReader();
  assert.deepEqual(await readFrame(reader), {
    type: "error",
    error: { type: "insufficient_balance_error", http_code: "402", message: failure.error },
    usage: { generated_images: 0, input_tokens: 0 },
  });
  assert.equal((await reader.read()).done, true);
  assert.equal(calls.length, 2);
});

test("an error after all partials fail retains the subscription code and omits provider details", async () => {
  const denied = wire({
    type: "image_generation.partial_failed",
    image_index: 0,
    code: 2056,
    message: "private-plan",
  });
  const terminal = wire({
    type: "error",
    error: { http_code: "429", message: `private-error ${apiKey}` },
    request_id: "request-5",
    usage: zeroUsage,
    data: [{ url }],
    created: 123,
  });
  respond = () => new Response(denied + terminal, { headers: streamHeaders });
  const stream = await openStream();
  const result = await stream.done;
  assert.equal(result.success, false);
  assert.equal(result.code, "2056");
  assert.deepEqual(result.body, {
    type: "error",
    error: { type: "rate_limit_error", http_code: "429", message: result.error },
    request_id: "request-5",
    usage: zeroUsage,
  });
  const text = await new Response(stream.stream).text();
  assertSafe([result, text]);
  assert.match(text, /event: image_generation\.partial_failed/);
  assert.match(text, /event: error/);
  assert.doesNotMatch(text, /completed/);
});

test("JSON and SSE errors discard contradictory charges and unsafe trace IDs", async () => {
  const error = {
    type: "error",
    error: { http_code: "422", message: "private-diagnostic (1027)" },
    request_id: accessToken,
    usage: {
      generated_images: 0,
      input_tokens: 0,
      output_tokens: 42,
      total_tokens: 42,
      cost_usd: 9,
      input_tokens_details: { text_tokens: 0, image_tokens: 0 },
      output_tokens_details: { image_tokens: 42 },
    },
  };
  const expected = {
    generated_images: 0,
    input_tokens: 0,
    input_tokens_details: { text_tokens: 0, image_tokens: 0 },
  };
  respond = () => Response.json({ ...error, created: 10, data: [blocked] }, { status: 422 });
  const json = await requestMinimaxH3(request);
  assert.equal(json.success, false);
  assert.deepEqual(json.body?.usage, expected);
  assertSafe(json);
  respond = () => new Response(wire(error), { headers: streamHeaders });
  const stream = await openStream();
  const failure = await stream.done;
  assert.equal(failure.success, false);
  assert.deepEqual(failure.body?.usage, expected);
  assert.deepEqual(await readFrame(stream.stream.getReader()), failure.body);
  assertSafe(failure);
  assert.equal(calls.length, 2);
});

test("missing terminal, malformed, duplicate, unsafe and incomplete SSE cannot settle as success", async () => {
  const cases = [
    wire(partial),
    wire(completed),
    wire(partial) + wire(completed).trimEnd(),
    wire(partial) + wire(partial) + wire(completed),
    wire({ ...partial, image_index: 1 }) + wire(completed),
    wire({ ...partial, url: `https://assets.invalid/${apiKey}` }) + wire(completed),
    wire({ ...partial, type: "image_edit.partial_succeeded" }) + wire(completed),
    `event: error\ndata: ${JSON.stringify(partial)}\n\n${wire(completed)}`,
    `data: private-malformed\n\n`,
    `retry: invalid\n${wire(partial)}${wire(completed)}`,
    `unknown: private\n${wire(partial)}${wire(completed)}`,
    `: ${"x".repeat(256 * 1024)}\n\n${wire(partial)}${wire(completed)}`,
    `data: ${"x".repeat(256 * 1024 + 1)}`,
    `: ${"x".repeat(4 * 1024 * 1024)}`,
  ];
  for (const body of cases) {
    respond = () => new Response(body, { headers: streamHeaders });
    const stream = await openStream();
    const failure = await stream.done;
    assert.equal(failure.success, false);
    assert.equal(failure.submissionState, "ambiguous");
    const text = await new Response(stream.stream).text();
    assertSafe([failure, text]);
    assert.match(text, /event: error\n/);
    assert.doesNotMatch(text, /event: image_generation\.completed/);
  }
  respond = () => new Response(wire(partial) + wire(completed), { headers: streamHeaders });
  assert.equal((await (await openStream(2)).done).success, false);
  assert.equal(calls.length, cases.length + 1);
});

test("a socket error after a successful partial settles once with no raw error or second POST", async () => {
  const upstream = chunkedUpstream();
  const stream = await openStream();
  const reader = stream.stream.getReader();
  upstream.write(wire(partial));
  assert.deepEqual(await readFrame(reader), { ...partial, model });
  upstream.disconnect();
  const failure = await stream.done;
  assert.equal(failure.success, false);
  assert.equal(failure.submissionState, "ambiguous");
  assertSafe(failure);
  assert.equal((await readFrame(reader)).type, "error");
  assert.equal((await reader.read()).done, true);
  assert.equal(calls.length, 1);
});

test("cancelling either side of SSE aborts the one pending request and resolves done", async () => {
  for (const downstream of [true, false]) {
    const upstream = chunkedUpstream();
    const controller = new AbortController();
    const stream = await openStream(1, controller.signal);
    const reader = stream.stream.getReader();
    upstream.write(wire(partial));
    assert.deepEqual(await readFrame(reader), { ...partial, model });
    if (downstream) await reader.cancel(new Error("private-reader"));
    else controller.abort(new Error("private-client"));
    const failure = await stream.done;
    assert.equal(failure.success, false);
    assert.equal(failure.status, 499);
    assert.equal(failure.submissionState, "ambiguous");
    assertSafe(failure);
    assert.equal(calls.at(-1)?.init.signal?.aborted, true);
    assert.equal(upstream.cancelled, 1);
    if (!downstream) assert.equal((await readFrame(reader)).type, "error");
    assert.equal((await reader.read()).done, true);
  }
  assert.equal(calls.length, 2);
});

test("the same 610-second deadline remains armed through the last SSE event", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const upstream = chunkedUpstream();
  const stream = await openStream();
  t.mock.timers.tick(610_000);
  const failure = await stream.done;
  assert.equal(failure.success, false);
  assert.equal(failure.status, 504);
  assert.equal(failure.submissionState, "ambiguous");
  assert.equal(upstream.cancelled, 1);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].init.signal?.aborted, true);
});

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ag-edit-opts-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET ||= "ag-edit-opts-test-key-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const combosDb = await import("../../src/lib/db/combos.ts");
const { closeCallLogSaves, waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { POST: editPOST } = await import("../../src/app/api/v1/images/edits/route.ts");
const { POST: genPOST } = await import("../../src/app/api/v1/images/generations/route.ts");

const AG_URL = "https://daily-cloudcode-pa.googleapis.com/v1internal:generateContent";
const OPENAI_EDIT_URL = "https://api.openai.com/v1/images/edits";
const AG_MODEL = "antigravity/gemini-3.1-flash-image";
const OPENAI_MODEL = "openai/gpt-image-2.6-flare";
const PNG_BYTES = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 11, 22, 33]);
const JPEG_BYTES = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 44, 55, 66]);
const MASK_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=",
  "base64"
);

interface CapturedPart {
  text?: string;
  inlineData?: { mimeType?: string; data?: string };
}

interface CapturedAntigravityPayload {
  project?: string;
  request?: {
    contents?: Array<{ parts?: CapturedPart[] }>;
    generationConfig?: {
      candidateCount?: number;
      imageConfig?: {
        aspectRatio?: string;
        imageSize?: string;
      };
    };
  };
}

interface UpstreamCall {
  url: string;
  auth: string | null;
  signal: AbortSignal | null | undefined;
  bodyText: string;
}

function dataUrl(bytes: Buffer, mime = "image/png"): string {
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

function antigravityOkResponse() {
  return new Response(
    JSON.stringify({
      response: {
        candidates: [
          {
            content: {
              parts: [{ inlineData: { mimeType: "image/png", data: "ZWRpdGVk" } }],
            },
          },
        ],
      },
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );
}

function seedAntigravityConnection(overrides: Record<string, unknown> = {}) {
  return providersDb.createProviderConnection({
    provider: "antigravity",
    authType: "oauth",
    name: "ag-edit-opts-conn",
    accessToken: "ag-oauth-token",
    expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
    projectId: "ag-project-1",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
    ...overrides,
  });
}

function seedOpenAIConnection(overrides: Record<string, unknown> = {}) {
  return providersDb.createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "openai-edit-opts-conn",
    apiKey: "openai-fixture-key",
    isActive: true,
    testStatus: "active",
    ...overrides,
  });
}

function mockUpstream(
  t: TestContext,
  handler?: (url: string, init: RequestInit) => Response | Promise<Response>
) {
  const calls: UpstreamCall[] = [];
  t.mock.method(
    globalThis,
    "fetch",
    async (input: URL | string | Request, init: RequestInit = {}) => {
      const url = String(input);
      const bodyText =
        typeof init.body === "string"
          ? init.body
          : Buffer.isBuffer(init.body)
            ? init.body.toString("utf8")
            : "";
      calls.push({
        url,
        auth: new Headers(init.headers).get("authorization"),
        signal: init.signal,
        bodyText,
      });
      if (handler) return handler(url, init);
      return antigravityOkResponse();
    }
  );
  return calls;
}

function agCalls(calls: UpstreamCall[]): Array<{
  auth: string | null;
  signal: AbortSignal | null | undefined;
  payload: CapturedAntigravityPayload;
}> {
  return calls
    .filter((call) => call.url === AG_URL)
    .map((call) => ({
      auth: call.auth,
      signal: call.signal,
      payload: JSON.parse(call.bodyText) as CapturedAntigravityPayload,
    }));
}

function makeEditRequest(
  body: FormData | Record<string, unknown>,
  clientKey?: string,
  signal?: AbortSignal
) {
  const headers = new Headers();
  if (clientKey) headers.set("authorization", `Bearer ${clientKey}`);
  if (!(body instanceof FormData)) headers.set("content-type", "application/json");
  return new Request("http://localhost/api/v1/images/edits", {
    method: "POST",
    headers,
    body: body instanceof FormData ? body : JSON.stringify(body),
    ...(signal ? { signal } : {}),
  });
}

function makeGenRequest(body: Record<string, unknown>) {
  return new Request("http://localhost/api/v1/images/generations", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

test.afterEach(async () => {
  await waitForCallLogSaves();
});

test.after(async () => {
  apiKeysDb.resetApiKeyState();
  await closeCallLogSaves();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("JSON Antigravity edit preserves aspect_ratio, image_size, and exact reference order", async (t) => {
  await seedAntigravityConnection();
  const calls = mockUpstream(t);

  const response = await editPOST(
    makeEditRequest({
      model: AG_MODEL,
      prompt: "turn into watercolor poster",
      image: [dataUrl(PNG_BYTES, "image/png"), dataUrl(JPEG_BYTES, "image/jpeg")],
      aspect_ratio: "3:4",
      image_size: "2K",
    })
  );

  assert.equal(response.status, 200);
  const upstream = agCalls(calls);
  assert.equal(upstream.length, 1);
  assert.deepEqual(upstream[0].payload.request?.generationConfig?.imageConfig, {
    aspectRatio: "3:4",
    imageSize: "2K",
  });
  const parts = upstream[0].payload.request?.contents?.[0]?.parts ?? [];
  assert.equal(parts.length, 3);
  assert.equal(parts[0]?.inlineData?.mimeType, "image/png");
  assert.equal(parts[0]?.inlineData?.data, PNG_BYTES.toString("base64"));
  assert.equal(parts[1]?.inlineData?.mimeType, "image/jpeg");
  assert.equal(parts[1]?.inlineData?.data, JPEG_BYTES.toString("base64"));
});

test("Multipart Antigravity edit forwards aspect_ratio, image_size, and multi-ref bytes", async (t) => {
  await seedAntigravityConnection();
  const calls = mockUpstream(t);

  const form = new FormData();
  form.set("model", AG_MODEL);
  form.set("prompt", "relight scene");
  form.set("aspect_ratio", "3:4");
  form.set("image_size", "2K");
  form.set("image", new File([PNG_BYTES], "ref1.png", { type: "image/png" }));
  form.append("image[]", new File([JPEG_BYTES], "ref2.jpg", { type: "image/jpeg" }));

  const response = await editPOST(makeEditRequest(form));
  assert.equal(response.status, 200);

  const upstream = agCalls(calls);
  assert.equal(upstream.length, 1);
  assert.deepEqual(upstream[0].payload.request?.generationConfig?.imageConfig, {
    aspectRatio: "3:4",
    imageSize: "2K",
  });
  const parts = upstream[0].payload.request?.contents?.[0]?.parts ?? [];
  assert.equal(parts.length, 3);
  assert.equal(parts[0]?.inlineData?.data, PNG_BYTES.toString("base64"));
  assert.equal(parts[1]?.inlineData?.data, JPEG_BYTES.toString("base64"));
});

test("Absent aspect_ratio and image_size fall back to size without injecting imageSize", async (t) => {
  await seedAntigravityConnection();
  const calls = mockUpstream(t);

  const response = await editPOST(
    makeEditRequest({
      model: AG_MODEL,
      prompt: "portrait crop",
      image: dataUrl(PNG_BYTES),
      size: "1024x1792",
    })
  );

  assert.equal(response.status, 200);
  const upstream = agCalls(calls);
  assert.equal(upstream.length, 1);
  assert.deepEqual(upstream[0].payload.request?.generationConfig?.imageConfig, {
    aspectRatio: "9:16",
  });
});

test("Explicit aspect_ratio overrides size, invalid aspect_ratio falls back to size, and image_size matches generation normalization", async (t) => {
  await seedAntigravityConnection();
  const calls = mockUpstream(t);

  const resOverride = await editPOST(
    makeEditRequest({
      model: AG_MODEL,
      prompt: "override size",
      image: dataUrl(PNG_BYTES),
      size: "1024x1024",
      aspect_ratio: "3:4",
      image_size: "2k",
    })
  );
  assert.equal(resOverride.status, 200);

  const resInvalid = await editPOST(
    makeEditRequest({
      model: AG_MODEL,
      prompt: "invalid aspect and oversized tier",
      image: dataUrl(PNG_BYTES),
      size: "1792x1024",
      aspect_ratio: "bogus",
      image_size: "8K",
    })
  );
  assert.equal(resInvalid.status, 200);

  const upstream = agCalls(calls);
  assert.equal(upstream.length, 2);
  assert.deepEqual(upstream[0].payload.request?.generationConfig?.imageConfig, {
    aspectRatio: "3:4",
    imageSize: "2K",
  });
  assert.deepEqual(upstream[1].payload.request?.generationConfig?.imageConfig, {
    aspectRatio: "16:9",
    imageSize: "1K",
  });
});

test("Direct masked Antigravity edits (JSON and multipart) reject locally with 400 and 0 upstream calls", async (t) => {
  await seedAntigravityConnection();
  const calls = mockUpstream(t);

  const jsonRes = await editPOST(
    makeEditRequest({
      model: AG_MODEL,
      prompt: "replace masked area",
      image: dataUrl(PNG_BYTES),
      mask: dataUrl(MASK_PNG),
    })
  );
  assert.equal(jsonRes.status, 400);
  const jsonPayload = (await jsonRes.json()) as { error?: { message?: string } };
  assert.match(jsonPayload.error?.message ?? "", /do not support masks/i);

  const form = new FormData();
  form.set("model", AG_MODEL);
  form.set("prompt", "replace masked area");
  form.set("image", new File([PNG_BYTES], "src.png", { type: "image/png" }));
  form.set("mask", new File([MASK_PNG], "mask.png", { type: "image/png" }));

  const formRes = await editPOST(makeEditRequest(form));
  assert.equal(formRes.status, 400);
  const formPayload = (await formRes.json()) as { error?: { message?: string } };
  assert.match(formPayload.error?.message ?? "", /do not support masks/i);

  assert.equal(calls.length, 0);
});

test("Combo Antigravity edit forwards options and respects allowedConnections pinning", async (t) => {
  const disallowed = await seedAntigravityConnection({
    name: "ag-other",
    accessToken: "ag-token-other",
    projectId: "proj-other",
  });
  const allowed = await seedAntigravityConnection({
    name: "ag-allowed",
    accessToken: "ag-token-allowed",
    projectId: "proj-allowed",
  });
  await combosDb.createCombo({
    name: "ag-edit-combo",
    strategy: "priority",
    models: [
      { model: AG_MODEL, connectionId: disallowed.id },
      { model: AG_MODEL, connectionId: allowed.id },
    ],
  });
  const createdKey = await apiKeysDb.createApiKey("ag-combo-key", "test-machine");
  await apiKeysDb.updateApiKeyPermissions(createdKey.id, {
    allowedConnections: [allowed.id],
  });

  const calls = mockUpstream(t);
  const response = await editPOST(
    makeEditRequest(
      {
        model: "ag-edit-combo",
        prompt: "combo edit with ratio",
        image: dataUrl(PNG_BYTES),
        aspect_ratio: "3:4",
        image_size: "2K",
      },
      createdKey.key
    )
  );

  assert.equal(response.status, 200);
  const upstream = agCalls(calls);
  assert.equal(upstream.length, 1);
  assert.equal(upstream[0].auth, "Bearer ag-token-allowed");
  assert.equal(upstream[0].payload.project, "proj-allowed");
  assert.deepEqual(upstream[0].payload.request?.generationConfig?.imageConfig, {
    aspectRatio: "3:4",
    imageSize: "2K",
  });
});

test("Masked combo with OpenAI + Antigravity never falls back to Antigravity; Antigravity-only masked combo fails locally", async (t) => {
  await seedOpenAIConnection();
  await seedAntigravityConnection();
  await combosDb.createCombo({
    name: "masked-openai-ag",
    strategy: "priority",
    models: [OPENAI_MODEL, AG_MODEL],
  });
  await combosDb.createCombo({
    name: "masked-ag-only",
    strategy: "priority",
    models: [AG_MODEL],
  });

  const calls = mockUpstream(t, (url) => {
    if (url === OPENAI_EDIT_URL) {
      return Response.json({ error: { message: "OpenAI overloaded" } }, { status: 503 });
    }
    return antigravityOkResponse();
  });

  const mixedRes = await editPOST(
    makeEditRequest({
      model: "masked-openai-ag",
      prompt: "masked edit",
      image: dataUrl(PNG_BYTES),
      mask: dataUrl(MASK_PNG),
    })
  );
  assert.equal(mixedRes.status, 503);
  assert.deepEqual(
    calls.map((call) => call.url),
    [OPENAI_EDIT_URL]
  );

  const agOnlyRes = await editPOST(
    makeEditRequest({
      model: "masked-ag-only",
      prompt: "masked edit",
      image: dataUrl(PNG_BYTES),
      mask: dataUrl(MASK_PNG),
    })
  );
  assert.equal(agOnlyRes.status, 400);
  const agOnlyBody = (await agOnlyRes.json()) as { error?: { message?: string } };
  assert.match(agOnlyBody.error?.message ?? "", /do not support masks/i);
  assert.equal(calls.length, 1);
});

test("Canceled edit request propagates AbortSignal to Antigravity upstream fetch and leaves generation unaffected", async (t) => {
  await seedAntigravityConnection();
  const controller = new AbortController();

  const calls = mockUpstream(t, (_url, init) => {
    const bodyText = typeof init.body === "string" ? init.body : "";
    if (bodyText.includes("cancel mid-flight")) {
      return new Promise<Response>((_resolve, reject) => {
        if (init.signal?.aborted) {
          reject(init.signal.reason ?? new Error("Aborted"));
          return;
        }
        init.signal?.addEventListener(
          "abort",
          () => reject(init.signal?.reason ?? new Error("Aborted")),
          { once: true }
        );
      });
    }
    return antigravityOkResponse();
  });

  const pendingEdit = editPOST(
    makeEditRequest(
      {
        model: AG_MODEL,
        prompt: "cancel mid-flight",
        image: dataUrl(PNG_BYTES),
        aspect_ratio: "3:4",
        image_size: "2K",
      },
      undefined,
      controller.signal
    )
  );
  await new Promise((resolve) => setTimeout(resolve, 20));
  controller.abort(new DOMException("Client aborted", "AbortError"));
  const canceledRes = await pendingEdit;
  assert.equal(canceledRes.ok, false);
  assert.ok(calls[0]?.signal, "upstream fetch received request signal");

  const genRes = await genPOST(
    makeGenRequest({
      model: AG_MODEL,
      prompt: "plain generation",
      aspect_ratio: "3:4",
      image_size: "2K",
    })
  );
  assert.equal(genRes.status, 200);
  const upstream = agCalls(calls);
  assert.equal(upstream.length, 2);
  assert.deepEqual(upstream[1].payload.request?.generationConfig?.imageConfig, {
    aspectRatio: "3:4",
    imageSize: "2K",
  });
});

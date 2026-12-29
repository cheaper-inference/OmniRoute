// Remotion local video provider: registry entry, dispatch through
// handleVideoGeneration, render-server payload, base-URL override and errors.
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-remotion-"));

const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");
const { getVideoProvider, parseVideoModel } =
  await import("../../open-sse/config/videoRegistry.ts");
const { buildRemotionRenderPayload, MAX_RENDER_PAYLOAD_BYTES } =
  await import("../../open-sse/handlers/videoGeneration/remotionHandler.ts");
const { LOCAL_PROVIDERS } = await import("../../src/shared/constants/providers/local.ts");
const renderServerValidation = await import("../../packages/remotion-renderer/validation.mjs");
const dbCore = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");

test.after(async () => {
  // The handler's saveCallLog writes are fire-and-forget: wait for them, then close the DB.
  await waitForCallLogSaves(5_000);
  await dbCore.shutdownDbInstance();
});

type Captured = { url: string; body: Record<string, unknown> };

function mockRenderServer(
  captured: Captured[],
  reply: () => Response = () =>
    new Response(JSON.stringify({ b64_json: "bXA0", format: "mp4" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    })
) {
  return async (url: string | URL, options: RequestInit = {}) => {
    captured.push({ url: String(url), body: JSON.parse(String(options.body || "{}")) });
    return reply();
  };
}

async function withFetch<T>(fetchImpl: typeof fetch, run: () => Promise<T>): Promise<T> {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = fetchImpl;
  try {
    return await run();
  } finally {
    globalThis.fetch = originalFetch;
  }
}

test("remotion is registered as a no-auth local video provider", () => {
  const provider = getVideoProvider("remotion");
  assert.ok(provider);
  assert.equal(provider.authType, "none");
  assert.equal(provider.format, "remotion-video");
  assert.equal(provider.baseUrl, "http://localhost:3123");
  assert.deepEqual(
    provider.models.map((m) => m.id),
    ["title-card", "kinetic-text", "lower-third"]
  );
  assert.deepEqual(parseVideoModel("remotion/title-card"), {
    provider: "remotion",
    model: "title-card",
  });
  assert.equal(LOCAL_PROVIDERS.remotion.localDefault, "http://localhost:3123");
});

test("renders through the default base URL with the prompt as the text prop", async () => {
  const captured: Captured[] = [];
  const result = await withFetch(mockRenderServer(captured), () =>
    handleVideoGeneration({
      body: {
        model: "remotion/title-card",
        prompt: "  Quarterly results  ",
        size: "1920x1080",
        fps: 25,
        duration: 4,
        props: { subtitle: "Q3", accent: "#22C55E" },
      },
      credentials: null,
      log: null,
    })
  );

  assert.equal(result.success, true);
  assert.deepEqual(result.data.data, [{ b64_json: "bXA0", format: "mp4" }]);
  assert.equal(captured.length, 1);
  assert.equal(captured[0].url, "http://localhost:3123/render");
  assert.deepEqual(captured[0].body, {
    composition: "title-card",
    width: 1920,
    height: 1080,
    fps: 25,
    durationInFrames: 100,
    inputProps: { text: "Quarterly results", subtitle: "Q3", accent: "#22C55E" },
  });
});

test("uses the connection's providerSpecificData.baseUrl override", async () => {
  const captured: Captured[] = [];
  const result = await withFetch(mockRenderServer(captured), () =>
    handleVideoGeneration({
      body: { model: "remotion/kinetic-text", prompt: "hello world" },
      credentials: { providerSpecificData: { baseUrl: "http://remotion:3123/" } },
      log: null,
    })
  );

  assert.equal(result.success, true);
  assert.equal(captured[0].url, "http://remotion:3123/render");
});

test("buildRemotionRenderPayload applies defaults and rounds odd sizes down to even", () => {
  assert.deepEqual(buildRemotionRenderPayload("lower-third", {}), {
    composition: "lower-third",
    width: 1280,
    height: 720,
    fps: 30,
    durationInFrames: 150,
    inputProps: {},
  });
  const odd = buildRemotionRenderPayload("title-card", { size: "721x481", prompt: "x" });
  assert.equal(odd.width, 720);
  assert.equal(odd.height, 480);
  // Out-of-range sides fall back to the default instead of reaching the encoder.
  const huge = buildRemotionRenderPayload("title-card", { size: "9999x32" });
  assert.equal(huge.width, 1280);
  assert.equal(huge.height, 720);
  // An explicit props.text wins over the prompt.
  const explicit = buildRemotionRenderPayload("title-card", {
    prompt: "from prompt",
    props: { text: "from props" },
  });
  assert.equal(explicit.inputProps.text, "from props");
});

test("rejects invalid options with 400 before calling the render server", async () => {
  const captured: Captured[] = [];
  for (const body of [
    { model: "remotion/title-card", prompt: "x", size: "big" },
    { model: "remotion/title-card", prompt: "x", fps: 240 },
    { model: "remotion/title-card", prompt: "x", duration: 600 },
    { model: "remotion/title-card", prompt: "x", props: { nested: { a: 1 } } },
  ]) {
    const result = await withFetch(mockRenderServer(captured), () =>
      handleVideoGeneration({ body, credentials: null, log: null })
    );
    assert.equal(result.success, false);
    assert.equal(result.status, 400);
    assert.match(result.error, /Invalid Remotion request/);
  }
  assert.equal(captured.length, 0);
});

test("passes the render server's status and message through", async () => {
  const captured: Captured[] = [];
  const result = await withFetch(
    mockRenderServer(
      captured,
      () =>
        new Response(JSON.stringify({ error: "unknown composition: nope" }), {
          status: 400,
          headers: { "content-type": "application/json" },
        })
    ),
    () =>
      handleVideoGeneration({
        body: { model: "remotion/title-card", prompt: "x" },
        credentials: null,
        log: null,
      })
  );
  assert.equal(result.success, false);
  assert.equal(result.status, 400);
  assert.match(result.error, /unknown composition/);
});

test("returns 502 when the server answers 200 without a video", async () => {
  const result = await withFetch(
    mockRenderServer([], () => new Response(JSON.stringify({}), { status: 200 })),
    () =>
      handleVideoGeneration({
        body: { model: "remotion/title-card", prompt: "x" },
        credentials: null,
        log: null,
      })
  );
  assert.equal(result.success, false);
  assert.equal(result.status, 502);
  assert.match(result.error, /did not return a video/);
});

test("an unreachable server yields a sanitized 502 without a stack trace", async () => {
  const failing = (async () => {
    const err = new Error("connect ECONNREFUSED 127.0.0.1:3123");
    err.stack =
      "Error: connect ECONNREFUSED\n    at /srv/omniroute/node_modules/undici/index.js:1:1";
    throw err;
  }) as typeof fetch;
  const result = await withFetch(failing, () =>
    handleVideoGeneration({
      body: { model: "remotion/title-card", prompt: "x" },
      credentials: null,
      log: null,
    })
  );
  assert.equal(result.success, false);
  assert.equal(result.status, 502);
  assert.equal(typeof result.error, "string");
  assert.ok(!result.error.includes("at /"), `stack leaked: ${result.error}`);
});

test("a caller abort returns the aborted result", async () => {
  const controller = new AbortController();
  const aborting = (async () => {
    controller.abort();
    throw Object.assign(new Error("aborted"), { name: "AbortError" });
  }) as typeof fetch;
  const result = await withFetch(aborting, () =>
    handleVideoGeneration({
      body: { model: "remotion/title-card", prompt: "x" },
      credentials: null,
      log: null,
      signal: controller.signal,
    })
  );
  assert.equal(result.success, false);
  assert.equal(result.status, 499);
});

// ── Review follow-ups (PR #21552) ──────────────────────────────────────────

test("rejects a request whose serialized payload exceeds the render server's 64 KB cap", async () => {
  const captured: Captured[] = [];
  const props: Record<string, string> = {};
  for (let i = 0; i < 32; i += 1) props[`p${i}`] = "é".repeat(2000); // 2 bytes each in UTF-8
  const result = await withFetch(mockRenderServer(captured), () =>
    handleVideoGeneration({
      body: { model: "remotion/title-card", prompt: "x", props },
      credentials: null,
      log: null,
    })
  );
  assert.equal(MAX_RENDER_PAYLOAD_BYTES, renderServerValidation.MAX_BODY_BYTES);
  assert.equal(result.success, false);
  assert.equal(result.status, 400);
  assert.match(result.error, /the limit is 65536/);
  assert.equal(captured.length, 0);
});

test("rejects colour props that are not plain colours, such as url()", async () => {
  const captured: Captured[] = [];
  for (const background of [
    "url(https://example.com/x.png)",
    "red; background-image: url(x)",
    "linear-gradient(red, blue)",
  ]) {
    const result = await withFetch(mockRenderServer(captured), () =>
      handleVideoGeneration({
        body: { model: "remotion/title-card", prompt: "x", props: { background } },
        credentials: null,
        log: null,
      })
    );
    assert.equal(result.status, 400, background);
    assert.match(result.error, /props\.background: must be a colour/);
  }
  assert.equal(captured.length, 0);
});

test("accepts plain colour props", async () => {
  const captured: Captured[] = [];
  const result = await withFetch(mockRenderServer(captured), () =>
    handleVideoGeneration({
      body: {
        model: "remotion/lower-third",
        prompt: "x",
        props: { background: "transparent", color: "#fff", accent: "rgba(11, 132, 243, 0.8)" },
      },
      credentials: null,
      log: null,
    })
  );
  assert.equal(result.success, true);
  assert.equal(captured.length, 1);
});

function okResponseWhoseBodyFails(error: Error): Response {
  return {
    ok: true,
    status: 200,
    json: async () => {
      throw error;
    },
  } as unknown as Response;
}

test("a timeout while reading the body maps to 504, not an invalid-response 502", async () => {
  const timeout = Object.assign(new Error("timed out"), { name: "TimeoutError" });
  const result = await withFetch(
    (async () => okResponseWhoseBodyFails(timeout)) as typeof fetch,
    () =>
      handleVideoGeneration({
        body: { model: "remotion/title-card", prompt: "x" },
        credentials: null,
        log: null,
      })
  );
  assert.equal(result.success, false);
  assert.equal(result.status, 504);
  assert.match(result.error, /timed out/);
});

test("a caller abort while reading the body maps to 499", async () => {
  const controller = new AbortController();
  const fetchImpl = (async () => ({
    ok: true,
    status: 200,
    json: async () => {
      controller.abort();
      throw Object.assign(new Error("aborted"), { name: "AbortError" });
    },
  })) as unknown as typeof fetch;
  const result = await withFetch(fetchImpl, () =>
    handleVideoGeneration({
      body: { model: "remotion/title-card", prompt: "x" },
      credentials: null,
      log: null,
      signal: controller.signal,
    })
  );
  assert.equal(result.status, 499);
});

test("an unparseable 200 body is still an invalid-response 502", async () => {
  const result = await withFetch(
    (async () => okResponseWhoseBodyFails(new SyntaxError("Unexpected token"))) as typeof fetch,
    () =>
      handleVideoGeneration({
        body: { model: "remotion/title-card", prompt: "x" },
        credentials: null,
        log: null,
      })
  );
  assert.equal(result.status, 502);
  assert.match(result.error, /did not return a video/);
});

test("render server cleanProps keeps text on top of 32 explicit props", () => {
  const raw: Record<string, unknown> = { text: "hello" };
  for (let i = 0; i < 31; i += 1) raw[`p${i}`] = i;
  raw.subtitle = "kept";
  raw.extra = "dropped";
  const props = renderServerValidation.cleanProps(raw);
  assert.equal(props.text, "hello");
  assert.equal(props.subtitle, "kept");
  assert.equal("extra" in props, false);
  assert.equal(Object.keys(props).length, 33);
});

test("render server validation rejects non-colour style props and accepts valid ones", () => {
  const base = {
    composition: "title-card",
    width: 1280,
    height: 720,
    fps: 30,
    durationInFrames: 150,
  };
  assert.equal(renderServerValidation.validateRenderRequest({ ...base, inputProps: {} }), null);
  assert.equal(
    renderServerValidation.validateRenderRequest({
      ...base,
      inputProps: { background: "#0B1020", color: "white", accent: "rgb(1,2,3)" },
    }),
    null
  );
  assert.match(
    renderServerValidation.validateRenderRequest({
      ...base,
      inputProps: { accent: "url(http://169.254.169.254/)" },
    }),
    /inputProps\.accent must be a colour/
  );
  assert.match(
    renderServerValidation.validateRenderRequest({ ...base, composition: "nope" }),
    /unknown composition/
  );
});

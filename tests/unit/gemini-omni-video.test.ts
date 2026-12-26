import test from "node:test";
import assert from "node:assert/strict";

const { VIDEO_PROVIDERS } = await import("../../open-sse/config/videoRegistry.ts");
const { handleGeminiOmniVideoGeneration } = await import("../../open-sse/handlers/videoGeneration/geminiOmniHandler.ts");

const FAKE_MP4 = Buffer.from([
  0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70,
  0x6d, 0x70, 0x34, 0x32, 0x00, 0x00, 0x00, 0x00,
]);

test("VIDEO_PROVIDERS exposes gemini-omni models", () => {
  assert.equal(VIDEO_PROVIDERS.gemini.format, "gemini-omni");
  assert.ok(VIDEO_PROVIDERS.gemini.models.some((m) => m.id === "gemini-omni-1.2-flash"));
});

test("handleGeminiOmniVideoGeneration submits interactions I2V, polls, and returns interaction_id", async () => {
  const origFetch = globalThis.fetch;
  const calls: string[] = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push(`${init?.method ?? "GET"} ${url}`);
    if (url.endsWith("/interactions") && init?.method === "POST") {
      const payload = JSON.parse(String(init.body));
      assert.equal(payload.model, "gemini-omni-1.2-flash");
      assert.equal(payload.background, true);
      assert.equal(payload.input[0].type, "image");
      assert.equal(payload.input[0].data, "AQID");
      assert.equal(payload.input[1].type, "text");
      assert.equal(payload.response_format.aspect_ratio, "9:16");
      assert.equal(payload.response_format.resolution, "720p");
      assert.equal(payload.response_format.duration, "4s");
      assert.equal(payload.response_format.delivery, "inline");
      return new Response(JSON.stringify({ id: "v1_test123", status: "in_progress" }), { status: 200 });
    }
    if (url.endsWith("/interactions/v1_test123")) {
      return new Response(
        JSON.stringify({
          id: "v1_test123",
          status: "completed",
          steps: [
            {
              type: "model_output",
              content: [{ type: "video", mime_type: "video/mp4", data: FAKE_MP4.toString("base64") }],
            },
          ],
        }),
        { status: 200 }
      );
    }
    return new Response("not found", { status: 404 });
  }) as typeof fetch;

  try {
    const res = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: {
        prompt: "drift car",
        aspect_ratio: "9:16",
        resolution: "720p",
        duration: 4,
        poll_interval_ms: 1,
        image: "data:image/jpeg;base64,AQID",
      },
      credentials: { apiKey: "gem-test" },
      log: null,
    });
    assert.equal(res.success, true);
    assert.equal(res.data?.interaction_id, "v1_test123");
    assert.equal(res.data?.data?.[0]?.format, "mp4");
    assert.equal(res.data?.data?.[0]?.b64_json, FAKE_MP4.toString("base64"));
    assert.equal(calls.length, 2);
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("handleGeminiOmniVideoGeneration supports up to 6 labeled reference_images, video input, and previous_interaction_id", async () => {
  const origFetch = globalThis.fetch;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/interactions") && init?.method === "POST") {
      const payload = JSON.parse(String(init.body));
      assert.equal(payload.previous_interaction_id, "v1_prev");
      const imgs = payload.input.filter((x: { type: string }) => x.type === "image");
      const vids = payload.input.filter((x: { type: string }) => x.type === "video");
      assert.equal(imgs.length, 6);
      assert.equal(vids.length, 1);
      assert.equal(payload.input[0].type, "text");
      assert.equal(payload.input[0].text, "Ref 1");
      assert.equal(payload.input[1].type, "image");
      return new Response(JSON.stringify({ id: "v1_multi", status: "in_progress" }), { status: 200 });
    }
    if (url.endsWith("/interactions/v1_multi")) {
      return new Response(
        JSON.stringify({
          id: "v1_multi",
          status: "completed",
          outputs: [{ type: "video", data: FAKE_MP4.toString("base64") }],
        }),
        { status: 200 }
      );
    }
    return new Response("not found", { status: 404 });
  }) as typeof fetch;

  try {
    const refs = Array.from({ length: 7 }, (_, i) => ({
      image: "data:image/jpeg;base64,AQID",
      label: `Ref ${i + 1}`,
    }));
    const res = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: {
        prompt: "chase shot",
        duration: 12,
        poll_interval_ms: 1,
        reference_images: refs,
        video: "data:video/mp4;base64,AQID",
        previous_interaction_id: "v1_prev",
      },
      credentials: { apiKey: "gem-test" },
      log: null,
    });
    assert.equal(res.success, true);
    assert.equal(res.data?.interaction_id, "v1_multi");
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("handleGeminiOmniVideoGeneration downloads URI output without sending api key to third-party hosts and rejects non-HTTPS URIs", async () => {
  const origFetch = globalThis.fetch;
  const seenHeaders: Array<{ url: string; apiKey: string | null }> = [];
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const headers = new Headers(init?.headers);
    seenHeaders.push({ url, apiKey: headers.get("x-goog-api-key") });
    if (url.endsWith("/interactions") && init?.method === "POST") {
      return new Response(JSON.stringify({ id: "v1_uri", status: "in_progress" }), { status: 200 });
    }
    if (url.endsWith("/interactions/v1_uri")) {
      return new Response(
        JSON.stringify({
          id: "v1_uri",
          status: "completed",
          outputs: [{ type: "video", uri: "https://dl.example/omni.mp4" }],
        }),
        { status: 200 }
      );
    }
    if (url === "https://dl.example/omni.mp4") {
      return new Response(FAKE_MP4, { status: 200 });
    }
    if (url.endsWith("/interactions/v1_redirect")) {
      return new Response(
        JSON.stringify({
          id: "v1_redirect",
          status: "completed",
          outputs: [{ type: "video", uri: "https://generativelanguage.googleapis.com/v1beta/files/vid" }],
        }),
        { status: 200 }
      );
    }
    if (url === "https://generativelanguage.googleapis.com/v1beta/files/vid") {
      return new Response(null, { status: 302, headers: { location: "https://cdn.example/signed.mp4" } });
    }
    if (url === "https://cdn.example/signed.mp4") {
      return new Response(FAKE_MP4, { status: 200 });
    }
    if (url.endsWith("/interactions/v1_http")) {
      return new Response(
        JSON.stringify({
          id: "v1_http",
          status: "completed",
          outputs: [{ type: "video", uri: "http://insecure.example/omni.mp4" }],
        }),
        { status: 200 }
      );
    }
    return new Response("not found", { status: 404 });
  }) as typeof fetch;

  try {
    const res = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: { prompt: "t2v", duration: 5, poll_interval_ms: 1 },
      credentials: { apiKey: "gem-test" },
      log: null,
    });
    assert.equal(res.success, true);
    assert.equal(res.data?.data?.[0]?.b64_json, FAKE_MP4.toString("base64"));
    assert.equal(seenHeaders.find((h) => h.url === "https://dl.example/omni.mp4")?.apiKey, null);
  } finally {
    globalThis.fetch = origFetch;
  }

  seenHeaders.length = 0;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const headers = new Headers(init?.headers);
    seenHeaders.push({ url, apiKey: headers.get("x-goog-api-key") });
    if (url.endsWith("/interactions") && init?.method === "POST") {
      return new Response(JSON.stringify({ id: "v1_redirect", status: "in_progress" }), { status: 200 });
    }
    if (url.endsWith("/interactions/v1_redirect")) {
      return new Response(
        JSON.stringify({
          id: "v1_redirect",
          status: "completed",
          outputs: [{ type: "video", uri: "https://generativelanguage.googleapis.com/v1beta/files/vid" }],
        }),
        { status: 200 }
      );
    }
    if (url === "https://generativelanguage.googleapis.com/v1beta/files/vid") {
      return new Response(null, { status: 302, headers: { location: "https://cdn.example/signed.mp4" } });
    }
    if (url === "https://cdn.example/signed.mp4") {
      return new Response(FAKE_MP4, { status: 200 });
    }
    return new Response("not found", { status: 404 });
  }) as typeof fetch;

  try {
    const redirectRes = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: { prompt: "t2v", duration: 5, poll_interval_ms: 1 },
      credentials: { apiKey: "gem-test" },
      log: null,
    });
    assert.equal(redirectRes.success, true);
    assert.equal(
      seenHeaders.find((h) => h.url === "https://generativelanguage.googleapis.com/v1beta/files/vid")?.apiKey,
      "gem-test"
    );
    assert.equal(seenHeaders.find((h) => h.url === "https://cdn.example/signed.mp4")?.apiKey, null);
  } finally {
    globalThis.fetch = origFetch;
  }

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/interactions") && init?.method === "POST") {
      return new Response(JSON.stringify({ id: "v1_http", status: "in_progress" }), { status: 200 });
    }
    if (url.endsWith("/interactions/v1_http")) {
      return new Response(
        JSON.stringify({
          id: "v1_http",
          status: "completed",
          outputs: [{ type: "video", uri: "http://insecure.example/omni.mp4" }],
        }),
        { status: 200 }
      );
    }
    return new Response("not found", { status: 404 });
  }) as typeof fetch;

  try {
    const httpErr = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: { prompt: "t2v", duration: 5, poll_interval_ms: 1 },
      credentials: { apiKey: "gem-test" },
      log: null,
    });
    assert.equal(httpErr.success, false);
    assert.equal(httpErr.status, 502);
  } finally {
    globalThis.fetch = origFetch;
  }

  globalThis.fetch = (async () =>
    new Response('{\n  "error": {\n    "message": "Invalid model"\n  }\n}', { status: 400 })) as typeof fetch;
  try {
    const errRes = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: { prompt: "t2v" },
      credentials: { apiKey: "gem-test" },
      log: null,
    });
    assert.equal(errRes.success, false);
    assert.equal(errRes.status, 400);
    assert.ok(errRes.error && errRes.error.includes("Invalid model"));
  } finally {
    globalThis.fetch = origFetch;
  }
});

test("handleGeminiOmniVideoGeneration handles large video URIs, bare PNG MIME sniffing, model_output steps, and abort/timeout", async () => {
  const origFetch = globalThis.fetch;
  // Bare base64 PNG (8-byte PNG header) + ~15 MB inline video data URI
  const barePngB64 = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00]).toString("base64");
  const largeVideoDataUri = `data:video/mp4;base64,${"AAAA".repeat(4_000_000)}`;
  const inputVideoB64 = Buffer.from("000000186674797069736f6d494e505554", "hex").toString("base64");
  let capturedPayload: Record<string, unknown> | null = null;

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/interactions") && init?.method === "POST") {
      capturedPayload = JSON.parse(String(init.body || "{}"));
      return new Response(JSON.stringify({ id: "v1_steps", status: "in_progress" }), { status: 200 });
    }
    if (url.endsWith("/interactions/v1_steps")) {
      return new Response(
        JSON.stringify({
          id: "v1_steps",
          status: "completed",
          steps: [
            { type: "user_input", content: [{ type: "video", data: inputVideoB64 }] },
            { type: "model_output", content: [{ type: "video", data: FAKE_MP4.toString("base64") }] },
          ],
        }),
        { status: 200 }
      );
    }
    return new Response("not found", { status: 404 });
  }) as typeof fetch;

  try {
    const res = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: {
        prompt: "edit",
        image: barePngB64,
        video: largeVideoDataUri,
        poll_interval_ms: 1,
      },
      credentials: { apiKey: "gem-test" },
      log: null,
    });
    assert.equal(res.success, true);
    assert.equal(res.data?.data[0]?.b64_json, FAKE_MP4.toString("base64"));
    const items = (capturedPayload?.input as Array<Record<string, unknown>>) || [];
    assert.equal(items.find((i) => i.type === "image")?.mime_type, "image/png");
    assert.equal(items.find((i) => i.type === "video")?.mime_type, "video/mp4");
  } finally {
    globalThis.fetch = origFetch;
  }

  // Caller abort during polling sleep returns 499 promptly
  const controller = new AbortController();
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    if (String(input).endsWith("/interactions") && init?.method === "POST") {
      return new Response(JSON.stringify({ id: "v1_abort", status: "in_progress" }), { status: 200 });
    }
    return new Response(JSON.stringify({ id: "v1_abort", status: "in_progress" }), { status: 200 });
  }) as typeof fetch;
  try {
    const started = Date.now();
    setTimeout(() => controller.abort(), 30);
    const abortRes = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: { prompt: "t2v", poll_interval_ms: 5000, timeout_ms: 10000 },
      credentials: { apiKey: "gem-test" },
      log: null,
      signal: controller.signal,
    });
    assert.equal(abortRes.success, false);
    assert.equal(abortRes.status, 499);
    assert.ok(Date.now() - started < 2000, "abort should interrupt polling sleep promptly");
  } finally {
    globalThis.fetch = origFetch;
  }

  // timeout_ms deadline bounds stalled poll fetch and returns 504
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    if (String(input).endsWith("/interactions") && init?.method === "POST") {
      return new Response(JSON.stringify({ id: "v1_timeout", status: "in_progress" }), { status: 200 });
    }
    return new Promise<Response>((_resolve, reject) => {
      init?.signal?.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")), {
        once: true,
      });
    });
  }) as typeof fetch;
  try {
    const timeoutRes = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: { prompt: "t2v", poll_interval_ms: 5, timeout_ms: 50 },
      credentials: { apiKey: "gem-test" },
      log: null,
    });
    assert.equal(timeoutRes.success, false);
    assert.equal(timeoutRes.status, 504);
  } finally {
    globalThis.fetch = origFetch;
  }

  // Large inline image data URI (15 MB) + PROXY_FETCH_NO_REPLAY on POST /interactions
  const { PROXY_FETCH_NO_REPLAY } = await import(
    "../../open-sse/utils/proxyFetchTransportSupport.ts"
  );
  const largeImageDataUri = `data:image/png;base64,${"AAAA".repeat(4_000_000)}`;
  let postNoReplay = false;
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/interactions") && init?.method === "POST") {
      postNoReplay = Boolean((init as Record<symbol, unknown>)[PROXY_FETCH_NO_REPLAY]);
      return new Response(JSON.stringify({ id: "v1_img15mb", status: "in_progress" }), { status: 200 });
    }
    if (url.endsWith("/interactions/v1_img15mb")) {
      return new Response(
        JSON.stringify({
          id: "v1_img15mb",
          status: "completed",
          outputs: [{ type: "video", data: FAKE_MP4.toString("base64") }],
        }),
        { status: 200 }
      );
    }
    return new Response("not found", { status: 404 });
  }) as typeof fetch;
  try {
    const largeImgRes = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: { prompt: "i2v", image: largeImageDataUri, poll_interval_ms: 1 },
      credentials: { apiKey: "gem-test" },
      log: null,
    });
    assert.equal(largeImgRes.success, true);
    assert.equal(postNoReplay, true);
  } finally {
    globalThis.fetch = origFetch;
  }

  // Caller abort before/during remote image preprocessing returns 499 without hitting /interactions
  const preAbort = new AbortController();
  preAbort.abort();
  let calledSubmit = false;
  globalThis.fetch = (async () => {
    calledSubmit = true;
    return new Response("unexpected", { status: 500 });
  }) as typeof fetch;
  try {
    const abortedPre = await handleGeminiOmniVideoGeneration({
      model: "gemini-omni-1.2-flash",
      provider: "gemini",
      providerConfig: { baseUrl: "https://generativelanguage.googleapis.com/v1beta" },
      body: { prompt: "i2v", image: "https://example.com/ref.png" },
      credentials: { apiKey: "gem-test" },
      log: null,
      signal: preAbort.signal,
    });
    assert.equal(abortedPre.success, false);
    assert.equal(abortedPre.status, 499);
    assert.equal(calledSubmit, false);
  } finally {
    globalThis.fetch = origFetch;
  }
});

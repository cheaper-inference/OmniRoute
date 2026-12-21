import assert from "node:assert/strict";
import test from "node:test";

import { handleAudioTranscription } from "../../open-sse/handlers/audioTranscription.ts";
import {
  hasTranscriptionInput,
  resolveTranscriptionFile,
  resolveTranscriptionFileOrResponse,
} from "../../open-sse/utils/transcriptionRemoteAudio.ts";
import {
  fetchRemoteMedia,
  setPinnedFetchTestOverride,
} from "../../src/shared/network/remoteImageFetch.ts";

const REMOTE_AUDIO_URL = "https://8.8.8.8/bot123456:PRIVATE_TELEGRAM_TOKEN/voice.oga";

function urlOnly(model = "groq/whisper-large-v3-turbo", url = REMOTE_AUDIO_URL): FormData {
  const form = new FormData();
  form.set("model", model);
  form.set("url", url);
  return form;
}

test("URL input is fetched by OmniRoute then sent to Groq as file, never as a Telegram URL", async () => {
  const originalFetch = globalThis.fetch;
  const upstreamCalls: Array<{ url: string; body: string; authorization: string }> = [];
  setPinnedFetchTestOverride(
    async () =>
      new Response("binary-ogg-audio", {
        headers: { "content-type": "audio/ogg", "content-length": "16" },
      })
  );
  globalThis.fetch = async (input, init) => {
    const options = init ?? {};
    upstreamCalls.push({
      url: String(input),
      body: new TextDecoder().decode(options.body as Uint8Array),
      authorization: new Headers(options.headers).get("authorization") ?? "",
    });
    return Response.json({ text: "hello" });
  };
  try {
    const form = urlOnly();
    form.set("language", "uk");
    const response = await handleAudioTranscription({
      remoteMediaFetcher: fetchRemoteMedia,
      formData: form,
      credentials: { apiKey: "groq-secret" },
    });

    assert.equal(response.status, 200);
    assert.equal((await response.json()).text, "hello");
    assert.equal(upstreamCalls.length, 1);
    assert.equal(upstreamCalls[0].url, "https://api.groq.com/openai/v1/audio/transcriptions");
    assert.equal(upstreamCalls[0].authorization, "Bearer groq-secret");
    assert.match(upstreamCalls[0].body, /name="file"; filename="audio.ogg"/);
    assert.match(upstreamCalls[0].body, /binary-ogg-audio/);
    assert.match(upstreamCalls[0].body, /name="language"/);
    assert.doesNotMatch(upstreamCalls[0].body, /PRIVATE_TELEGRAM_TOKEN|name="url"/);
  } finally {
    globalThis.fetch = originalFetch;
    setPinnedFetchTestOverride(undefined);
  }
});

test("URL input retains OpenAI-compatible provider routing and multipart field forwarding", async () => {
  const originalFetch = globalThis.fetch;
  let requestUrl = "";
  setPinnedFetchTestOverride(
    async () => new Response("sound", { headers: { "content-type": "audio/ogg" } })
  );
  globalThis.fetch = async (input) => {
    requestUrl = String(input);
    return Response.json({ text: "ok" });
  };
  try {
    const form = urlOnly("openai/whisper-1");
    const response = await handleAudioTranscription({
      remoteMediaFetcher: fetchRemoteMedia,
      formData: form,
      credentials: { apiKey: "openai-key" },
    });
    assert.equal(response.status, 200);
    assert.equal(requestUrl, "https://api.openai.com/v1/audio/transcriptions");
  } finally {
    globalThis.fetch = originalFetch;
    setPinnedFetchTestOverride(undefined);
  }
});

test("a browser recording without a filename keeps its container and bytes", async () => {
  const form = urlOnly();
  form.set("file", new Blob(["recording"], { type: "audio/webm;codecs=opus" }));
  const file = await resolveTranscriptionFile(form);
  assert.equal(file.name, "audio.webm");
  assert.equal(file.type, "audio/webm;codecs=opus");
  assert.equal(await file.text(), "recording");
});

test("uploaded file takes precedence over URL without any remote fetch", async () => {
  const originalFetch = globalThis.fetch;
  setPinnedFetchTestOverride(async () => {
    throw new Error("should not fetch URL");
  });
  globalThis.fetch = async () => Response.json({ text: "ok" });
  try {
    const form = urlOnly();
    form.set("file", new File(["uploaded"], "clip.wav", { type: "audio/wav" }));
    const response = await handleAudioTranscription({
      remoteMediaFetcher: fetchRemoteMedia,
      formData: form,
      credentials: { apiKey: "groq-secret" },
    });
    assert.equal(response.status, 200);
  } finally {
    globalThis.fetch = originalFetch;
    setPinnedFetchTestOverride(undefined);
  }
});

test("missing provider credentials are rejected before downloading URL audio", async () => {
  setPinnedFetchTestOverride(async () => {
    throw new Error("must not fetch");
  });
  try {
    const response = await handleAudioTranscription({
      formData: urlOnly(),
      credentials: null,
      remoteMediaFetcher: fetchRemoteMedia,
    });
    assert.equal(response.status, 401);
  } finally {
    setPinnedFetchTestOverride(undefined);
  }
});

test("rejects HTTP, URL credentials, nonstandard ports, and invalid URLs", async () => {
  for (const url of [
    "http://8.8.8.8/file.ogg",
    "https://user:password@8.8.8.8/file.ogg",
    "https://8.8.8.8:8443/file.ogg",
    "file:///etc/passwd",
    "not-a-url",
  ]) {
    const response = await handleAudioTranscription({
      remoteMediaFetcher: fetchRemoteMedia,
      formData: urlOnly(undefined, url),
      credentials: { apiKey: "groq-secret" },
    });
    assert.equal(response.status, 400, url);
  }
});

test("rejects local, link-local, and cloud metadata URLs without network calls", async () => {
  let calls = 0;
  setPinnedFetchTestOverride(async () => {
    calls++;
    return new Response("unsafe");
  });
  try {
    for (const host of ["127.0.0.1", "169.254.169.254", "10.0.0.5", "192.168.1.3", "[::1]"]) {
      const response = await handleAudioTranscription({
        remoteMediaFetcher: fetchRemoteMedia,
        formData: urlOnly(undefined, `https://${host}/file.ogg`),
        credentials: { apiKey: "groq-secret" },
      });
      assert.equal(response.status, 400, host);
    }
    assert.equal(calls, 0);
  } finally {
    setPinnedFetchTestOverride(undefined);
  }
});

test("rejects redirect to a private address rather than following it", async () => {
  let calls = 0;
  setPinnedFetchTestOverride(async () => {
    calls++;
    return new Response(null, {
      status: 302,
      headers: { location: "https://169.254.169.254/latest/meta-data" },
    });
  });
  try {
    const response = await handleAudioTranscription({
      remoteMediaFetcher: fetchRemoteMedia,
      formData: urlOnly(),
      credentials: { apiKey: "groq-secret" },
    });
    assert.equal(response.status, 400);
    assert.equal(calls, 1);
  } finally {
    setPinnedFetchTestOverride(undefined);
  }
});

test("refuses oversized remote audio based on Content-Length before reading body", async () => {
  setPinnedFetchTestOverride(
    async () =>
      new Response("x", { headers: { "content-type": "audio/ogg", "content-length": "30000000" } })
  );
  try {
    const response = await handleAudioTranscription({
      remoteMediaFetcher: fetchRemoteMedia,
      formData: urlOnly(),
      credentials: { apiKey: "groq-secret" },
    });
    assert.equal(response.status, 413);
  } finally {
    setPinnedFetchTestOverride(undefined);
  }
});

test("refuses HTML response even when the URL ends in .ogg", async () => {
  setPinnedFetchTestOverride(
    async () => new Response("<html>no audio</html>", { headers: { "content-type": "text/html" } })
  );
  try {
    const response = await handleAudioTranscription({
      remoteMediaFetcher: fetchRemoteMedia,
      formData: urlOnly(),
      credentials: { apiKey: "groq-secret" },
    });
    assert.equal(response.status, 415);
  } finally {
    setPinnedFetchTestOverride(undefined);
  }
});

test("download policy cannot be weakened: public-only, DNS pinning, HTTPS hops, time and size caps", async () => {
  let opts: Record<string, unknown> = {};
  const file = await resolveTranscriptionFile(urlOnly(), async (_url, options) => {
    opts = options ?? {};
    return {
      buffer: Buffer.from("audio-data"),
      contentType: "audio/ogg",
      url: "https://8.8.8.8/voice.ogg",
    };
  });
  assert.ok(file instanceof Blob);
  assert.equal(file.size, 10);
  assert.equal(opts.guard, "public-only");
  assert.equal(opts.pinDns, true);
  assert.equal(opts.enforceHttps, true);
  assert.equal(opts.maxRedirects, 2);
  assert.equal(opts.maxBytes, 25 * 1024 * 1024);
  assert.equal(opts.timeoutMs, 15000);
});

test("hasTranscriptionInput accepts a file or a url string and rejects neither", () => {
  const withFile = new FormData();
  withFile.set("file", new File(["x"], "a.wav", { type: "audio/wav" }));
  assert.equal(hasTranscriptionInput(withFile), true);
  assert.equal(hasTranscriptionInput(urlOnly()), true);
  assert.equal(hasTranscriptionInput(new FormData()), false);
});

test("resolveTranscriptionFileOrResponse maps failures to a sanitized error Response", async () => {
  const unsafe = await resolveTranscriptionFileOrResponse(
    urlOnly(undefined, "http://8.8.8.8/bot123456:PRIVATE_TELEGRAM_TOKEN/voice.oga"),
    fetchRemoteMedia
  );
  assert.ok("response" in unsafe);
  assert.equal(unsafe.response.status, 400);
  assert.doesNotMatch(await unsafe.response.text(), /PRIVATE_TELEGRAM_TOKEN/);

  const boom = await resolveTranscriptionFileOrResponse(urlOnly(), async () => {
    throw new Error("connect ECONNREFUSED 8.8.8.8/bot123456:SECRET_BOT_TOKEN");
  });
  assert.ok("response" in boom);
  assert.equal(boom.response.status, 502);
  assert.doesNotMatch(await boom.response.text(), /SECRET_BOT_TOKEN|ECONNREFUSED/);

  const ok = await resolveTranscriptionFileOrResponse(urlOnly(), async () => ({
    buffer: Buffer.from("audio-data"),
    contentType: "audio/ogg",
    url: "https://8.8.8.8/voice.ogg",
  }));
  assert.ok("file" in ok);
  assert.equal(ok.file.size, 10);
});

// STRICT STT SOCKET REGRESSION
// The listener counts physical HTTP requests, not calls to a mocked fetch.
test("strict STT transport sends at most one actual HTTP request per attempt", async () => {
  const { createServer } = await import("node:http");
  const { sendStrictSttMultipart } = await import("../../open-sse/utils/strictSttTransport.ts");
  const calls: string[] = [];
  let onReceived: (() => void) | undefined;
  const server = createServer((req, res) => {
    calls.push(req.url || "");
    req.resume();
    req.once("end", () => {
      onReceived?.();
      if (req.url === "/drop") {
        req.socket.destroy();
      } else if (req.url === "/abort") {
        // Caller aborts after we have observed the request.
      } else if (req.url === "/ok") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end('{"text":"synthetic","duration":1}');
      } else {
        const status = Number(req.url?.slice(1)) || 500;
        res.writeHead(status, { Location: "/ok" });
        res.end("synthetic error");
      }
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const base = "http://127.0.0.1:" + address.port;
  const body = new TextEncoder().encode("synthetic audio");
  const headers = { "Content-Type": "application/octet-stream" };
  try {
    for (const [path, status] of [
      ["/ok", 200], ["/302", 302], ["/307", 307], ["/308", 308],
      ["/401", 401], ["/429", 429], ["/503", 503],
    ] as const) {
      const before = calls.length;
      const attempt = { count: 0 as 0 | 1 };
      const response = await sendStrictSttMultipart(base + path, headers, body, null, attempt);
      assert.equal(response.status, status);
      assert.equal(attempt.count, 1);
      assert.deepEqual(calls.slice(before), [path]);
      await assert.rejects(sendStrictSttMultipart(base + path, headers, body, null, attempt));
      assert.deepEqual(calls.slice(before), [path]);
    }
    const beforeDrop = calls.length;
    const drop = { count: 0 as 0 | 1 };
    await assert.rejects(sendStrictSttMultipart(base + "/drop", headers, body, null, drop));
    assert.equal(drop.count, 1);
    assert.deepEqual(calls.slice(beforeDrop), ["/drop"]);

    const controller = new AbortController();
    const beforeAbort = calls.length;
    const aborted = { count: 0 as 0 | 1 };
    onReceived = () => controller.abort();
    await assert.rejects(sendStrictSttMultipart(base + "/abort", headers, body, controller.signal, aborted));
    assert.deepEqual(calls.slice(beforeAbort), ["/abort"]);
    assert.equal(aborted.count, 1);
    const notStarted = { count: 0 as 0 | 1 };
    await assert.rejects(sendStrictSttMultipart(base + "/ok", headers, body, controller.signal, notStarted));
    assert.equal(notStarted.count, 0);
    assert.deepEqual(calls.slice(beforeAbort), ["/abort"]);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

test("strict STT route binds exact model and API-key connection scope; no second socket on failure", async () => {
  const { createServer } = await import("node:http");
  const { useDecollidedMigrationsDir } = await import("./helpers/decollidedMigrationsDir.ts");
  useDecollidedMigrationsDir();
  process.env.API_KEY_SECRET ||= "strict-stt-synthetic-test-secret";
  const { AUDIO_TRANSCRIPTION_PROVIDERS } = await import("../../open-sse/config/audioRegistry.ts");
  const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
  const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
  const { setModelAlias } = await import("../../src/lib/db/models/aliases.ts");
  const { createCombo } = await import("../../src/lib/db/combos.ts");
  const { POST } = await import("../../src/app/api/v1/audio/transcriptions/strict-v1/route.ts");
  const groq = AUDIO_TRANSCRIPTION_PROVIDERS.groq;
  const model = groq.id + "/" + groq.models[1].id;
  const calls: { auth: string | undefined; body: string }[] = [];
  let status = 200;
  const server = createServer(async (req, res) => {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk);
    calls.push({ auth: req.headers.authorization, body: Buffer.concat(chunks).toString() });
    res.writeHead(status, { "Content-Type": "application/json", Location: "/other" });
    res.end(JSON.stringify({ text: "synthetic", duration: 1 }));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const oldUrl = groq.baseUrl;
  const oldFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error("Unexpected fetch in strict STT fixture"); };
  groq.baseUrl = "http://127.0.0.1:" + address.port + "/stt";
  const seed = (name: string) => createProviderConnection({
    provider: groq.id, authType: "apikey", name, apiKey: name,
    isActive: true, testStatus: "active", providerSpecificData: {},
  });
  try {
    const other = await seed("synthetic-other");
    const allowed = await seed("synthetic-allowed");
    const key = await createApiKey("strict-scoped", "machine-strict", [], { allowedConnections: [allowed.id] });
    const deny = await createApiKey("strict-disjoint", "machine-strict", [], {
      allowedConnections: ["00000000-0000-4000-8000-00000000dead"],
    });
    const blockedModel = await createApiKey("strict-model-denied", "machine-strict", [], {
      modelAccessMode: "restricted",
      allowedModels: ["openai/only"],
      allowedConnections: [other.id],
    });
    const make = (name: string, token?: string, url = false) => {
      const fd = new FormData();
      fd.set("model", name);
      fd.set("file", new Blob(["synthetic audio"], { type: "audio/ogg" }), "voice.ogg");
      if (url) fd.set("url", REMOTE_AUDIO_URL);
      return new Request("http://localhost/v1/audio/transcriptions/strict-v1", {
        method: "POST",
        headers: token ? { Authorization: "Bearer " + token } : {},
        body: fd,
      });
    };
    for (const upstreamStatus of [200, 202, 307, 308, 401, 429, 503]) {
      status = upstreamStatus;
      const before = calls.length;
      const result = await POST(make(model, key.key));
      assert.equal(result.headers.get("X-OmniRoute-STT-Contract"), "strict-v1");
      assert.equal(result.headers.get("X-OmniRoute-STT-Attempts"), "1", await result.clone().text());
      assert.equal(result.headers.get("X-OmniRoute-STT-Upstream-Status"), String(upstreamStatus));
      assert.equal(result.headers.get("X-OmniRoute-STT-Provider"), groq.id);
      assert.equal(result.headers.get("X-OmniRoute-STT-Model"), groq.models[1].id);
      assert.equal(result.ok, upstreamStatus === 200);
      assert.equal(calls.length, before + 1);
      assert.equal(calls[before].auth, "Bearer synthetic-allowed");
      assert.ok(calls[before].body.includes(groq.models[1].id));
      if (result.ok) {
        assert.equal(result.headers.get("X-OmniRoute-STT-Duration-Seconds"), "1");
        assert.equal((await result.json()).text, "synthetic");
      } else {
        assert.equal(result.headers.get("X-OmniRoute-Cost-Status"), "unknown");
        assert.doesNotMatch(await result.text(), /synthetic audio|synthetic-allowed/);
      }
    }
    const before = calls.length;
    await setModelAlias("strict-alias", model);
    await createCombo({
      name: "strict-combo", strategy: "priority",
      models: [{ provider: groq.id, model: groq.models[1].id }],
    });
    for (const request of [
      make(model), make(model, "invalid"), make(model, deny.key), make(model, blockedModel.key),
      make("strict-alias", key.key), make("strict-combo", key.key),
      make(groq.id + "/unknown", key.key), make("deepgram/nova-3", key.key),
      make(model, key.key, true),
    ]) {
      const result = await POST(request);
      assert.equal(result.ok, false);
      assert.equal(result.headers.get("X-OmniRoute-STT-Attempts"), "0");
      assert.equal(calls.length, before);
    }
    await setModelAlias(model, groq.id + "/" + groq.models[0].id);
    const shadowed = await POST(make(model, key.key));
    assert.equal(shadowed.headers.get("X-OmniRoute-STT-Attempts"), "0");
    assert.equal(calls.length, before);
  } finally {
    groq.baseUrl = oldUrl;
    globalThis.fetch = oldFetch;
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
});

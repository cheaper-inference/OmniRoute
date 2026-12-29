// Tests for optional modelId fallback on /api/provider-nodes/validate.
// Ports decolua/9router#315 (Doan Minh Tu).
import test from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-validate-modelid-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { setSafeOutboundPinnedFetchTestOverride } =
  await import("../../src/shared/network/safeOutboundFetch.ts");
const providerNodesValidateRoute =
  await import("../../src/app/api/provider-nodes/validate/route.ts");

const originalFetch = globalThis.fetch;
const originalDnsLookup = dns.promises.lookup;

async function resetStorage() {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  (dns.promises as { lookup: unknown }).lookup = originalDnsLookup;
  setSafeOutboundPinnedFetchTestOverride(undefined);
  await resetStorage();
});

test.after(() => {
  globalThis.fetch = originalFetch;
  (dns.promises as { lookup: unknown }).lookup = originalDnsLookup;
  setSafeOutboundPinnedFetchTestOverride(undefined);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type FetchCall = { url: string; init: any };

function installFetchSequence(responses: Array<() => Response | Promise<Response>>) {
  const calls: FetchCall[] = [];
  let i = 0;
  (dns.promises as { lookup: unknown }).lookup = (async (host: string, options?: unknown) =>
    host === "proxy.example.com"
      ? [{ address: "203.0.113.10", family: 4 }]
      : originalDnsLookup(host, options as never)) as typeof dns.promises.lookup;
  setSafeOutboundPinnedFetchTestOverride(() => (input, init) => globalThis.fetch(input, init));
  globalThis.fetch = async (url: any, init: any = {}) => {
    calls.push({ url: String(url), init });
    const factory = responses[i++] ?? responses[responses.length - 1];
    return factory();
  };
  return calls;
}

function validate(body: Record<string, unknown>) {
  return providerNodesValidateRoute.POST(
    new Request("http://localhost/api/provider-nodes/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

test("openai-compatible: modelId fallback to /chat/completions succeeds when /models 404", async () => {
  const calls = installFetchSequence([
    () => new Response("not found", { status: 404 }),
    () => new Response(JSON.stringify({ id: "ok" }), { status: 200 }),
  ]);

  const res = await validate({
    baseUrl: "https://proxy.example.com/v1",
    apiKey: "sk-test",
    type: "openai-compatible",
    modelId: "my-model",
  });

  assert.equal(res.status, 200);
  const data = (await res.json()) as any;
  assert.equal(data.valid, true);
  assert.equal(data.method, "chat");
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url, "https://proxy.example.com/v1/models");
  assert.equal(calls[1].url, "https://proxy.example.com/v1/chat/completions");
  assert.equal(calls[1].init.method, "POST");
  const sent = JSON.parse(calls[1].init.body as string);
  assert.equal(sent.model, "my-model");
  assert.equal(sent.max_tokens, 1);
  assert.deepEqual(sent.messages, [{ role: "user", content: "ping" }]);
});

test("openai-compatible: 401 from /models skips chat fallback even when modelId set", async () => {
  const calls = installFetchSequence([() => new Response("nope", { status: 401 })]);

  const res = await validate({
    baseUrl: "https://proxy.example.com/v1",
    apiKey: "sk-test",
    type: "openai-compatible",
    modelId: "my-model",
  });

  assert.equal(res.status, 200);
  const data = (await res.json()) as any;
  assert.equal(data.valid, false);
  assert.equal(calls.length, 1);
  assert.match(String(data.error), /unauthorized/i);
});

test("openai-compatible: chat fallback failure returns descriptive error", async () => {
  installFetchSequence([
    () => new Response("not found", { status: 404 }),
    () => new Response("bad model", { status: 400 }),
  ]);

  const res = await validate({
    baseUrl: "https://proxy.example.com/v1",
    apiKey: "sk-test",
    type: "openai-compatible",
    modelId: "bad-model",
  });

  assert.equal(res.status, 200);
  const data = (await res.json()) as any;
  assert.equal(data.valid, false);
  assert.equal(data.method, "chat");
  assert.match(String(data.error), /invalid model|bad request/i);
});

test("openai-compatible: without modelId, 404 from /models returns helpful hint", async () => {
  installFetchSequence([() => new Response("nope", { status: 404 })]);

  const res = await validate({
    baseUrl: "https://proxy.example.com/v1",
    apiKey: "sk-test",
    type: "openai-compatible",
  });

  assert.equal(res.status, 200);
  const data = (await res.json()) as any;
  assert.equal(data.valid, false);
  assert.match(String(data.error), /models.*endpoint.*not found|model id/i);
});

// ---------------------------------------------------------------------------
// apiType-aware validation. Before this, the Check button ignored the node's
// apiType and always probed /models then /chat/completions — so an
// audio-transcriptions node was validated against a chat endpoint it does not
// serve, reporting a misleading pass/fail.
// ---------------------------------------------------------------------------

type ValidateResult = { valid: boolean; error?: string | null; method?: string | null };

test("audio-transcriptions: posts a nonempty WAV to the transcription endpoint", async () => {
  const calls = installFetchSequence([
    async () => {
      const last = calls.at(-1);
      const sent = await new Response(last?.init.body, { headers: last?.init.headers }).formData();
      const file = sent.get("file");
      assert.ok(file instanceof File);
      const wav = Buffer.from(await file.arrayBuffer());
      const seconds = wav.readUInt32LE(40) / wav.readUInt32LE(28);
      return seconds < 0.01
        ? Response.json({ error: { message: "Audio file is too short" } }, { status: 400 })
        : Response.json({ text: "" });
    },
  ]);

  const res = await validate({
    baseUrl: "https://proxy.example.com/v1",
    apiKey: "sk-test",
    type: "openai-compatible",
    apiType: "audio-transcriptions",
    modelId: "whisper-1",
  });

  assert.equal(res.status, 200);
  const data = (await res.json()) as ValidateResult;
  assert.equal(data.valid, true, JSON.stringify(data));
  assert.equal(data.method, "audio-transcriptions");
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://proxy.example.com/v1/audio/transcriptions");
  assert.equal(calls[0].init.method, "POST");
  // No chat endpoint may be touched for an audio node.
  assert.ok(!calls.some((c) => c.url.includes("/chat/completions")));
  // The probe uploads a real multipart body carrying the model + an audio file.
  const parsedForm = await new Response(calls[0].init.body, {
    headers: calls[0].init.headers,
  }).formData();
  assert.equal(parsedForm.get("model"), "whisper-1");
  const file = parsedForm.get("file");
  assert.ok(file instanceof File, "expected an audio file part");
  assert.equal(file.name, "omniroute-validation.wav");
  assert.equal(file.type, "audio/wav");
  const wav = Buffer.from(await file.arrayBuffer());
  assert.equal(wav.toString("ascii", 0, 4), "RIFF");
  assert.equal(wav.toString("ascii", 8, 12), "WAVE");
  assert.equal(wav.readUInt32LE(4), wav.length - 8);
  assert.equal(wav.readUInt16LE(20), 1, "PCM format");
  assert.equal(wav.readUInt16LE(22), 1, "mono");
  assert.equal(wav.readUInt16LE(32), wav.readUInt16LE(34) / 8, "one sample per frame");
  assert.equal(wav.readUInt32LE(28), wav.readUInt32LE(24) * wav.readUInt16LE(32));
  assert.equal(wav.toString("ascii", 36, 40), "data");
  assert.equal(wav.readUInt32LE(40), wav.length - 44);
  assert.equal(wav.readUInt32LE(40) / wav.readUInt32LE(28), 0.2);
  assert.ok(
    wav.subarray(44).every((value) => value === 0),
    "only silence is uploaded"
  );
});

test("audio-transcriptions: without modelId, fails fast without any upstream call", async () => {
  const calls = installFetchSequence([() => new Response("unexpected", { status: 200 })]);

  const res = await validate({
    baseUrl: "https://proxy.example.com/v1",
    apiKey: "sk-test",
    type: "openai-compatible",
    apiType: "audio-transcriptions",
  });

  assert.equal(res.status, 200);
  const data = (await res.json()) as ValidateResult;
  assert.equal(data.valid, false);
  assert.match(String(data.error), /model id required/i);
  assert.equal(calls.length, 0);
});

test("audio-transcriptions: upstream failure returns an audio-specific error", async () => {
  installFetchSequence([() => new Response("nope", { status: 401 })]);

  const res = await validate({
    baseUrl: "https://proxy.example.com/v1",
    apiKey: "sk-bad",
    type: "openai-compatible",
    apiType: "audio-transcriptions",
    modelId: "whisper-1",
  });

  const data = (await res.json()) as ValidateResult;
  assert.equal(data.valid, false);
  assert.equal(data.method, "audio-transcriptions");
  assert.match(String(data.error), /unauthorized/i);
});

test("apiType chat keeps the existing /models then /chat/completions flow", async () => {
  const calls = installFetchSequence([
    () => new Response("not found", { status: 404 }),
    () => new Response(JSON.stringify({ id: "ok" }), { status: 200 }),
  ]);

  const res = await validate({
    baseUrl: "https://proxy.example.com/v1",
    apiKey: "sk-test",
    type: "openai-compatible",
    apiType: "chat",
    modelId: "my-model",
  });

  const data = (await res.json()) as ValidateResult;
  assert.equal(data.valid, true);
  assert.equal(data.method, "chat");
  assert.equal(calls[0].url, "https://proxy.example.com/v1/models");
  assert.equal(calls[1].url, "https://proxy.example.com/v1/chat/completions");
});

test("anthropic-compatible: modelId fallback to /chat/completions on 404", async () => {
  const calls = installFetchSequence([
    () => new Response("not found", { status: 404 }),
    () => new Response(JSON.stringify({ id: "ok" }), { status: 200 }),
  ]);

  const res = await validate({
    baseUrl: "https://proxy.example.com/v1",
    apiKey: "sk-anthropic",
    type: "anthropic-compatible",
    modelId: "claude-3-opus",
  });

  assert.equal(res.status, 200);
  const data = (await res.json()) as any;
  assert.equal(data.valid, true);
  assert.equal(data.method, "chat");
  assert.equal(calls.length, 2);
  assert.equal(calls[1].url, "https://proxy.example.com/v1/chat/completions");
  assert.equal(calls[1].init.headers["x-api-key"], "sk-anthropic");
  assert.equal(calls[1].init.headers["anthropic-version"], "2023-06-01");
});

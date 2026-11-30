import assert from "node:assert/strict";
import { appendFileSync } from "node:fs";
import { PassThrough } from "node:stream";
import test from "node:test";
import type { TestContext } from "node:test";
import childProcess from "node:child_process";
import { EventEmitter } from "node:events";
import { syncBuiltinESMExports } from "node:module";
import { handleAudioTranscription } from "../../open-sse/handlers/audioTranscription.ts";
import { proxyFetch } from "../../open-sse/utils/proxyFetch.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

process.env.API_KEY_SECRET ||= "isolated-codex-stt-test-only";
const traceLog = "/tmp/codex-stt-debug.log";
const trace = (message: string) => appendFileSync(traceLog, `${Date.now()} ${message}\n`);
test.after(resetDbInstance);

function transcriptionForm(model = "cx/transcribe", format = "json") {
  const formData = new FormData();
  formData.set("model", model);
  formData.set("response_format", format);
  formData.set("file", new File(["input audio"], "recording.webm", { type: "audio/webm" }));
  return formData;
}

const credentials = {
  apiKey: "must-not-be-used",
  accessToken: "oauth-access",
  providerSpecificData: { workspaceId: "chatgpt-workspace" },
};

const pcm = Buffer.from([1, 2, 3, 4]);

function mockFfmpeg(t: TestContext, { stall = false } = {}) {
  const started = Promise.withResolvers<() => void>();
  const killed = Promise.withResolvers<string>();
  const spawn = t.mock.method(childProcess, "spawn", (command, args) => {
    assert.equal(command, "ffmpeg");
    assert.ok(args.includes("16000"));
    assert.ok(args.includes("pcm_s16le"));
    const child = Object.assign(new EventEmitter(), {
      stdin: new PassThrough(),
      stdout: new PassThrough(),
      stderr: new PassThrough(),
      kill: (signal: string) => {
        killed.resolve(signal);
        setImmediate(() => child.emit("close", null));
        return true;
      },
    });
    child.stdin.resume();
    const finish = () => child.stdout.end(pcm, () => child.emit("close", 0));
    started.resolve(finish);
    if (!stall) child.stdin.once("end", finish);
    return child as unknown as ReturnType<typeof childProcess.spawn>;
  });
  syncBuiltinESMExports();
  t.after(() => {
    spawn.mock.restore();
    syncBuiltinESMExports();
  });
  return { spawn, started: started.promise, killed: killed.promise };
}

test("Codex OAuth transcription uploads only a mono 24 kHz PCM16 WAV", async (t) => {
  mockFfmpeg(t);
  const fetch = t.mock.method(globalThis, "fetch", async (input, init) => {
    assert.equal(String(input), "https://chatgpt.com/backend-api/transcribe");
    assert.ok(init?.body instanceof Uint8Array);
    const request = new Request(input, init);
    assert.equal(request.headers.get("authorization"), "Bearer oauth-access");
    assert.equal(request.headers.get("chatgpt-account-id"), "chatgpt-workspace");
    const multipart = await request.formData();
    assert.deepEqual([...multipart.keys()], ["file"]);
    const file = multipart.get("file");
    assert.ok(file instanceof File);
    assert.equal(file.name, "audio.wav");
    assert.equal(file.type, "audio/wav");
    const wav = Buffer.from(await file.arrayBuffer());
    assert.equal(wav.toString("ascii", 0, 4), "RIFF");
    assert.equal(wav.toString("ascii", 8, 12), "WAVE");
    assert.equal(wav.readUInt16LE(20), 1);
    assert.equal(wav.readUInt16LE(22), 1);
    assert.equal(wav.readUInt32LE(24), 16_000);
    assert.equal(wav.readUInt16LE(34), 16);
    assert.deepEqual(wav.subarray(44), pcm);
    return Response.json({ text: "Olá" });
  });

  const response = await handleAudioTranscription({ formData: transcriptionForm(), credentials });
  const body = await response.json();
  assert.equal(response.status, 200, JSON.stringify(body));
  assert.deepEqual(body, { text: "Olá" });
  assert.equal(fetch.mock.callCount(), 1);
});

test("Codex requires explicit bridge selection and rejects unsupported transcription inputs", async (t) => {
  const { selectAudioBridgeModel } = await import("../../src/lib/guardrails/audioBridgeHelpers.ts");
  const hasCodex = async (model: string) => model === "codex/transcribe";
  assert.equal(await selectAudioBridgeModel("auto", hasCodex), null);
  assert.equal(await selectAudioBridgeModel("codex/transcribe", hasCodex), "codex/transcribe");
  const { spawn } = mockFfmpeg(t);
  const withLanguage = transcriptionForm();
  withLanguage.set("language", "pt");
  const forms = [
    withLanguage,
    transcriptionForm("cx/transcribe", "srt"),
    transcriptionForm("codex/gpt-5"),
  ];
  for (const formData of forms) {
    const response = await handleAudioTranscription({ formData, credentials });
    assert.equal(response.status, 400, await response.text());
  }
  assert.equal(spawn.mock.callCount(), 0);
});

test("a cancelled conversion kills FFmpeg and releases its slot after the process closes", async (t) => {
  const { started, killed } = mockFfmpeg(t, { stall: true });
  const controller = new AbortController();
  const pending = handleAudioTranscription({
    formData: transcriptionForm(),
    credentials,
    signal: controller.signal,
  });
  await started;
  controller.abort();
  assert.equal(await killed, "SIGKILL");
  assert.equal((await pending).status, 499);
});

for (const reason of ["cancel", "timeout"] as const) {
  test(`Codex ${reason} closes an unfinished response body and returns its concurrency slots`, async (t) => {
    mockFfmpeg(t);
    const ready = Promise.withResolvers<void>();
    const controller = new AbortController();
    let bodiesReading = 0;
    let reads = 0;
    let cancelled = 0;
    t.mock.method(globalThis, "fetch", async () => {
      if (++reads > 2) return Response.json({ text: "next request" });
      let reading = false;
      const body = new ReadableStream({
        start: (stream) => stream.enqueue(new TextEncoder().encode('{"text":"')),
        pull: () => {
          if (reading) return;
          reading = true;
          if (++bodiesReading === 2) ready.resolve();
        },
        cancel: () => {
          cancelled++;
        },
      });
      return new Response(body, { headers: { "Content-Type": "application/json" } });
    });
    if (reason === "timeout") t.mock.timers.enable({ apis: ["setTimeout"] });

    const send = () =>
      handleAudioTranscription({
        formData: transcriptionForm(),
        credentials,
        signal: controller.signal,
      });
    const requests = [send(), send()];
    await Promise.race([
      ready.promise,
      ...requests.map((request) =>
        request.then(async (response) => {
          assert.fail(
            `Expected an open upstream body, received ${response.status}: ${await response.text()}`
          );
        })
      ),
    ]);
    assert.equal((await send()).status, 503);
    if (reason === "timeout") t.mock.timers.tick(60_000);
    else controller.abort();
    for (const response of await Promise.all(requests)) {
      assert.equal(response.status, reason === "timeout" ? 504 : 499);
    }
    assert.equal(cancelled, 2);
    const next = await handleAudioTranscription({ formData: transcriptionForm(), credentials });
    assert.deepEqual(await next.json(), { text: "next request" });
  });
}

test("STT route refreshes and persists OAuth through the selected account's relay after fallback", async (t) => {
  trace("STEP start");
  const { createProviderConnection, getProviderConnectionById } =
    await import("../../src/lib/db/providers.ts");
  const { assignProxyToScope, createProxy } = await import("../../src/lib/db/proxies.ts");
  const { createApiKey, updateApiKeyPermissions } = await import("../../src/lib/db/apiKeys.ts");
  const { POST } = await import("../../src/app/api/v1/audio/transcriptions/route.ts");
  trace("STEP imported");
  const { spawn } = mockFfmpeg(t);

  async function createCodexAccount(name: string, priority: number) {
    const account = await createProviderConnection({
      provider: "codex",
      name,
      authType: "oauth",
      isActive: true,
      testStatus: "active",
      priority,
      accessToken: `access-${name}`,
      refreshToken: `refresh-${name}`,
      expiresAt: new Date(Date.now() + 24 * 3600_000).toISOString(),
      providerSpecificData: {
        [name === "first" ? "workspaceId" : "chatgptAccountId"]: `workspace-${name}`,
      },
    });
    const relay = await createProxy({
      name: `Relay ${name}`,
      type: "vercel",
      host: `${name}.example.invalid`,
      port: 443,
      notes: JSON.stringify({ relayAuth: `relay-${name}` }),
    });
    assert.ok(relay);
    await assignProxyToScope("account", account.id, relay.id);
    return account.id;
  }

  trace("STEP accounts");
  const first = await createCodexAccount("first", 1);
  trace(`STEP first ${first}`);
  const second = await createCodexAccount("second", 2);
  trace(`STEP second ${second}`);
  const key = await createApiKey("Codex STT key", "test-codex-stt");
  await updateApiKeyPermissions(key.id, { allowedConnections: [first, second] });

  const relayCalls: string[] = [];
  const relay = async (input: RequestInfo | URL, init?: RequestInit) => {
    const request = new Request(input, init);
    const target = request.headers.get("x-relay-target");
    const relayPath = request.headers.get("x-relay-path");
    const host = new URL(request.url).hostname;
    const account = host.split(".")[0];
    relayCalls.push(`${account} ${relayPath}`);
    trace(`RELAY ${account} ${relayPath} target=${target}`);
    assert.equal(request.headers.get("x-relay-auth"), `relay-${account}`);
    if (relayPath === "/oauth/token") {
      assert.equal(target, "https://auth.openai.com");
      assert.equal(
        new URLSearchParams(await request.text()).get("refresh_token"),
        "refresh-second"
      );
      return Response.json({
        access_token: "renewed-access",
        refresh_token: "rotated-refresh",
        expires_in: 3600,
      });
    }
    assert.equal(target, "https://chatgpt.com");
    assert.equal(relayPath, "/backend-api/transcribe");
    const form = await request.formData();
    assert.deepEqual([...form.keys()], ["file"]);
    assert.equal(request.headers.get("chatgpt-account-id"), `workspace-${account}`);
    const authorization = request.headers.get("authorization");
    if (account === "first") {
      assert.equal(authorization, "Bearer access-first");
      return new Response(null, { status: 429 });
    }
    if (authorization === "Bearer access-second") return new Response(null, { status: 401 });
    assert.equal(authorization, "Bearer renewed-access");
    return Response.json({ text: "Texto pela segunda conta" });
  };
  t.mock.method(globalThis, "fetch", (input, init) =>
    proxyFetch(input, init, { undiciFetch: relay, nativeFetch: relay })
  );
  const send = () =>
    POST(
      new Request("http://localhost/v1/audio/transcriptions", {
        method: "POST",
        headers: { Authorization: `Bearer ${key.key}` },
        body: transcriptionForm("codex/transcribe", "text"),
      })
    );

  trace("STEP send");
  const response = await send();
  trace(`STEP status ${response.status}`);
  assert.equal(response.status, 200, await response.clone().text());
  assert.match(response.headers.get("content-type") ?? "", /^text\/plain/);
  assert.equal(await response.text(), "Texto pela segunda conta");
  assert.equal(spawn.mock.callCount(), 1);
  assert.deepEqual(relayCalls, [
    "first /backend-api/transcribe",
    "second /backend-api/transcribe",
    "second /oauth/token",
    "second /backend-api/transcribe",
  ]);
  assert.equal((await getProviderConnectionById(second))?.refreshToken, "rotated-refresh");

  relayCalls.length = 0;
  await updateApiKeyPermissions(key.id, { allowedConnections: [first] });
  assert.equal((await send()).status, 429);
  assert.deepEqual(relayCalls, ["first /backend-api/transcribe"]);
});

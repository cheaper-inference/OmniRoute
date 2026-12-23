import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { runApiCommand } = await import("../../bin/cli/api.mjs");

const GLOBAL_OPTS = { baseUrl: "http://127.0.0.1:20128", apiKey: "fixture-key" };
const ORIGINAL_FETCH = globalThis.fetch;
const ORIGINAL_CLI_TOKEN = process.env.OMNIROUTE_CLI_TOKEN;

test.beforeEach(() => {
  process.env.OMNIROUTE_CLI_TOKEN = "fixture-cli-token";
});

test.afterEach(() => {
  globalThis.fetch = ORIGINAL_FETCH;
  if (ORIGINAL_CLI_TOKEN === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
  else process.env.OMNIROUTE_CLI_TOKEN = ORIGINAL_CLI_TOKEN;
});

function captureEmitted() {
  const emitted: Array<{ data: unknown; opts: unknown }> = [];
  const emitFn = (data: unknown, opts: unknown) => emitted.push({ data, opts });
  return { emitted, emitFn };
}

test("runApiCommand treats 204 No Content as a successful empty response", async () => {
  globalThis.fetch = (async () => new Response(null, { status: 204 })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await runApiCommand("/api/settings/auto-start", { method: "POST" }, GLOBAL_OPTS, emitFn);

  assert.deepEqual(emitted[0]?.data, { ok: true, status: 204 });
});

test("runApiCommand keeps JSON success decoding unchanged", async () => {
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ items: [1, 2] }), {
      status: 200,
      headers: { "content-type": "application/json; charset=utf-8" },
    })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await runApiCommand("/api/items", { method: "GET" }, GLOBAL_OPTS, emitFn);

  assert.deepEqual(emitted[0]?.data, { items: [1, 2] });
});

test("runApiCommand writes binary success responses to --out-file", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "audio.mp3");
  const bytes = Buffer.from([0x49, 0x44, 0x33, 0x04, 0x00, 0xff]);
  globalThis.fetch = (async () =>
    new Response(bytes, {
      status: 200,
      headers: { "content-type": "audio/mpeg" },
    })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await runApiCommand("/api/v1/audio/speech", { method: "POST", outFile }, GLOBAL_OPTS, emitFn);

  assert.deepEqual(readFileSync(outFile), bytes);
  assert.deepEqual(emitted[0]?.data, {
    ok: true,
    saved: outFile,
    bytes: bytes.length,
    contentType: "audio/mpeg",
  });
});

test("runApiCommand keeps artifact downloads binary even when their content-type is JSON", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "artifact.json");
  const raw = '{"artifact":"raw-bytes-not-a-json-response"}';
  globalThis.fetch = (async () =>
    new Response(raw, {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await runApiCommand(
    "/api/v1/fal/jobs/job-1",
    { method: "GET", binary: true, outFile },
    GLOBAL_OPTS,
    emitFn
  );

  assert.equal(readFileSync(outFile, "utf8"), raw);
  assert.deepEqual(emitted[0]?.data, {
    ok: true,
    saved: outFile,
    bytes: Buffer.byteLength(raw),
    contentType: "application/json",
  });
});

test("runApiCommand streams SSE success responses to --out-file", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "events.txt");
  const body = "data: one\n\ndata: two\n\n";
  globalThis.fetch = (async () =>
    new Response(body, {
      status: 200,
      headers: { "content-type": "text/event-stream" },
    })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await runApiCommand("/api/services/x/logs", { method: "GET", outFile }, GLOBAL_OPTS, emitFn);

  assert.equal(readFileSync(outFile, "utf8"), body);
  assert.deepEqual(emitted[0]?.data, {
    ok: true,
    saved: outFile,
    contentType: "text/event-stream",
  });
});

test("runApiCommand forwards FormData and raw Buffer bodies without JSON serialization", async () => {
  const captures: Array<{ body: unknown; contentType: string | null }> = [];
  globalThis.fetch = (async (_input: string | URL | Request, init?: RequestInit) => {
    captures.push({
      body: init?.body,
      contentType: new Headers(init?.headers).get("content-type"),
    });
    return new Response("{}", {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  const { emitFn } = captureEmitted();

  const form = new FormData();
  form.append("file", new Blob(["audio-bytes"]), "clip.wav");
  form.append("model", "whisper-1");
  await runApiCommand(
    "/api/v1/audio/transcriptions",
    { method: "POST", body: form },
    GLOBAL_OPTS,
    emitFn
  );

  const raw = Buffer.from("PK\x03\x04raw-zip");
  await runApiCommand(
    "/api/providers/claude-auth/zip-extract",
    { method: "POST", body: raw, headers: { "content-type": "application/zip" } },
    GLOBAL_OPTS,
    emitFn
  );

  assert.ok(captures[0]?.body instanceof FormData);
  assert.equal(captures[0]?.contentType, null);
  assert.ok(Buffer.isBuffer(captures[1]?.body));
  assert.deepEqual(captures[1]?.body, raw);
  assert.equal(captures[1]?.contentType, "application/zip");
});

test("runApiCommand forwards custom headers", async () => {
  let capturedHeaders: Headers | null = null;
  globalThis.fetch = (async (_input: string | URL | Request, init?: RequestInit) => {
    capturedHeaders = new Headers(init?.headers);
    return new Response("{}", {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  const { emitFn } = captureEmitted();

  await runApiCommand(
    "/api/cli-tools/config",
    {
      method: "GET",
      headers: { "x-omniroute-config-api-key": "config-secret" },
    },
    GLOBAL_OPTS,
    emitFn
  );

  assert.equal(capturedHeaders?.get("x-omniroute-config-api-key"), "config-secret");
});

import test from "node:test";
import assert from "node:assert/strict";
import {
  chmodSync,
  lstatSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  rmSync,
  readFileSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const { getUploadMeta, resolveRunApiTimeout, runApiCommand } =
  await import("../../bin/cli/api.mjs");

const GLOBAL_OPTS = { baseUrl: "http://127.0.0.1:20128", apiKey: "fixture-key" };
const ORIGINAL_FETCH = globalThis.fetch;
const ORIGINAL_CLI_TOKEN = process.env.OMNIROUTE_CLI_TOKEN;
const ORIGINAL_EXIT_CODE = process.exitCode;

test.beforeEach(() => {
  process.env.OMNIROUTE_CLI_TOKEN = "fixture-cli-token";
});

test.afterEach(() => {
  globalThis.fetch = ORIGINAL_FETCH;
  process.exitCode = ORIGINAL_EXIT_CODE;
  if (ORIGINAL_CLI_TOKEN === undefined) delete process.env.OMNIROUTE_CLI_TOKEN;
  else process.env.OMNIROUTE_CLI_TOKEN = ORIGINAL_CLI_TOKEN;
});

function captureEmitted() {
  const emitted: Array<{ data: unknown; opts: unknown }> = [];
  const emitFn = (data: unknown, opts: unknown) => emitted.push({ data, opts });
  return { emitted, emitFn };
}

test("runApiCommand writes raw JSON success responses to --out-file", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "response.json");
  const body = '{"id":"chatcmpl-1","choices":[]}';
  globalThis.fetch = (async () =>
    new Response(body, {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await runApiCommand("/api/v1/chat/completions", { method: "POST", outFile }, GLOBAL_OPTS, emitFn);

  assert.equal(readFileSync(outFile, "utf8"), body);
  assert.deepEqual(emitted[0]?.data, {
    ok: true,
    saved: outFile,
    bytes: Buffer.byteLength(body),
    contentType: "application/json",
  });
});

test("runApiCommand sets a failing process exit code for HTTP error responses", async () => {
  globalThis.fetch = (async () =>
    new Response("upstream failure", {
      status: 400,
      headers: { "content-type": "text/plain" },
    })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await runApiCommand("/api/pricing/sync", { method: "POST", body: {} }, GLOBAL_OPTS, emitFn);

  assert.equal(process.exitCode, 2);
  assert.equal(emitted[0]?.data, "upstream failure");
});

test("runApiCommand treats 204 No Content as a successful empty response", async () => {
  globalThis.fetch = (async () => new Response(null, { status: 204 })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await runApiCommand("/api/settings/auto-start", { method: "POST" }, GLOBAL_OPTS, emitFn);

  assert.deepEqual(emitted[0]?.data, { ok: true, status: 204 });
});

test("runApiCommand creates empty --out-file for 204 responses", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "empty.bin");
  globalThis.fetch = (async () => new Response(null, { status: 204 })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await runApiCommand("/api/settings/auto-start", { method: "POST", outFile }, GLOBAL_OPTS, emitFn);

  assert.equal(readFileSync(outFile).length, 0);
  assert.equal(statSync(outFile).mode & 0o777, 0o600);
  assert.deepEqual(emitted[0]?.data, {
    ok: true,
    saved: outFile,
    bytes: 0,
    status: 204,
    contentType: "",
  });
});

test("runApiCommand rejects a directory --out-file target before sending the request", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "target-dir");
  mkdirSync(outFile);
  let fetchCalls = 0;
  globalThis.fetch = (async () => {
    fetchCalls += 1;
    return new Response('{"ok":true}', {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await assert.rejects(
    runApiCommand("/api/items", { method: "GET", outFile }, GLOBAL_OPTS, emitFn),
    /--out-file target is a directory/
  );

  assert.equal(fetchCalls, 0);
  assert.deepEqual(emitted, []);
  assert.deepEqual(readdirSync(workDir), ["target-dir"]);
});

test("runApiCommand rejects a symbolic-link --out-file target before sending the request", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const targetFile = join(workDir, "real.json");
  writeFileSync(targetFile, "original");
  const outFile = join(workDir, "link.json");
  symlinkSync(targetFile, outFile);
  let fetchCalls = 0;
  globalThis.fetch = (async () => {
    fetchCalls += 1;
    return new Response('{"ok":true}', {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await assert.rejects(
    runApiCommand("/api/items", { method: "GET", outFile }, GLOBAL_OPTS, emitFn),
    /--out-file target is a symbolic link/
  );

  assert.equal(fetchCalls, 0);
  assert.deepEqual(emitted, []);
  assert.equal(lstatSync(outFile).isSymbolicLink(), true);
  assert.equal(readFileSync(targetFile, "utf8"), "original");
  assert.deepEqual(readdirSync(workDir).sort(), ["link.json", "real.json"]);
});

test("runApiCommand rejects --out-file in a missing parent directory before sending the request", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "missing", "out.json");
  let fetchCalls = 0;
  globalThis.fetch = (async () => {
    fetchCalls += 1;
    return new Response('{"ok":true}', {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await assert.rejects(
    runApiCommand("/api/items", { method: "GET", outFile }, GLOBAL_OPTS, emitFn),
    /--out-file parent directory does not exist/
  );

  assert.equal(fetchCalls, 0);
  assert.deepEqual(emitted, []);
  assert.deepEqual(readdirSync(workDir), []);
});

test("runApiCommand removes the temp sibling when the final rename fails", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "out.bin");
  const stream = new ReadableStream({
    pull(controller) {
      controller.enqueue(new TextEncoder().encode("chunk"));
      // The target becomes a directory after the preflight (pull runs while
      // the body is being consumed) but before the temp sibling is renamed
      // into place.
      mkdirSync(outFile);
      controller.close();
    },
  });
  globalThis.fetch = (async () =>
    new Response(stream, {
      status: 200,
      headers: { "content-type": "application/octet-stream" },
    })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await assert.rejects(
    runApiCommand("/api/items", { method: "GET", outFile }, GLOBAL_OPTS, emitFn),
    /EISDIR|ENOTDIR|EPERM/
  );

  assert.deepEqual(emitted, []);
  assert.deepEqual(readdirSync(workDir), ["out.bin"]);
});

test("runApiCommand preserves whitespace-only bodies and uses owner-only output files", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "whitespace.txt");
  const body = "  \n\t";
  globalThis.fetch = (async () =>
    new Response(body, {
      status: 200,
      headers: { "content-type": "text/plain" },
    })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();

  await runApiCommand("/api/items", { method: "GET", outFile }, GLOBAL_OPTS, emitFn);

  assert.equal(readFileSync(outFile, "utf8"), body);
  assert.equal(statSync(outFile).mode & 0o777, 0o600);
  assert.deepEqual(emitted[0]?.data, {
    ok: true,
    saved: outFile,
    bytes: Buffer.byteLength(body),
    contentType: "text/plain",
  });
});

test("runApiCommand prints attachment responses raw instead of parsing them", async (t) => {
  const raw = '{"version":1,"exported":true}';
  globalThis.fetch = (async () =>
    new Response(raw, {
      status: 200,
      headers: {
        "content-type": "application/json",
        "content-disposition": 'attachment; filename="settings.json"',
      },
    })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();
  const written: Buffer[] = [];
  const stdoutMock = t.mock.method(process.stdout, "write", (chunk: unknown) => {
    written.push(Buffer.from(chunk as Buffer));
    return true;
  });

  await runApiCommand("/api/settings/export", { method: "GET" }, GLOBAL_OPTS, emitFn);
  stdoutMock.mock.restore();

  assert.equal(written[0]?.toString("utf8"), raw);
  assert.equal(emitted.length, 0);
  assert.equal(process.exitCode, undefined);
});

test("runApiCommand streams binary responses and waits for stdout backpressure", async (t) => {
  const chunks = [Buffer.from([1, 2, 3]), Buffer.from([4, 5])];
  globalThis.fetch = (async () =>
    new Response(
      new ReadableStream({
        start(controller) {
          for (const chunk of chunks) controller.enqueue(new Uint8Array(chunk));
          controller.close();
        },
      }),
      {
        status: 200,
        headers: { "content-type": "application/octet-stream" },
      }
    )) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();
  const written: Buffer[] = [];
  t.mock.method(process.stdout, "write", (chunk: unknown) => {
    written.push(Buffer.from(chunk as Buffer));
    queueMicrotask(() => process.stdout.emit("drain"));
    return false;
  });

  await runApiCommand("/api/artifact", { method: "GET" }, GLOBAL_OPTS, emitFn);

  const expected = Buffer.concat(chunks);
  assert.deepEqual(Buffer.concat(written), expected);
  assert.equal(emitted.length, 0);
});

test("runApiCommand rejects binary stdout writes when stdout closes instead of draining", async (t) => {
  globalThis.fetch = (async () =>
    new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(new Uint8Array([1, 2, 3]));
          controller.close();
        },
      }),
      {
        status: 200,
        headers: { "content-type": "application/octet-stream" },
      }
    )) as typeof fetch;
  const { emitFn } = captureEmitted();
  // Invoke only the close listeners the runner registers (emitting a real
  // "close" on process.stdout would also reach the test reporter's listeners).
  const priorCloseListeners = new Set(process.stdout.listeners("close"));
  const stdoutMock = t.mock.method(process.stdout, "write", () => {
    queueMicrotask(() => {
      for (const listener of process.stdout.listeners("close")) {
        if (!priorCloseListeners.has(listener)) listener.call(process.stdout);
      }
    });
    return false;
  });

  const run = runApiCommand("/api/artifact", { method: "GET" }, GLOBAL_OPTS, emitFn);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const settled = await Promise.race([
    run.then(
      () => "resolved",
      (error: unknown) => (error instanceof Error ? error.message : String(error))
    ),
    new Promise<string>((resolve) => {
      timer = setTimeout(() => resolve("timed-out"), 2_000);
    }),
  ]);
  if (timer) clearTimeout(timer);
  stdoutMock.mock.restore();

  assert.match(settled, /stdout closed/i);
});

test("runApiCommand parses JSON when content-disposition is inline with an attachment filename", async (t) => {
  globalThis.fetch = (async () =>
    new Response('{"inline":true}', {
      status: 200,
      headers: {
        "content-type": "application/json",
        "content-disposition": 'inline; filename="attachment.json"',
      },
    })) as typeof fetch;
  const { emitted, emitFn } = captureEmitted();
  const written: Buffer[] = [];
  const stdoutMock = t.mock.method(process.stdout, "write", (chunk: unknown) => {
    written.push(Buffer.from(chunk as Buffer));
    return true;
  });

  await runApiCommand("/api/items", { method: "GET" }, GLOBAL_OPTS, emitFn);
  stdoutMock.mock.restore();

  assert.deepEqual(emitted[0]?.data, { inline: true });
  assert.equal(written.length, 0);
});

test("runApiCommand preserves the previous --out-file when a binary stream fails mid-response", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "artifact.bin");
  writeFileSync(outFile, "previous-contents");
  globalThis.fetch = (async () =>
    new Response(
      new ReadableStream({
        start(controller) {
          controller.enqueue(new Uint8Array([1, 2, 3]));
          queueMicrotask(() => controller.error(new Error("stream broke")));
        },
      }),
      {
        status: 200,
        headers: { "content-type": "application/octet-stream" },
      }
    )) as typeof fetch;
  const { emitFn } = captureEmitted();

  await assert.rejects(
    runApiCommand("/api/artifact", { method: "GET", outFile }, GLOBAL_OPTS, emitFn),
    /stream broke/
  );

  assert.equal(readFileSync(outFile, "utf8"), "previous-contents");
  assert.deepEqual(readdirSync(workDir), ["artifact.bin"]);
});

test("runApiCommand replaces a pre-existing --out-file with owner-only permissions", async (t) => {
  const workDir = mkdtempSync(join(tmpdir(), "omniroute-cli-runner-"));
  t.after(() => rmSync(workDir, { recursive: true, force: true }));
  const outFile = join(workDir, "existing.json");
  writeFileSync(outFile, "stale");
  chmodSync(outFile, 0o644);
  globalThis.fetch = (async () =>
    new Response('{"fresh":true}', {
      status: 200,
      headers: { "content-type": "application/json" },
    })) as typeof fetch;
  const { emitFn } = captureEmitted();

  await runApiCommand("/api/items", { method: "GET", outFile }, GLOBAL_OPTS, emitFn);

  assert.equal(readFileSync(outFile, "utf8"), '{"fresh":true}');
  assert.equal(statSync(outFile).mode & 0o777, 0o600);
  assert.deepEqual(readdirSync(workDir), ["existing.json"]);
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

test("getUploadMeta preserves uploaded filenames and derives MIME types", () => {
  assert.deepEqual(getUploadMeta("/tmp/audio/sample.mp3"), {
    filename: "sample.mp3",
    contentType: "audio/mpeg",
  });
  assert.deepEqual(getUploadMeta("C:\\uploads\\clip.WAV"), {
    filename: "clip.WAV",
    contentType: "audio/wav",
  });
  assert.deepEqual(getUploadMeta("/tmp/blob.unknown"), {
    filename: "blob.unknown",
    contentType: "application/octet-stream",
  });
});

test("resolveRunApiTimeout forwards only explicit positive timeout values", () => {
  assert.equal(resolveRunApiTimeout({ timeout: "180000" }), 180000);
  assert.equal(resolveRunApiTimeout({ timeout: 250 }), 250);
  assert.equal(resolveRunApiTimeout({}), undefined);
  assert.equal(resolveRunApiTimeout({ timeout: undefined }), undefined);
  assert.equal(resolveRunApiTimeout({ timeout: " " }), undefined);
  assert.equal(resolveRunApiTimeout({ timeout: "abc" }), undefined);
});

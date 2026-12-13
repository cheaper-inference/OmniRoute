import assert from "node:assert/strict";
import { channel } from "node:diagnostics_channel";
import { once } from "node:events";
import fs, { copyFileSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Writable } from "node:stream";
import { after, test } from "node:test";
import { pathToFileURL } from "node:url";
import { Worker } from "node:worker_threads";
import { gzipSync } from "node:zlib";

const source = new URL("../../../scripts/patches/runtime/", import.meta.url);
const fixture = mkdtempSync(join(tmpdir(), "omniroute cache diagnostics "));
after(() => rmSync(fixture, { recursive: true, force: true }));

// Preloads resolve their dependencies from the installed CLI layout.
function fixtureModule(directory) {
  const cli = join(fixture, directory, "bin", "cli");
  const runtime = join(cli, "runtime");
  mkdirSync(runtime, { recursive: true });
  for (const name of ["cacheDiagnostics.mjs", "tokenBreakdown.mjs"]) {
    copyFileSync(new URL(name, source), join(runtime, name));
  }
  copyFileSync(
    new URL("../../../bin/cli/data-dir.mjs", import.meta.url),
    join(cli, "data-dir.mjs")
  );
  return pathToFileURL(join(runtime, "cacheDiagnostics.mjs")).href;
}

const { installCacheDiagnostics } = await import(fixtureModule("observer"));
const publish = (name, data) => channel(`undici:request:${name}`).publish(data);

function beginRequest() {
  const request = {
    origin: "https://api.openai.com",
    path: "/v1/responses",
    method: "POST",
    headers: [],
  };
  publish("create", { request });
  return request;
}

function send(request, value) {
  publish("bodyChunkSent", { request, chunk: Buffer.from(value) });
  publish("bodySent", { request });
}

function observe(t, tokenBreakdown = false) {
  const rows = [];
  t.after(installCacheDiagnostics({ emit: (row) => rows.push(row), tokenBreakdown }));
  return rows;
}

function finishResponse({ headers = [], chunks = [], outcome = "trailers" }) {
  const request = beginRequest();
  publish("headers", { request, response: { statusCode: 200, headers } });
  for (const chunk of chunks) publish("bodyChunkReceived", { request, chunk });
  publish(outcome, { request });
}

const jsonUsage = (inputTokens) => JSON.stringify({ usage: { input_tokens: inputTokens } });
const event = (inputTokens, newline = "\n") =>
  `data: ${jsonUsage(inputTokens)}${newline}${newline}`;

test("recognizes JSON usage in HTTP/2 headers and raw HTTP/1.1 headers", (t) => {
  const rows = observe(t);
  const type = "application/json; charset=utf-8";
  const headers = [{ "content-type": type }, [Buffer.from("Content-Type"), Buffer.from(type)]];
  for (const header of headers) finishResponse({ headers: header, chunks: [jsonUsage(17)] });
  assert.deepEqual(
    rows.map((row) => row.usage?.input_tokens),
    [17, 17]
  );
  assert.ok(rows.every((row) => row.status === 200 && !row.responseEncodingUnsupported));
});

test("prioritizes non-identity encoding in both header shapes and orders", (t) => {
  const rows = observe(t);
  const compressed = gzipSync(jsonUsage(17));
  const headers = [
    [Buffer.from("Content-Encoding"), Buffer.from("gzip"), "Content-Type", "application/json"],
    ["Content-Type", "application/json", "Content-Encoding", "gzip"],
    { "Content-Type": "application/json", "Content-Encoding": ["identity", "gzip"] },
  ];
  for (const header of headers) finishResponse({ headers: header, chunks: [compressed] });
  finishResponse({
    headers: { "content-type": "application/json", "content-encoding": "Identity" },
    chunks: [jsonUsage(22)],
  });
  assert.deepEqual(
    rows.map((row) => row.responseEncodingUnsupported),
    [true, true, true, false]
  );
  assert.deepEqual(
    rows.map((row) => row.usage?.input_tokens ?? null),
    [null, null, null, 22]
  );
});

test("retains complete SSE events and discards unfinished events on close or error", (t) => {
  const rows = observe(t);
  const partial = `data: ${jsonUsage(97)}`;
  finishResponse({ chunks: [event(19), partial + "\n"], outcome: "error" });
  finishResponse({ chunks: [partial] });
  finishResponse({ chunks: [event(27, "\r"), partial + "\r"] });
  finishResponse({ chunks: [`data: ${jsonUsage(31)}\r`, "\n\r", "\n" + partial] });
  assert.deepEqual(
    rows.map((row) => row.usage?.input_tokens ?? null),
    [19, null, 27, 31]
  );
  assert.equal(rows[0].outcome, "transport_error");
});

test("drops a whole SSE event when one wire line exceeds the diagnostic limit", (t) => {
  const rows = observe(t);
  const longLine = "x".repeat(256 * 1024);
  finishResponse({ chunks: [`data: ${jsonUsage(17)}\ndata: ${longLine}\n\n`] });
  finishResponse({
    chunks: [`data: ${longLine}\n`, event(89), event(43)],
  });
  assert.deepEqual(
    rows.map((row) => row.usage?.input_tokens ?? null),
    [null, 43]
  );
});

test("bounds multi-line SSE payloads and empty data fields", (t) => {
  const rows = observe(t);
  const first = "{".padEnd(128 * 1024);
  const last = '"usage":{"input_tokens":89}}'.padEnd(128 * 1024);
  finishResponse({
    chunks: [`data: ${first}\ndata: ${last}\n\n`],
  });
  finishResponse({
    chunks: ["data:\n".repeat(4097), event(79)],
  });
  const multibyte = JSON.stringify({
    usage: { input_tokens: 73 },
    padding: "é".repeat(128 * 1024),
  });
  finishResponse({ chunks: [`data: ${multibyte}\n\n`] });
  finishResponse({
    chunks: ["data:\n".repeat(4097), event(79), event(59)],
  });
  assert.deepEqual(
    rows.map((row) => row.usage?.input_tokens ?? null),
    [null, null, null, 59]
  );
});

test("keeps successfully parsed unsupported request bodies distinct from invalid JSON", (t) => {
  const rows = observe(t, true);
  for (const body of ["[]", "null", "42", '"message"', "["]) {
    const request = beginRequest();
    send(request, body);
    publish("trailers", { request });
  }
  assert.deepEqual(
    rows.filter((row) => row.phase === "token_breakdown").map((row) => row.state),
    ["unsupported_body", "unsupported_body", "unsupported_body", "unsupported_body", "invalid_json"]
  );
  assert.deepEqual(
    rows.filter((row) => row.phase === "sent").map((row) => row.request.bodyState),
    ["parsed", "parsed", "parsed", "parsed", "invalid_json"]
  );
});

test("compares top-level and nested additional tool definitions", (t) => {
  const rows = observe(t);
  for (const name of ["first", "first", "second"]) {
    const request = beginRequest();
    send(
      request,
      JSON.stringify({
        model: "gpt-test",
        tools: [{ type: "web_search" }],
        input: [
          { type: "additional_tools", role: "developer", tools: [{ type: "function", name }] },
          {
            type: "additional_tools",
            role: "developer",
            tools: [{ type: "custom", name: "plain" }],
          },
        ],
      })
    );
    publish("trailers", { request });
  }
  const sent = rows.filter((row) => row.phase === "sent");
  assert.deepEqual(
    sent.map((row) => row.request.toolsCount),
    [3, 3, 3]
  );
  assert.deepEqual(
    sent.map((row) => row.comparison?.toolsSame ?? null),
    [null, true, false]
  );
});

test("recovers from backpressure and stops subscriptions and the worker at the file limit", async (t) => {
  const requests = channel("undici:request:create");
  assert.equal(requests.hasSubscribers, false);
  const fileLimit = 10 * 1024 * 1024;
  let resume;
  let bytes = 0;
  let holdStartup = true;
  const sink = new Writable({
    highWaterMark: 1024,
    write(chunk, _encoding, done) {
      bytes += chunk.length;
      if (holdStartup) {
        holdStartup = false;
        resume = done;
      } else {
        done();
      }
    },
  });
  const entry = fixtureModule("preload");
  const beforeExit = new Set(process.listeners("beforeExit"));
  const terminate = t.mock.method(Worker.prototype, "terminate");
  t.after(async () => {
    for (const stop of process.listeners("beforeExit")) {
      if (beforeExit.has(stop)) continue;
      process.removeListener("beforeExit", stop);
      stop();
    }
    resume?.();
    sink.destroy();
    await Promise.all(terminate.mock.calls.map(({ result }) => result));
  });

  const filename = t.mock.method(fs, "createWriteStream", () => sink);
  const env = {
    DATA_DIR: join(fixture, "data"),
    OMNIROUTE_CACHE_DIAGNOSTICS: "1",
    OMNIROUTE_TOKEN_BREAKDOWN: "1",
  };
  const originalEnv = Object.entries(env).map(([key]) => [key, process.env[key]]);
  Object.assign(process.env, env);
  process.execArgv.push(entry);
  syncBuiltinESMExports();
  try {
    await import(entry);
  } finally {
    filename.mock.restore();
    syncBuiltinESMExports();
    process.execArgv.pop();
    for (const [key, value] of originalEnv) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
  }

  for (let i = 0; i < 10; i++) finishResponse({});
  assert.equal(sink.writableNeedDrain, true);
  const stalled = sink.writableLength;
  finishResponse({});
  assert.equal(sink.writableLength, stalled);
  assert.equal(requests.hasSubscribers, true);

  const drained = once(sink, "drain");
  resume();
  resume = null;
  await drained;
  const bytesBefore = bytes;
  finishResponse({});
  assert.ok(bytes > bytesBefore);

  const activeRequest = beginRequest();
  send(activeRequest, '{"input":"fixture"}');
  assert.equal(terminate.mock.callCount(), 0);

  for (let i = 0; i < 50000 && requests.hasSubscribers; i++) {
    const before = bytes;
    finishResponse({});
    if (bytes === before) break;
  }
  assert.equal(requests.hasSubscribers, false);
  assert.equal(sink.writableEnded, true);
  assert.ok(bytes <= fileLimit && bytes >= fileLimit - 512);
  assert.equal(terminate.mock.callCount(), 1);
  await terminate.mock.calls[0].result;

  const completeBytes = bytes;
  finishResponse({});
  assert.equal(bytes, completeBytes);
});

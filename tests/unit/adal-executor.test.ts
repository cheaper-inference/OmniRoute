/**
 * AdalExecutor unit tests.
 *
 * Pure helpers (`buildAdalPrompt`, `extractAdalAnswer`, `resolveAdalModel`) are
 * tested directly. For `execute()`, a disposable Node fixture stands in for the
 * `adal` CLI (pointed at via `ADAL_BIN`) — CI never needs the real AdaL binary.
 * The fixture reads `--prompt-file` and echoes its length so the test proves the
 * prompt round-trips through the temp-file path (the whole point of not putting
 * the prompt in argv).
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { writeNodeCliFixture } from "../helpers/nodeCliFixture.ts";

const {
  AdalExecutor,
  buildAdalPrompt,
  extractAdalAnswer,
  extractAdalStdoutError,
  resolveAdalModel,
  resolveAdalBin,
} = await import("@omniroute/open-sse/executors/adal");

const TMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-adal-test-"));

function writeFakeBin(name: string, script: string): string {
  return writeNodeCliFixture(TMP_DIR, name, script);
}

// Minimal OpenAI SSE chunk shape — replaces `any` in the parsing helpers.
type SseChunk = {
  choices?: Array<{
    delta?: { content?: string };
    finish_reason?: string | null;
  }>;
};

function parseSseData(text: string): SseChunk[] {
  return text
    .split("\n")
    .filter((l) => l.startsWith("data:"))
    .map((l) => l.slice(5).trim())
    .filter((p) => p && p !== "[DONE]")
    .map((p) => JSON.parse(p) as SseChunk)
    .filter((e) => e && typeof e === "object");
}

function sseContent(deltas: SseChunk[]): string {
  return deltas
    .map((e) => e.choices?.[0]?.delta?.content ?? "")
    .join("");
}

// ─── fake adal CLI fixtures (stand-ins, CI never needs the real binary) ─────

// json mode: echoes the prompt length into a JSON answer.
const ADAL_ECHO_FIXTURE = `
const fs = require("node:fs");
const args = process.argv.slice(2);
let promptFile = "";
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--prompt-file") promptFile = args[i + 1];
}
const prompt = promptFile ? fs.readFileSync(promptFile, "utf8") : "";
process.stdout.write(JSON.stringify({ answer: "PROMPTLEN=" + prompt.length }));
process.exit(0);
`;

// stream-json mode: `answer` event then `complete` (exit 0), like the real
// `adal -o stream-json` (https://docs.sylph.ai/integration/event-stream/).
const ADAL_STREAM_FIXTURE = `
const fs = require("node:fs");
const args = process.argv.slice(2);
let promptFile = "";
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--prompt-file") promptFile = args[i + 1];
}
const prompt = promptFile ? fs.readFileSync(promptFile, "utf8") : "";
process.stdout.write(JSON.stringify({ type: "answer", content: "PROMPTLEN=" + prompt.length }) + "\\n");
process.stdout.write(JSON.stringify({ type: "complete", exit_code: 0, session_id: "s1", model: "openai-gpt-6-luna" }) + "\\n");
process.exit(0);
`;

// stream-json run error: `error` event then `complete` with exit_code 1.
const ADAL_STREAM_ERROR_FIXTURE = `
process.stdout.write(JSON.stringify({ type: "error", message: "auth check failed" }) + "\\n");
process.stdout.write(JSON.stringify({ type: "complete", exit_code: 1, session_id: "s2", model: "openai-gpt-6-luna" }) + "\\n");
process.exit(1);
`;

// stream-json success with NO answer event (empty stream edge case).
const ADAL_STREAM_EMPTY_FIXTURE = `
process.stdout.write(JSON.stringify({ type: "complete", exit_code: 0, session_id: "s3" }) + "\\n");
process.exit(0);
`;

// json mode, multi-byte answer written across two stdout chunks with the split
// landing INSIDE a "€" (0xE2 0x82 0xAC) — proves incremental UTF-8 decoding
// (per-chunk toString("utf8") would corrupt the character).
const ADAL_UTF8_FIXTURE = `
const payload = JSON.stringify({ answer: "h\\u00e9llo \\u20ac\\ud83d\\udcb0 world" });
const bytes = Buffer.from(payload, "utf8");
const split = 8; // splits the euro sign mid-code-point
process.stdout.write(bytes.subarray(0, split));
setTimeout(() => {
  process.stdout.write(bytes.subarray(split), () => process.exit(0));
}, 30);
`;

// json mode, non-zero exit with a structured JSON error on stdout (the shape
// AdaL documents for auth/model/quota failures).
const ADAL_JSON_ERROR_FIXTURE = `
process.stdout.write(JSON.stringify({ success: false, error: "invalid api key", exit_code: 1 }));
process.exit(1);
`;

// ─── buildAdalPrompt ─────────────────────────────────────────────────────────

test("buildAdalPrompt flattens roles into labelled blocks", () => {
  const prompt = buildAdalPrompt([
    { role: "system", content: "be terse" },
    { role: "user", content: "hello" },
    { role: "assistant", content: "hi" },
    { role: "user", content: "and" },
  ]);
  assert.match(prompt, /\[System\]\nbe terse/);
  assert.match(prompt, /\[User\]\nhello/);
  assert.match(prompt, /\[Assistant\]\nhi/);
});

test("buildAdalPrompt joins array content parts and skips empty messages", () => {
  const prompt = buildAdalPrompt([
    { role: "user", content: [{ type: "text", text: "a" }, { type: "text", text: "b" }] },
    { role: "user", content: "   " }, // whitespace-only → skipped
  ]);
  assert.equal(prompt, "[User]\nab");
});

test("buildAdalPrompt returns '(empty)' for no usable messages", () => {
  assert.equal(buildAdalPrompt([]), "(empty)");
});

// ─── extractAdalAnswer ───────────────────────────────────────────────────────

test("extractAdalAnswer pulls .message.content / .answer / .text / .choices[0]", () => {
  assert.equal(extractAdalAnswer(JSON.stringify({ answer: "pong" })), "pong");
  assert.equal(extractAdalAnswer(JSON.stringify({ text: "hello" })), "hello");
  assert.equal(
    extractAdalAnswer(JSON.stringify({ message: { content: "nested" } })),
    "nested"
  );
  assert.equal(
    extractAdalAnswer(
      JSON.stringify({ choices: [{ message: { role: "assistant", content: "openai-shape" } }] })
    ),
    "openai-shape"
  );
});

test("extractAdalAnswer joins array content parts", () => {
  assert.equal(
    extractAdalAnswer(JSON.stringify({ content: [{ text: "x" }, { text: "y" }] })),
    "xy"
  );
});

test("extractAdalAnswer falls back to raw stdout for non-JSON / empty", () => {
  assert.equal(extractAdalAnswer("just plain text"), "just plain text");
  assert.equal(extractAdalAnswer("   "), "");
  // JSON whose known keys are absent → the raw document, not a fabrication.
  assert.equal(extractAdalAnswer(JSON.stringify({ foo: 1 })), JSON.stringify({ foo: 1 }));
});

// ─── resolveAdalModel ────────────────────────────────────────────────────────

test("resolveAdalModel rejects flag-smuggling (leading dash)", () => {
  const res = resolveAdalModel("-m fake");
  assert.equal(res.ok, false);
  if (!res.ok) assert.match(res.error, /must not start with "-"/);
});

test("resolveAdalModel passes valid keys through and defaults empty to seed", () => {
  assert.deepEqual(resolveAdalModel("openai-gpt-6-luna"), {
    ok: true,
    model: "openai-gpt-6-luna",
  });
  const empty = resolveAdalModel("");
  assert.equal(empty.ok, true);
  if (empty.ok) assert.equal(empty.model.length > 0, true, "empty model → seed default");
});

// ─── resolveAdalBin ─────────────────────────────────────────────────────────

test("resolveAdalBin honors ADAL_BIN env override", () => {
  const prev = process.env.ADAL_BIN;
  process.env.ADAL_BIN = "/custom/path/to/adal";
  try {
    assert.equal(resolveAdalBin(), "/custom/path/to/adal");
  } finally {
    if (prev === undefined) delete process.env.ADAL_BIN;
    else process.env.ADAL_BIN = prev;
  }
});

// ─── execute(): end-to-end with a fake adal CLI ─────────────────────────────
// (Fixture definitions live in the "fake adal CLI fixtures" block above.)

test("execute() round-trips the prompt through the temp file and wraps JSON answer", async () => {
  const bin = writeFakeBin("adal-echo", ADAL_ECHO_FIXTURE);
  const prevBin = process.env.ADAL_BIN;
  process.env.ADAL_BIN = bin;
  try {
    const executor = new AdalExecutor();
    const messages = [
      { role: "system", content: "be terse" },
      { role: "user", content: "hello" },
    ];
    const expectedPrompt = buildAdalPrompt(messages);
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna",
      body: { messages },
      stream: false,
      credentials: {} as never,
    });
    assert.equal(response.status, 200);
    const json = (await response.json()) as Record<string, unknown>;
    assert.equal(json.object, "chat.completion");
    const choice = (json.choices as Array<Record<string, unknown>>)[0];
    const content = String((choice.message as Record<string, unknown>).content);
    assert.equal(content, `PROMPTLEN=${expectedPrompt.length}`, "answer echoes the prompt length");
  } finally {
    if (prevBin === undefined) delete process.env.ADAL_BIN;
    else process.env.ADAL_BIN = prevBin;
  }
});

test("execute() surfaces a sanitized 'CLI not found' error when the binary is missing", async () => {
  const prevBin = process.env.ADAL_BIN;
  process.env.ADAL_BIN = path.join(TMP_DIR, "does-not-exist-adal");
  try {
    const executor = new AdalExecutor();
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {} as never,
    });
    assert.equal(response.status, 502);
    const body = (await response.json()) as Record<string, unknown>;
    const message = String((body.error as Record<string, unknown>).message);
    assert.match(message, /AdaL CLI not found/);
  } finally {
    if (prevBin === undefined) delete process.env.ADAL_BIN;
    else process.env.ADAL_BIN = prevBin;
  }
});

test("execute() rejects a flag-smuggling model before spawning", async () => {
  const executor = new AdalExecutor();
  const { response } = await executor.execute({
    model: "-fake",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: {} as never,
  });
  assert.equal(response.status, 400);
});

// Runs fn with ADAL_BIN pointed at a fixture, restoring env after.
async function withAdalBin<T>(bin: string, fn: () => Promise<T>): Promise<T> {
  const prevBin = process.env.ADAL_BIN;
  process.env.ADAL_BIN = bin;
  try {
    return await fn();
  } finally {
    if (prevBin === undefined) delete process.env.ADAL_BIN;
    else process.env.ADAL_BIN = prevBin;
  }
}

test("execute() stream:true live-relays NDJSON answer events as SSE deltas", async () => {
  const bin = writeFakeBin("adal-echo-stream", ADAL_STREAM_FIXTURE);
  await withAdalBin(bin, async () => {
    const executor = new AdalExecutor();
    const messages = [{ role: "user", content: "hello" }];
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna",
      body: { messages },
      stream: true,
      credentials: {} as never,
    });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("Content-Type"), "text/event-stream");
    const text = await response.text();
    const chunks = parseSseData(text);
    assert.equal(sseContent(chunks), `PROMPTLEN=${buildAdalPrompt(messages).length}`);
    const stop = chunks.find((e) => e.choices?.[0]?.finish_reason === "stop");
    assert.ok(stop, "a stop chunk is present");
    assert.ok(text.includes("data: [DONE]"), "[DONE] terminator is emitted");
  });
});

test("execute() stream:true relays a streamed error event and never emits stop", async () => {
  const bin = writeFakeBin("adal-stream-error", ADAL_STREAM_ERROR_FIXTURE);
  await withAdalBin(bin, async () => {
    const executor = new AdalExecutor();
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {} as never,
    });
    const text = await response.text();
    assert.match(text, /auth check failed/, "the streamed error message is surfaced");
    const chunks = parseSseData(text);
    const errorChunk = chunks.find((e) => (e as SseChunk & { error?: unknown }).error);
    assert.ok(errorChunk, "an error-shaped chunk is present");
    assert.ok(
      !chunks.some((e) => e.choices?.[0]?.finish_reason === "stop"),
      "no success stop chunk for a failed run"
    );
  });
});

test("execute() stream:true emits an in-stream error for an empty success stream", async () => {
  const bin = writeFakeBin("adal-stream-empty", ADAL_STREAM_EMPTY_FIXTURE);
  await withAdalBin(bin, async () => {
    const executor = new AdalExecutor();
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {} as never,
    });
    const text = await response.text();
    assert.match(text, /no answer \(empty stream\)/);
    const chunks = parseSseData(text);
    assert.ok(
      !chunks.some((e) => e.choices?.[0]?.finish_reason === "stop"),
      "an empty stream must not look like a successful completion"
    );
  });
});

test("resolveAdalModel rejects shell metacharacters (win32 injection guard)", () => {
  const attempts = [
    "openai-gpt-6-luna & whoami",
    "x|cat /etc/passwd",
    "a; rm -rf /",
    "a$(touch pwned)",
    "a< /etc/passwd",
    "a> out",
    "a^b",
    "openai-gpt-6-luna %PATH%",
  ];
  for (const model of attempts) {
    const res = resolveAdalModel(model);
    assert.equal(res.ok, false, `must reject: ${JSON.stringify(model)}`);
  }
  // Real registry keys (incl. dots, dashes, slashes, underscore) still pass.
  assert.deepEqual(resolveAdalModel("openai-gpt-6-luna"), { ok: true, model: "openai-gpt-6-luna" });
  assert.deepEqual(resolveAdalModel("zai-glm-5.3-flash"), { ok: true, model: "zai-glm-5.3-flash" });
});

test("execute() rejects a metacharacter model before spawning", async () => {
  const bin = writeFakeBin("adal-metachar", ADAL_ECHO_FIXTURE);
  await withAdalBin(bin, async () => {
    const executor = new AdalExecutor();
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna & whoami",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {} as never,
    });
    assert.equal(response.status, 400);
  });
});

test("execute() restores multi-byte UTF-8 split across stdout chunks", async () => {
  const bin = writeFakeBin("adal-utf8", ADAL_UTF8_FIXTURE);
  await withAdalBin(bin, async () => {
    const executor = new AdalExecutor();
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {} as never,
    });
    assert.equal(response.status, 200);
    const json = (await response.json()) as Record<string, unknown>;
    const content = String(
      ((json.choices as Array<Record<string, unknown>>)[0].message as Record<string, unknown>).content
    );
    assert.equal(content, "héllo €💰 world");
  });
});

test("execute() surfaces a structured JSON error from stdout on non-zero exit", async () => {
  const bin = writeFakeBin("adal-json-error", ADAL_JSON_ERROR_FIXTURE);
  await withAdalBin(bin, async () => {
    const executor = new AdalExecutor();
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {} as never,
    });
    assert.equal(response.status, 502);
    const body = (await response.json()) as Record<string, unknown>;
    const message = String((body.error as Record<string, unknown>).message);
    assert.match(message, /invalid api key/);
  });
});

test("extractAdalStdoutError reads .error / .message / .reason from JSON docs", () => {
  assert.equal(extractAdalStdoutError(JSON.stringify({ success: false, error: "quota exceeded" })), "quota exceeded");
  assert.equal(extractAdalStdoutError(JSON.stringify({ message: "auth needed" })), "auth needed");
  assert.equal(extractAdalStdoutError(JSON.stringify({ error: { message: "nested" } })), "nested");
  assert.equal(extractAdalStdoutError("not json at all"), "");
  assert.equal(extractAdalStdoutError(""), "");
});

test("usage estimates are consistent: total == prompt + completion", async () => {
  const bin = writeFakeBin("adal-usage", ADAL_ECHO_FIXTURE);
  await withAdalBin(bin, async () => {
    const executor = new AdalExecutor();
    const messages = [{ role: "user", content: "hello" }];
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna",
      body: { messages },
      stream: false,
      credentials: {} as never,
    });
    assert.equal(response.status, 200);
    const json = (await response.json()) as Record<string, unknown>;
    const usage = json.usage as { prompt_tokens: number; completion_tokens: number; total_tokens: number };
    const content = String(
      ((json.choices as Array<Record<string, unknown>>)[0].message as Record<string, unknown>).content
    );
    assert.equal(usage.prompt_tokens, Math.ceil(buildAdalPrompt(messages).length / 4));
    assert.equal(usage.completion_tokens, Math.ceil(content.length / 4));
    assert.equal(usage.total_tokens, usage.prompt_tokens + usage.completion_tokens);
  });
});

test("execute() rejects a pre-aborted signal without spawning (json path)", async () => {
  const bin = writeFakeBin("adal-aborted", ADAL_ECHO_FIXTURE);
  await withAdalBin(bin, async () => {
    const ac = new AbortController();
    ac.abort();
    const executor = new AdalExecutor();
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      signal: ac.signal,
      credentials: {} as never,
    });
    assert.equal(response.status, 502);
  });
});

test("execute() rejects a pre-aborted signal without spawning (stream path)", async () => {
  const bin = writeFakeBin("adal-aborted-stream", ADAL_STREAM_FIXTURE);
  await withAdalBin(bin, async () => {
    const ac = new AbortController();
    ac.abort();
    const executor = new AdalExecutor();
    const { response } = await executor.execute({
      model: "openai-gpt-6-luna",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      signal: ac.signal,
      credentials: {} as never,
    });
    assert.equal(response.status, 502);
  });
});

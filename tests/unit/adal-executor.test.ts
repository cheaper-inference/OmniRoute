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

const { AdalExecutor, buildAdalPrompt, extractAdalAnswer, resolveAdalModel, resolveAdalBin } =
  await import("@omniroute/open-sse/executors/adal");

const TMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-adal-test-"));

function writeFakeBin(name: string, script: string): string {
  return writeNodeCliFixture(TMP_DIR, name, script);
}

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

// The fake reads `--prompt-file`, echoes the prompt length into a JSON answer.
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

test("execute() stream:true returns an SSE body carrying the answer as one delta", async () => {
  const bin = writeFakeBin("adal-echo-stream", ADAL_ECHO_FIXTURE);
  const prevBin = process.env.ADAL_BIN;
  process.env.ADAL_BIN = bin;
  try {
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
    // Reassemble the delta contents across the SSE events.
    const dataLines = text
      .split("\n")
      .filter((l) => l.startsWith("data:"))
      .map((l) => JSON.parse(l.slice(5)));
    const deltas = dataLines
      .filter((e: any) => e.choices?.[0]?.delta?.content)
      .map((e: any) => e.choices[0].delta.content)
      .join("");
    assert.equal(deltas, `PROMPTLEN=${buildAdalPrompt(messages).length}`);
    // terminal chunk must carry finish_reason "stop"
    const stop = dataLines.find((e: any) => e.choices?.[0]?.finish_reason === "stop");
    assert.ok(stop, "a stop chunk is present");
  } finally {
    if (prevBin === undefined) delete process.env.ADAL_BIN;
    else process.env.ADAL_BIN = prevBin;
  }
});

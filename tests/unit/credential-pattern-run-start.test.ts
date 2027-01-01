// Each token pattern starts a match once per run of characters, at the first place where it can.
// These tests pin that, and that what is masked is exactly what was masked before.
import assert from "node:assert/strict";
import test, { mock } from "node:test";

import { classifyCursorError } from "../../open-sse/executors/cursor/cursorErrors.ts";
import {
  CREDENTIAL_PATTERNS,
  LABELLED_SECRET_TAIL,
} from "../../open-sse/utils/credentialPatterns.ts";
import { CredentialOverflow } from "../../src/lib/credentialOverflow.ts";
import {
  credentialSensitiveTailStart,
  openCredentialStart,
} from "../../src/lib/credentialStreamBoundary.ts";
import { redactCredentials } from "../../src/lib/guardrails/credentialMasker.ts";
import type { TextBuffers } from "../../src/lib/sseTextBuffers.ts";
import { createCredentialSseTransform } from "../../src/lib/streamingCredentialTransform.ts";

// The expressions these scans used before, kept as the reference for what has to match.
const JWT_BEFORE = /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\b/g;
const OPEN_JWT_BEFORE = /\beyJ[A-Za-z0-9_.-]*$/;
const CURSOR_JWT_BEFORE = /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g;
const AUTH_TAIL_BEFORE =
  /(?:authorization|x-api-key|api-key|apikey)["']?\s*[:=]\s*["']?(?:(?:Bearer|Basic|Token)\s+)?[A-Za-z0-9._~+/=-]*$/i;

const drain = (text: string) =>
  new CredentialOverflow().drain({} as TextBuffers, "content", text, (value) => value);

// The patterns that look for a token while run() works. The modules keep theirs private.
function tokenPatterns(run: () => unknown): RegExp[] {
  const found = new Map<string, RegExp>();
  const { exec } = RegExp.prototype;
  const spy = mock.method(RegExp.prototype, "exec", function (this: RegExp, text: string) {
    if (this.source.includes("eyJ")) found.set(this.source, this);
    return exec.call(this, text);
  });
  try {
    run();
  } finally {
    spy.mock.restore();
  }
  return [...found.values()];
}

// Where in the run a pattern can start: at its beginning, and not again at the second "eyJ".
const RUN = "eyJ0123456789-eyJ0123456789.abcdefghij.klmnopqrst";
const SECOND = RUN.lastIndexOf("eyJ");

for (const [name, run, count] of [
  ["the catalog", () => redactCredentials(RUN), 1],
  ["a full buffer", () => assert.throws(() => drain(RUN), /buffer limit exceeded/), 2],
  ["the Cursor error text", () => classifyCursorError(RUN), 1],
] satisfies Array<[string, () => unknown, number]>) {
  test(`${name} starts a match once per run of characters`, () => {
    const patterns = tokenPatterns(run);
    assert.equal(patterns.length, count);
    for (const { source } of patterns) {
      const sticky = new RegExp(source, "y");
      assert.equal(sticky.exec(RUN)?.[0], RUN, source);
      sticky.lastIndex = SECOND;
      assert.equal(sticky.exec(RUN), null, source);
    }
  });
}

const PART = "abcdefghij";
const TOKEN = `eyJ${PART}.${PART}.${PART}`;

// The text of a streamed answer after it goes through the transform in pieces.
async function streamed(text: string, piece: number): Promise<string> {
  const frames: string[] = [];
  for (let at = 0; at < text.length; at += piece) {
    const delta = { content: text.slice(at, at + piece) };
    frames.push(`data: ${JSON.stringify({ choices: [{ index: 0, delta }] })}\n\n`);
  }
  frames.push("data: [DONE]\n\n");
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const frame of frames) controller.enqueue(new TextEncoder().encode(frame));
      controller.close();
    },
  });
  const output = await new Response(source.pipeThrough(createCredentialSseTransform())).text();
  return output
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)).choices?.[0]?.delta?.content ?? "")
    .join("");
}

const FIXED: Array<[string, string]> = [
  [TOKEN, "[REDACTED:jwt]"],
  [`session-${TOKEN}`, "session-[REDACTED:jwt]"],
  [`--${TOKEN}---`, "--[REDACTED:jwt]---"],
  [`a.${TOKEN}.b`, "a.[REDACTED:jwt].b"],
  [`é${TOKEN}`, "é[REDACTED:jwt]"],
  [`eyJ${TOKEN}`, "[REDACTED:jwt]"],
  [`eyJ-${TOKEN}`, "[REDACTED:jwt]"],
  [`${TOKEN}.${TOKEN}`, "[REDACTED:jwt].[REDACTED:jwt]"],
  [`${TOKEN} -${TOKEN}`, "[REDACTED:jwt] -[REDACTED:jwt]"],
];

test("a token is masked wherever it was masked before, whole or in pieces", async () => {
  for (const [text, expected] of FIXED) {
    assert.equal(text.replace(JWT_BEFORE, "[REDACTED:jwt]"), expected, text);
    assert.equal(redactCredentials(text).text, expected, text);
    assert.equal(await streamed(`${text} end`, 7), `${expected} end`, text);
  }
});

test("a full buffer that ends in an open token is still refused", () => {
  for (const text of ["eyJabc", "x-eyJabc.def", "eyJ.a-eyJ-", "eyJeyJ", `note -${TOKEN}.`])
    assert.throws(() => drain(text), /buffer limit exceeded/, text);
  for (const text of ["eyJabc ", "eyJabc-eyJdef ", "plain text"])
    assert.doesNotThrow(() => drain(text), text);
});

// The same sequence on every run, so a failure can be repeated.
function textMaker(seed: number, pieces: string[], most: number): () => string {
  let state = seed;
  const next = (limit: number): number => {
    state = (Math.imul(state, 1_664_525) + 1_013_904_223) >>> 0;
    return Math.floor((state / 2 ** 32) * limit);
  };
  return () => Array.from({ length: 1 + next(most) }, () => pieces[next(pieces.length)]).join("");
}

const TOKEN_PIECES = [
  ...["eyJ", "-eyJ", "_eyJ", "xeyJ", "eyj", `eyJ${PART}`, `-eyJ${PART}`, `éeyJ${PART}`],
  ...[`.${PART}`, `.${PART}`, `.${PART}`, `.-${PART}`, `.eyJ${PART}`, ".abcdefghi", ".", "-", "_"],
  ...["a", "B9", PART, "--------", " ", '"', "\n", "/", "=", "Bearer "],
];
const LABEL_PIECES = [
  ...["authorization", "Authorization", "x-api-key", "api-key", "apikey", "apikey", "apiKey="],
  ...[":", "=", " ", "  ", '"', "'", "0", "12345678", "abc", ".", "/", "-", "{", ","],
  ...["Bearer ", "Basic ", "Token  "],
];

test("the token patterns find the same matches as before in mixed and malformed text", () => {
  const jwt = CREDENTIAL_PATTERNS.find((pattern) => pattern.name === "jwt");
  assert.ok(jwt);
  const make = textMaker(20_261_228, TOKEN_PIECES, 14);
  let found = 0;
  for (let round = 0; round < 5_000; round++) {
    const text = make();
    const expected = text.replace(JWT_BEFORE, "[REDACTED:jwt]");
    assert.equal(text.replace(jwt.regex, jwt.replacement), expected, JSON.stringify(text));
    if (expected !== text) found++;

    const detail = text.replace(CURSOR_JWT_BEFORE, "[REDACTED_JWT]");
    const { message } = classifyCursorError("x " + text);
    assert.equal(message, "Cursor upstream error: x " + detail, JSON.stringify(text));
  }
  assert.ok(found > 200, `only ${found} texts held a token`);
});

test("an open token is recognised in the same mixed and malformed text as before", () => {
  const make = textMaker(11_177, TOKEN_PIECES, 8);
  let open = 0;
  for (let round = 0; round < 1_000; round++) {
    const text = make();
    // A text that ends in a whole token is masked before this rule is reached.
    if (text.replace(JWT_BEFORE, "]").endsWith("]")) continue;
    let refused = false;
    try {
      drain(text);
    } catch {
      refused = true;
    }
    assert.equal(refused, OPEN_JWT_BEFORE.test(text), JSON.stringify(text));
    if (refused) open++;
  }
  assert.ok(open > 200, `only ${open} texts held an open token`);
});

test("the open label starts where it did before in mixed and malformed text", () => {
  const make = textMaker(56_001, LABEL_PIECES, 12);
  let open = 0;
  for (let round = 0; round < 2_000; round++) {
    // The digit at the end keeps the rule for a label cut in half out of it.
    const text = make() + "0";
    const label = AUTH_TAIL_BEFORE.exec(text)?.index ?? text.length;
    const expected = Math.min(label, LABELLED_SECRET_TAIL.exec(text)?.index ?? text.length);
    assert.equal(credentialSensitiveTailStart(text), expected, JSON.stringify(text));
    assert.ok(openCredentialStart(text) <= expected, JSON.stringify(text));
    if (label < text.length) open++;
  }
  assert.ok(open > 200, `only ${open} texts held an open label`);
});

/**
 * #19247: with credential redaction on, parallel tool calls must keep each call's header and
 * arguments together on the wire (h0, a0, h1, a1). A client that opens a new call whenever the
 * tool_call index changes (Cursor) otherwise rebuilds 2 calls as 4. Masking must not weaken:
 * a secret split across deltas, or across interleaved calls, stays redacted.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-test-tool-order-19247-"));
process.env.DATA_DIR = tmpDir;

const { createCredentialSseTransform } =
  await import("../../src/lib/streamingCredentialTransform.ts");

test.after(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

type ToolCallDelta = {
  index: number;
  id?: string;
  type?: string;
  function?: { name?: string; arguments?: string };
};

const OPENAI_KEY = "sk-ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuv";
const AWS_KEY = "AKIAIOSFODNN7EXAMPLE";

async function runTransform(transform: TransformStream, inputChunks: string[]): Promise<string> {
  const writer = transform.writable.getWriter();
  const reader = transform.readable.getReader();
  const writePromise = (async () => {
    for (const chunk of inputChunks) await writer.write(new TextEncoder().encode(chunk));
    await writer.close();
  })();
  const out: string[] = [];
  for (let res = await reader.read(); !res.done; res = await reader.read()) {
    out.push(new TextDecoder().decode(res.value));
  }
  await writePromise;
  return out.join("");
}

function chunk(delta: Record<string, unknown>, finishReason: string | null = null): string {
  return `data: ${JSON.stringify({
    id: "chatcmpl-19247",
    object: "chat.completion.chunk",
    model: "kilo-auto",
    choices: [{ index: 0, delta, finish_reason: finishReason }],
  })}\n\n`;
}

const header = (index: number, name: string, args = "") =>
  chunk({
    tool_calls: [
      { index, id: `call_${index}`, type: "function", function: { name, arguments: args } },
    ],
  });
const argsDelta = (index: number, args: string) =>
  chunk({ tool_calls: [{ index, function: { arguments: args } }] });

function toolDeltas(output: string): ToolCallDelta[] {
  const deltas: ToolCallDelta[] = [];
  for (const line of output.split("\n")) {
    if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
    const event = JSON.parse(line.slice(6));
    for (const choice of event.choices ?? []) {
      for (const call of choice.delta?.tool_calls ?? []) deltas.push(call);
    }
  }
  return deltas;
}

/** A client that opens a new call whenever the index changes (the Cursor behavior). */
function callsByIndexSwitch(deltas: ToolCallDelta[]) {
  const calls: Array<{ index: number; id: string; name: string; args: string }> = [];
  for (const delta of deltas) {
    const last = calls[calls.length - 1];
    if (!last || last.index !== delta.index) {
      calls.push({ index: delta.index, id: "", name: "", args: "" });
    }
    const current = calls[calls.length - 1];
    if (delta.id) current.id = delta.id;
    if (delta.function?.name) current.name = delta.function.name;
    current.args += delta.function?.arguments ?? "";
  }
  return calls;
}

/** The OpenAI SDK accumulator: arguments joined per index. */
function argsByIndex(deltas: ToolCallDelta[]): Map<number, string> {
  const args = new Map<number, string>();
  for (const delta of deltas) {
    args.set(delta.index, (args.get(delta.index) ?? "") + (delta.function?.arguments ?? ""));
  }
  return args;
}

const isEmptyContinuation = (delta: ToolCallDelta) =>
  !delta.id && !delta.function?.name && (delta.function?.arguments ?? "") === "";

function parallelTurn(calls: Array<{ name: string; args: string }>): string[] {
  const frames: string[] = [chunk({ role: "assistant", content: "" })];
  calls.forEach((call, index) => {
    frames.push(header(index, call.name));
    frames.push(argsDelta(index, call.args));
  });
  frames.push(chunk({}, "tool_calls"), "data: [DONE]\n\n");
  return frames;
}

test("#19247: two parallel calls reach an index-switch client as two calls", async () => {
  const calls = [
    { name: "read_file", args: JSON.stringify({ path: "src/a.ts" }) },
    { name: "read_file", args: JSON.stringify({ path: "src/b.ts" }) },
  ];
  const deltas = toolDeltas(
    await runTransform(createCredentialSseTransform(), parallelTurn(calls))
  );

  const rebuilt = callsByIndexSwitch(deltas);
  assert.equal(rebuilt.length, 2, `expected 2 calls, got ${JSON.stringify(rebuilt)}`);
  rebuilt.forEach((call, index) => {
    assert.equal(call.id, `call_${index}`);
    assert.equal(call.name, calls[index].name);
    assert.equal(call.args, calls[index].args);
  });
  assert.deepEqual(deltas.filter(isEmptyContinuation), [], "no empty continuation deltas");
});

test("#19247: three parallel calls stay three calls", async () => {
  const calls = [0, 1, 2].map((n) => ({
    name: "grep",
    args: JSON.stringify({ pattern: `p${n}` }),
  }));
  const deltas = toolDeltas(
    await runTransform(createCredentialSseTransform(), parallelTurn(calls))
  );
  const rebuilt = callsByIndexSwitch(deltas);
  assert.equal(rebuilt.length, 3, `expected 3 calls, got ${JSON.stringify(rebuilt)}`);
  assert.deepEqual(
    rebuilt.map((call) => call.args),
    calls.map((call) => call.args)
  );
});

test("#19247: two complete calls in one chunk stay contiguous", async () => {
  const a = JSON.stringify({ action: "add", content: "cats sleep a lot" });
  const b = JSON.stringify({ goal: "write a CLI" });
  const deltas = toolDeltas(
    await runTransform(createCredentialSseTransform(), [
      chunk({
        tool_calls: [
          { index: 0, id: "call_0", type: "function", function: { name: "memory", arguments: a } },
          {
            index: 1,
            id: "call_1",
            type: "function",
            function: { name: "delegate", arguments: b },
          },
        ],
      }),
      chunk({}, "tool_calls"),
      "data: [DONE]\n\n",
    ])
  );
  const rebuilt = callsByIndexSwitch(deltas);
  assert.deepEqual(
    rebuilt.map((call) => [call.id, call.name, call.args]),
    [
      ["call_0", "memory", a],
      ["call_1", "delegate", b],
    ]
  );
});

test("#19247 masking: a secret split across two argument deltas of one call stays redacted", async () => {
  const half = Math.floor(OPENAI_KEY.length / 2);
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "deploy"),
    argsDelta(0, `{"token":"${OPENAI_KEY.slice(0, half)}`),
    argsDelta(0, `${OPENAI_KEY.slice(half)}"}`),
    header(1, "status", JSON.stringify({ ok: true })),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes(OPENAI_KEY.slice(0, 12)), "no clear key prefix on the wire");
  assert.ok(!output.includes(OPENAI_KEY.slice(half)), "no clear key suffix on the wire");
  const args = argsByIndex(toolDeltas(output));
  assert.match(args.get(0) ?? "", /\[REDACTED:openai/);
  assert.equal(args.get(1), JSON.stringify({ ok: true }));
});

test("#19247 masking: a secret split across interleaved calls stays redacted", async () => {
  const half = Math.floor(OPENAI_KEY.length / 2);
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "deploy"),
    argsDelta(0, `{"token":"${OPENAI_KEY.slice(0, half)}`),
    header(1, "status"),
    argsDelta(1, '{"ok":'),
    argsDelta(0, `${OPENAI_KEY.slice(half)}"}`),
    argsDelta(1, "true}"),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes(OPENAI_KEY.slice(0, 12)), "no clear key prefix on the wire");
  assert.ok(!output.includes(OPENAI_KEY.slice(half)), "no clear key suffix on the wire");
  const args = argsByIndex(toolDeltas(output));
  assert.match(args.get(0) ?? "", /\[REDACTED:openai/);
  assert.equal(args.get(1), '{"ok":true}');
});

test("#19247 masking: a secret in call 0 is redacted when call 1 starts", async () => {
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "aws"),
    argsDelta(0, JSON.stringify({ key: AWS_KEY })),
    header(1, "aws"),
    argsDelta(1, JSON.stringify({ key: `second ${AWS_KEY}` })),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes(AWS_KEY), "raw AWS key must not reach the client");
  const args = argsByIndex(toolDeltas(output));
  assert.match(args.get(0) ?? "", /\[REDACTED:aws\]/);
  assert.match(args.get(1) ?? "", /\[REDACTED:aws\]/);
});

test("#19247 masking: a long call with a secret split at its end stays redacted at the switch", async () => {
  const filler = "lorem ipsum dolor ".repeat(80);
  const half = Math.floor(OPENAI_KEY.length / 2);
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "write_file"),
    argsDelta(0, `{"path":"notes.md","content":"${filler}`),
    argsDelta(0, `token ${OPENAI_KEY.slice(0, half)}`),
    argsDelta(0, `${OPENAI_KEY.slice(half)} end"}`),
    header(1, "status", JSON.stringify({ ok: true })),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes(OPENAI_KEY.slice(0, 12)), "no clear key prefix on the wire");
  assert.ok(!output.includes(OPENAI_KEY.slice(half)), "no clear key suffix on the wire");
  const rebuilt = callsByIndexSwitch(toolDeltas(output));
  assert.equal(rebuilt.length, 2);
  assert.match(rebuilt[0].args, /\[REDACTED:openai/);
  assert.ok(rebuilt[0].args.startsWith(`{"path":"notes.md","content":"${filler}`));
});

test("#19247 masking: an unclosed private key in a completed call is redacted at the switch", async () => {
  const body = "MIIEowIBAAKCAQEA" + "q".repeat(64);
  const pem = `-----BEGIN RSA PRIVATE KEY-----\n${body}`;
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "save"),
    argsDelta(0, JSON.stringify({ key: pem })),
    header(1, "status", JSON.stringify({ ok: true })),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes(body), "the key body must not reach the client");
  const args = argsByIndex(toolDeltas(output));
  assert.match(args.get(0) ?? "", /\[REDACTED:private_key\]/);
});

test("#19247: interleaved upstream deltas still accumulate correctly by index", async () => {
  const deltas = toolDeltas(
    await runTransform(createCredentialSseTransform(), [
      header(0, "a"),
      header(1, "b"),
      argsDelta(0, '{"x":'),
      argsDelta(1, '{"y":'),
      argsDelta(0, "1}"),
      argsDelta(1, "2}"),
      chunk({}, "tool_calls"),
      "data: [DONE]\n\n",
    ])
  );
  const args = argsByIndex(deltas);
  assert.equal(args.get(0), '{"x":1}');
  assert.equal(args.get(1), '{"y":2}');
});

test("#19247 guard: braces and an escaped quote inside a string keep the call held across a switch", async () => {
  const half = Math.floor(OPENAI_KEY.length / 2);
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "edit"),
    argsDelta(0, `{"code":"if (a) { return \\"}\\"; } token ${OPENAI_KEY.slice(0, half)}`),
    header(1, "status"),
    argsDelta(1, '{"ok":true}'),
    argsDelta(0, `${OPENAI_KEY.slice(half)} }"}`),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes(OPENAI_KEY.slice(0, 12)), "no clear key prefix on the wire");
  assert.ok(!output.includes(OPENAI_KEY.slice(half)), "no clear key suffix on the wire");
  const args = argsByIndex(toolDeltas(output));
  assert.match(args.get(0) ?? "", /\[REDACTED:openai/);
  assert.ok((args.get(0) ?? "").startsWith('{"code":"if (a) { return \\"}\\"; } token '));
  assert.equal(args.get(1), '{"ok":true}');
});

test("#19247 guard: two choices (n > 1) each keep their parallel calls contiguous", async () => {
  const frame = (choices: Array<Record<string, unknown>>, finish: string | null = null) =>
    `data: ${JSON.stringify({
      id: "chatcmpl-19247-n2",
      object: "chat.completion.chunk",
      model: "kilo-auto",
      choices: choices.map((delta, index) => ({ index, delta, finish_reason: finish })),
    })}\n\n`;
  const call = (index: number, name: string, args: string) => ({
    tool_calls: [
      { index, id: `call_${index}`, type: "function", function: { name, arguments: args } },
    ],
  });
  const output = await runTransform(createCredentialSseTransform(), [
    frame([call(0, "a", '{"c":0,"t":0}'), call(0, "x", '{"c":1,"t":0}')]),
    frame([call(1, "b", '{"c":0,"t":1}'), call(1, "y", '{"c":1,"t":1}')]),
    frame([{}, {}], "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  const perChoice = new Map<number, ToolCallDelta[]>();
  for (const line of output.split("\n")) {
    if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
    for (const choice of JSON.parse(line.slice(6)).choices ?? []) {
      const list = perChoice.get(choice.index) ?? [];
      list.push(...(choice.delta?.tool_calls ?? []));
      perChoice.set(choice.index, list);
    }
  }
  for (const choiceIdx of [0, 1]) {
    const deltas = perChoice.get(choiceIdx) ?? [];
    const rebuilt = callsByIndexSwitch(deltas);
    assert.deepEqual(
      rebuilt.map((c) => c.args),
      [0, 1].map((t) => JSON.stringify({ c: choiceIdx, t })),
      `choice ${choiceIdx}: ${JSON.stringify(rebuilt)}`
    );
    assert.deepEqual(deltas.filter(isEmptyContinuation), []);
  }
});

test("#19247 guard: a call past the 64 KB buffer limit keeps its text and order", async () => {
  const piece = "abcdefghij ".repeat(1000);
  const half = Math.floor(OPENAI_KEY.length / 2);
  const frames = [header(0, "write_file"), argsDelta(0, '{"content":"')];
  for (let i = 0; i < 7; i++) frames.push(argsDelta(0, piece));
  frames.push(argsDelta(0, `token ${OPENAI_KEY.slice(0, half)}`));
  frames.push(argsDelta(0, `${OPENAI_KEY.slice(half)} end"}`));
  frames.push(header(1, "status", '{"ok":true}'), chunk({}, "tool_calls"), "data: [DONE]\n\n");
  const output = await runTransform(createCredentialSseTransform(), frames);
  assert.ok(!output.includes(OPENAI_KEY.slice(0, 12)), "no clear key prefix on the wire");
  assert.ok(!output.includes(OPENAI_KEY.slice(half)), "no clear key suffix on the wire");
  const rebuilt = callsByIndexSwitch(toolDeltas(output));
  assert.equal(rebuilt.length, 2, `expected 2 calls, got ${rebuilt.length}`);
  assert.ok(rebuilt[0].args.startsWith('{"content":"' + piece.repeat(7) + "token "));
  assert.match(rebuilt[0].args, /\[REDACTED:openai/);
  assert.ok(rebuilt[0].args.endsWith(' end"}'));
  assert.equal(rebuilt[1].args, '{"ok":true}');
});

test("#19247 guard: a delta that returns to an earlier index is still redacted", async () => {
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "a", '{"a":1}'),
    header(1, "b", '{"b":2}'),
    argsDelta(0, ` {"k":"${AWS_KEY}"}`),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes(AWS_KEY), "raw AWS key must not reach the client");
  const args = argsByIndex(toolDeltas(output));
  assert.ok((args.get(0) ?? "").startsWith('{"a":1}'));
  assert.match(args.get(0) ?? "", /\[REDACTED:aws\]/);
  assert.equal(args.get(1), '{"b":2}');
});

const SPLIT_KEY = ["sk", "-", "ZYXWVUTSRQPONMLKJIHGFEDCBA", "zyxwvutsrqponmlkjihgfe"].join("");

/** Call 0 is still held when call 1 starts: no call 0 argument text before call 1's first delta. */
function assertCall0HeldAtSwitch(deltas: ToolCallDelta[]) {
  const firstCall1 = deltas.findIndex((delta) => delta.index === 1);
  assert.ok(firstCall1 >= 0, "call 1 reached the client");
  const early = deltas
    .slice(0, firstCall1)
    .filter((delta) => delta.index === 0 && (delta.function?.arguments ?? "") !== "");
  assert.deepEqual(early, [], "an incomplete call 0 must not drain at the switch");
}

for (const [label, call0Before] of [
  ["an escaped quote before a brace", ['{"a":"x\\"}']],
  ["a brace inside a string", ['{"a":"}']],
  ["an escape cut at the end of a delta", ['{"a":"x\\', '"}']],
] as const) {
  test(`#19247 guard: ${label} does not look like a closed call at the switch`, async () => {
    const frames = [header(0, "edit")];
    for (const part of call0Before) frames.push(argsDelta(0, part));
    frames.push(header(1, "status", '{"ok":true}'));
    frames.push(argsDelta(0, ` ${SPLIT_KEY}"}`));
    frames.push(chunk({}, "tool_calls"), "data: [DONE]\n\n");
    const output = await runTransform(createCredentialSseTransform(), frames);
    assert.ok(!output.includes(SPLIT_KEY.slice(0, 12)), "no clear key prefix on the wire");
    assert.ok(!output.includes(SPLIT_KEY.slice(-12)), "no clear key suffix on the wire");
    const deltas = toolDeltas(output);
    assertCall0HeldAtSwitch(deltas);
    const args = argsByIndex(deltas);
    assert.ok((args.get(0) ?? "").startsWith(call0Before.join("")));
    assert.match(args.get(0) ?? "", /\[REDACTED:openai/);
    assert.equal(args.get(1), '{"ok":true}');
  });
}

test("#19247 guard: arguments that are not JSON are not drained at a tool-call switch", async () => {
  const user = ["ad", "min"].join("");
  const firstPart = ["hunter", "2}"].join("");
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "edit"),
    argsDelta(0, ["{", "postgres", "://", user, ":", firstPart].join("")),
    header(1, "status", '{"ok":true}'),
    argsDelta(0, ["tail", "pass", "@db.internal:5432/prod"].join("")),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes([user, ":", "hunter"].join("")), "no clear user and password pair");
  const deltas = toolDeltas(output);
  assertCall0HeldAtSwitch(deltas);
  const args = argsByIndex(deltas);
  assert.match(args.get(0) ?? "", /\[REDACTED:connection_string\]/);
  assert.equal(args.get(1), '{"ok":true}');
});

test("#19247 guard: an open PEM block keeps a completed call held at the switch", async () => {
  const begin = ["-----BEGIN RSA", " PRIVATE KEY-----"].join("");
  const end = ["-----END RSA", " PRIVATE KEY-----"].join("");
  const head = "MIIEowIBAAKCAQEA" + "q".repeat(40);
  const tail = "ZZtailbodyZZ" + "w".repeat(40);
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "save"),
    argsDelta(0, JSON.stringify({ key: `${begin}\n${head}` })),
    header(1, "status", '{"ok":true}'),
    argsDelta(0, `${tail}\n${end}`),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes(head), "the key body head must not reach the client");
  assert.ok(!output.includes(tail.slice(0, 12)), "the key body tail must not reach the client");
  const deltas = toolDeltas(output);
  assertCall0HeldAtSwitch(deltas);
  assert.match(argsByIndex(deltas).get(0) ?? "", /\[REDACTED:private_key\]/);
});

test("#19247 guard: a closed PEM block does not keep a completed call held", async () => {
  const begin = ["-----BEGIN RSA", " PRIVATE KEY-----"].join("");
  const end = ["-----END RSA", " PRIVATE KEY-----"].join("");
  const body = "MIIEowIBAAKCAQEA" + "q".repeat(40);
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "save"),
    argsDelta(0, JSON.stringify({ key: `${begin}\n${body}\n${end}` })),
    header(1, "status", '{"ok":true}'),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes(body), "the key body must not reach the client");
  const rebuilt = callsByIndexSwitch(toolDeltas(output));
  assert.equal(rebuilt.length, 2, `expected 2 calls, got ${JSON.stringify(rebuilt)}`);
  assert.match(rebuilt[0].args, /\[REDACTED:private_key\]/);
});

test("#19247 guard: an end marker cut at the switch keeps the call held", async () => {
  const begin = ["-----BEGIN RSA", " PRIVATE KEY-----"].join("");
  const end = ["-----END RSA", " PRIVATE KEY-----"].join("");
  const body = "MIIEowIBAAKCAQEA" + "q".repeat(40);
  const output = await runTransform(createCredentialSseTransform(), [
    header(0, "save"),
    argsDelta(0, JSON.stringify({ key: `${begin}${body}${end.slice(0, -4)}` })),
    header(1, "status", '{"ok":true}'),
    argsDelta(0, end.slice(-4)),
    chunk({}, "tool_calls"),
    "data: [DONE]\n\n",
  ]);
  assert.ok(!output.includes(body), "the key body must not reach the client");
  const deltas = toolDeltas(output);
  assertCall0HeldAtSwitch(deltas);
  assert.equal(argsByIndex(deltas).get(0), '{"key":"[REDACTED:private_key]');
});

test("#19247 guard: a certificate block does not keep a completed call held", async () => {
  const cert = [
    "-----BEGIN CERT",
    "IFICATE-----",
    "MIIB",
    "c".repeat(40),
    "-----END CERT",
    "IFICATE-----",
  ].join("");
  const a = JSON.stringify({ pem: cert });
  const rebuilt = callsByIndexSwitch(
    toolDeltas(
      await runTransform(createCredentialSseTransform(), [
        header(0, "save", a),
        header(1, "status", '{"ok":true}'),
        chunk({}, "tool_calls"),
        "data: [DONE]\n\n",
      ])
    )
  );
  assert.deepEqual(
    rebuilt.map((call) => call.args),
    [a, '{"ok":true}']
  );
});

test("#19247 guard: numbers and literals outside strings still count as a complete call", async () => {
  const a = '{"a":1.5e3,"b":true,"c":null,"d":[-2],"e":false,"f":0}';
  const deltas = toolDeltas(
    await runTransform(createCredentialSseTransform(), [
      header(0, "a", a),
      header(1, "b", '{"ok":true}'),
      chunk({}, "tool_calls"),
      "data: [DONE]\n\n",
    ])
  );
  const rebuilt = callsByIndexSwitch(deltas);
  assert.deepEqual(
    rebuilt.map((call) => call.args),
    [a, '{"ok":true}']
  );
});

for (const [label, call0] of [
  ["a bare word", '{"a":maybe}'],
  ["a malformed number", '{"a":01}'],
  ["a mismatched closer", '{"a":[1}'],
] as const) {
  test(`#19247 guard: ${label} outside a string keeps the call held at the switch`, async () => {
    const deltas = toolDeltas(
      await runTransform(createCredentialSseTransform(), [
        header(0, "a"),
        argsDelta(0, call0),
        header(1, "b", '{"ok":true}'),
        chunk({}, "tool_calls"),
        "data: [DONE]\n\n",
      ])
    );
    assertCall0HeldAtSwitch(deltas);
    const args = argsByIndex(deltas);
    assert.equal(args.get(0), call0);
    assert.equal(args.get(1), '{"ok":true}');
  });
}

const nested = (depth: number) => "[".repeat(depth) + "]".repeat(depth);

test("#19247 guard: nesting past the tracked depth keeps the call held at the switch", async () => {
  const call0 = nested(257);
  const deltas = toolDeltas(
    await runTransform(createCredentialSseTransform(), [
      header(0, "a"),
      argsDelta(0, call0),
      header(1, "b", '{"ok":true}'),
      chunk({}, "tool_calls"),
      "data: [DONE]\n\n",
    ])
  );
  // Longer than the redaction window, so its head streams early; the tail must still be held.
  const firstCall1 = deltas.findIndex((delta) => delta.index === 1);
  const early = deltas
    .slice(0, firstCall1)
    .filter((delta) => delta.index === 0)
    .map((delta) => delta.function?.arguments ?? "")
    .join("");
  assert.ok(early.length < call0.length, "call 0 must not drain in full at the switch");
  const args = argsByIndex(deltas);
  assert.equal(args.get(0), call0);
  assert.equal(args.get(1), '{"ok":true}');
});

test("#19247 guard: nesting at the tracked depth still counts as a complete call", async () => {
  const call0 = nested(256);
  const rebuilt = callsByIndexSwitch(
    toolDeltas(
      await runTransform(createCredentialSseTransform(), [
        header(0, "a"),
        argsDelta(0, call0),
        header(1, "b", '{"ok":true}'),
        chunk({}, "tool_calls"),
        "data: [DONE]\n\n",
      ])
    )
  );
  assert.deepEqual(
    rebuilt.map((call) => call.args),
    [call0, '{"ok":true}']
  );
});

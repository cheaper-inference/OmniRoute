import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-test-channel-order-21545-"));
process.env.DATA_DIR = tmpDir;

const { createCredentialSseTransform } =
  await import("../../src/lib/streamingCredentialTransform.ts");

async function runTransform(transform: TransformStream, inputChunks: string[]): Promise<string[]> {
  const writer = transform.writable.getWriter();
  const reader = transform.readable.getReader();
  const writePromise = (async () => {
    for (const chunk of inputChunks) {
      await writer.write(new TextEncoder().encode(chunk));
    }
    try {
      await writer.close();
    } catch {
      // Stream may already be closed
    }
  })();
  const outputChunks: string[] = [];
  let res = await reader.read();
  while (!res.done) {
    outputChunks.push(new TextDecoder().decode(res.value));
    res = await reader.read();
  }
  await writePromise;
  return outputChunks;
}

test("streaming reasoning followed by content drains reasoning tail BEFORE content starts (#21545)", async () => {
  const t = createCredentialSseTransform({ windowSize: 512 });
  const inputs: string[] = [];

  // Send 1000 chars of reasoning in 10 chunks of 100
  for (let i = 0; i < 10; i++) {
    inputs.push(
      `data: {"choices":[{"index":0,"delta":{"reasoning_content":"[R${i}:` +
        "r".repeat(95) +
        ']"}}]}\n\n'
    );
  }
  // Send 1000 chars of content in 10 chunks of 100
  for (let i = 0; i < 10; i++) {
    inputs.push(
      `data: {"choices":[{"index":0,"delta":{"content":"[C${i}:` + "c".repeat(95) + ']"}}]}\n\n'
    );
  }
  inputs.push("data: [DONE]\n\n");

  const rawChunks = await runTransform(t, inputs);
  const fullText = rawChunks.join("");
  const lines = fullText.split("\n");

  let seenContent = false;
  let emittedReasoning = "";
  let emittedContent = "";
  let reasoningChunkCountAfterContent = 0;

  for (const line of lines) {
    if (!line.startsWith("data: ") || line.trim() === "data: [DONE]") continue;
    const json = JSON.parse(line.slice(6));
    const delta = json.choices?.[0]?.delta;
    if (!delta) continue;

    if (delta.content) {
      seenContent = true;
      emittedContent += delta.content;
    }
    if (delta.reasoning_content) {
      emittedReasoning += delta.reasoning_content;
      if (seenContent) {
        reasoningChunkCountAfterContent++;
      }
    }
    // A single delta must not mix both channels
    if (delta.content && delta.reasoning_content) {
      assert.fail("A single SSE frame must not mix content and reasoning_content channels");
    }
  }

  // All 1000 characters of each channel must arrive in full
  assert.equal(emittedReasoning.length, 1000, "all 1000 chars of reasoning must arrive");
  assert.equal(emittedContent.length, 1000, "all 1000 chars of content must arrive");

  // Reasoning tail must not arrive after content has started
  assert.equal(
    reasoningChunkCountAfterContent,
    0,
    "reasoning_content tail must not arrive after content has started"
  );
});

test("streaming content followed by tool calls drains content tail before tool calls start (#21545)", async () => {
  const t = createCredentialSseTransform({ windowSize: 512 });
  const inputs: string[] = [];

  // Send 1000 chars of content
  for (let i = 0; i < 10; i++) {
    inputs.push(
      `data: {"choices":[{"index":0,"delta":{"content":"[C${i}:` + "c".repeat(95) + ']"}}]}\n\n'
    );
  }
  // Send tool call
  inputs.push(
    `data: {"choices":[{"index":0,"delta":{"tool_calls":[{"index":0,"function":{"name":"search","arguments":"{\\"q\\":\\"test\\"}"}}]}}]}\n\n`
  );
  inputs.push("data: [DONE]\n\n");

  const rawChunks = await runTransform(t, inputs);
  const fullText = rawChunks.join("");
  const lines = fullText.split("\n");

  let seenToolCall = false;
  let contentChunkCountAfterToolCall = 0;
  let emittedContent = "";

  for (const line of lines) {
    if (!line.startsWith("data: ") || line.trim() === "data: [DONE]") continue;
    const json = JSON.parse(line.slice(6));
    const delta = json.choices?.[0]?.delta;
    if (!delta) continue;

    if (delta.tool_calls) {
      seenToolCall = true;
    }
    if (delta.content) {
      emittedContent += delta.content;
      if (seenToolCall) {
        contentChunkCountAfterToolCall++;
      }
    }
  }

  assert.equal(emittedContent.length, 1000);
  assert.equal(
    contentChunkCountAfterToolCall,
    0,
    "content tail must not arrive after tool calls have started"
  );
});

test("a frame that carries both lanes still emits the held reasoning tail first (#21545)", async () => {
  // Some upstreams put the reopened channel and the new one in the same delta. The lane that
  // speaks first keeps its tail (the walker appends after it); every other held lane has to be
  // drained before this frame, or the answer lands ahead of the reasoning it continues.
  const t = createCredentialSseTransform({ windowSize: 4 });
  const joined = (
    await runTransform(t, [
      `data: {"choices":[{"index":0,"delta":{"reasoning_content":"old "}}]}\n\n`,
      `data: {"choices":[{"index":0,"delta":{"content":"answer ","reasoning_content":"new "}}]}\n\n`,
      "data: [DONE]\n\n",
    ])
  ).join("");

  const runs: Array<{ field: string; text: string }> = [];
  for (const line of joined.split("\n")) {
    if (!line.startsWith("data:")) continue;
    const payload = line.slice(5).trim();
    if (!payload || payload === "[DONE]") continue;
    let parsed: { choices?: Array<{ delta?: Record<string, unknown> }> };
    try {
      parsed = JSON.parse(payload);
    } catch {
      continue;
    }
    for (const [field, value] of Object.entries(parsed.choices?.[0]?.delta ?? {})) {
      if (typeof value !== "string" || !value) continue;
      const last = runs[runs.length - 1];
      if (last && last.field === field) last.text += value;
      else runs.push({ field, text: value });
    }
  }

  assert.equal(runs[0]?.field, "reasoning_content", "reasoning speaks first");
  assert.ok(
    runs[0].text.startsWith("old "),
    `the held tail leads: ${JSON.stringify(runs[0].text)}`
  );
  const contentAt = runs.findIndex((run) => run.field === "content");
  assert.ok(contentAt > 0, "the answer arrives after the tail");
  assert.equal(
    runs.slice(0, contentAt).every((run) => run.field === "reasoning_content"),
    true,
    "no answer text before the reasoning tail"
  );
});

/** Reasoning text as the client accumulates it, across every frame. */
function reasoningReceived(chunks: string[]): string {
  let acc = "";
  for (const chunk of chunks) {
    for (const line of chunk.split("\n")) {
      if (!line.startsWith("data:")) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === "[DONE]") continue;
      let parsed: { choices?: Array<{ delta?: Record<string, unknown> }> };
      try {
        parsed = JSON.parse(payload);
      } catch {
        continue;
      }
      const value = parsed.choices?.[0]?.delta?.reasoning_content;
      if (typeof value === "string") acc += value;
    }
  }
  return acc;
}

test("a credential still arriving at the reopen boundary is not released in clear (#21545)", async () => {
  // The drain must not release bytes that could still complete a match. A labelled key or an
  // Authorization header split by the reopen loses its anchor once the prefix is out, and the
  // remainder is then unmatchable in every later drain.
  const samples = [
    { head: "Authorization: Bearer ey", rest: "J".repeat(60) },
    { head: "x-api-key: ab", rest: "Q".repeat(40) },
  ];

  for (const { head, rest } of samples) {
    const received = reasoningReceived(
      await runTransform(createCredentialSseTransform({ windowSize: 4 }), [
        `data: {"choices":[{"index":0,"delta":{"reasoning_content":"r ${head}"}}]}\n\n`,
        `data: {"choices":[{"index":0,"delta":{"content":"answer"}}]}\n\n`,
        `data: {"choices":[{"index":0,"delta":{"reasoning_content":"${rest}"}}]}\n\n`,
        "data: [DONE]\n\n",
      ])
    );
    assert.equal(
      received.includes(`${head}${rest}`),
      false,
      `joined credential reached the client: ${JSON.stringify(received.slice(-90))}`
    );
  }
});

test("an unfinished last word of a drained lane is not deferred past the next lane (#21545)", async () => {
  // `credentialSafeCut` backs off the last unfinished token, so draining with it left the tail
  // word in the buffer until flush - i.e. after the answer had streamed ("tight." in the wild).
  // The drain must release an ordinary word at the transition and still withhold a credential.
  const joined = (
    await runTransform(createCredentialSseTransform({ windowSize: 4 }), [
      `data: {"choices":[{"index":0,"delta":{"reasoning_content":"kept tight."}}]}\n\n`,
      `data: {"choices":[{"index":0,"delta":{"content":"answer begins"}}]}\n\n`,
      "data: [DONE]\n\n",
    ])
  ).join("");

  let seenContent = false;
  let reasoning = "";
  let content = "";
  for (const line of joined.split("\n")) {
    if (!line.startsWith("data:")) continue;
    const payload = line.slice(5).trim();
    if (!payload || payload === "[DONE]") continue;
    let parsed: { choices?: Array<{ delta?: Record<string, unknown> }> };
    try {
      parsed = JSON.parse(payload);
    } catch {
      continue;
    }
    const delta = parsed.choices?.[0]?.delta ?? {};
    if (typeof delta.reasoning_content === "string" && delta.reasoning_content) {
      assert.equal(seenContent, false, "reasoning must not arrive after content started");
      reasoning += delta.reasoning_content;
    }
    if (typeof delta.content === "string" && delta.content) {
      seenContent = true;
      content += delta.content;
    }
  }

  assert.equal(reasoning, "kept tight.", "the drained lane keeps every character, in order");
  assert.equal(content, "answer begins");
});

type Delta = Record<string, unknown>;
const DONE = "data: [DONE]\n\n";

/** One chat chunk; `extra` goes to the root of the chunk. */
function chunk(delta: Delta, extra: Record<string, unknown> = {}): string {
  const identity = { id: "chatcmpl-1", object: "chat.completion.chunk", created: 7, model: "m" };
  return `data: ${JSON.stringify({ ...identity, choices: [{ index: 0, delta }], ...extra })}\n\n`;
}

async function send(chunks: string[], windowSize = 512): Promise<string> {
  return (await runTransform(createCredentialSseTransform({ windowSize }), chunks)).join("");
}

type Payload = Record<string, unknown> & {
  choices: Array<{ index: number; delta: Delta; finish_reason?: string | null }>;
};

function payloads(output: string): Payload[] {
  return output
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
}

/** Every piece of text the client receives, in order, as [field, text]. */
function received(output: string): Array<[string, string]> {
  return payloads(output).flatMap((payload) =>
    Object.entries((payload.choices?.[0]?.delta ?? {}) as Delta).filter(
      (entry): entry is [string, string] => typeof entry[1] === "string" && entry[1] !== ""
    )
  );
}

const textOf = (output: string, field: string): string =>
  received(output)
    .filter(([name]) => name === field)
    .map(([, text]) => text)
    .join("");

/** The reasoning that reaches the client before the first piece of the answer. */
function reasoningBeforeAnswer(output: string): string {
  const pieces = received(output);
  const answerAt = pieces.findIndex(([field]) => field === "content");
  return pieces
    .slice(0, answerAt < 0 ? pieces.length : answerAt)
    .filter(([field]) => field.startsWith("reasoning"))
    .map(([, text]) => text)
    .join("");
}

const pieces = (text: string, size: number): string[] =>
  Array.from({ length: Math.ceil(text.length / size) }, (_, at) =>
    text.slice(at * size, (at + 1) * size)
  );

// Invented values, assembled here so that no source line holds a key shape.
const FILLER = "Q7vN2kR9xW4mT8bZ1cL6pH3sD5fG0jYaEuIoKtXw";
const HEX = "0123456789abcdef".repeat(2);
const DASHES = "-".repeat(5);
const SAMPLES: Record<string, string> = {
  "project key": ["sk", "proj", FILLER].join("-"),
  "generic key": ["sk", FILLER].join("-"),
  "versioned key": ["sk", "ant", "api03", FILLER].join("-"),
  "underscore key": ["gsk", FILLER].join("_"),
  "house key": ["oma", "live", FILLER].join("_"),
  "cloud key": "AI" + "za" + FILLER,
  "repository key": ["ghp", FILLER.slice(0, 36)].join("_"),
  "chat key": ["xoxb", FILLER].join("-"),
  "payment key": ["sk", "live", FILLER].join("_"),
  "access id": "AK" + "IA" + "QWERTYUIOPASDFGH",
  "mail key": ["key", HEX].join("-"),
  "bot token": ["MTIz" + FILLER.slice(0, 20), FILLER.slice(0, 6), FILLER.slice(0, 27)].join("."),
  "signed token": ["ey" + "J" + FILLER.slice(0, 20), FILLER.slice(0, 20), FILLER.slice(5, 30)].join(
    "."
  ),
  "connection string": "postgres" + "://reader:" + FILLER.slice(0, 12) + "@db.internal/app",
  "header label": "x-api" + "-key: " + FILLER,
  "bearer header": "Authorization: " + "Bearer " + FILLER,
  "environment label": "CLIENT_" + "SECRET=" + FILLER,
  "labelled key": "api" + "_key: " + ["sk", "proj", FILLER].join("-"),
  "labelled value with a key prefix": "pass" + "word=" + "abcDEF9-" + "sk-" + FILLER.slice(0, 10),
  "key after an escape": "line" + "\\n" + ["sk", "proj", FILLER].join("-"),
  "camel case label": "client" + "Secret: " + FILLER,
  "key block": [
    DASHES + "BEGIN PRIVATE" + " KEY" + DASHES,
    FILLER,
    DASHES + "END PRIVATE" + " KEY" + DASHES,
  ].join("\n"),
};

for (const [shape, before, after] of [
  ["an empty answer field first", { content: "" }, {}],
  ["an empty answer field last", {}, { content: "" }],
  ["an empty tool call list", { tool_calls: [] }, {}],
  ["an empty tool call", { tool_calls: [{ index: 0, function: { arguments: "" } }] }, {}],
  ["the reasoning under its other name", {}, { reasoning: null }],
] as Array<[string, Delta, Delta]>) {
  test(`a chunk that also brings ${shape} does not change the channel (#21545)`, async () => {
    for (const [name, value] of Object.entries(SAMPLES)) {
      for (const size of [1, 3, 8, 24]) {
        const text = `the value is ${value} and that is all.`;
        const plain = pieces(text, size).map((part) => chunk({ reasoning_content: part }));
        const mixed = pieces(text, size).map((part) =>
          chunk({ ...before, reasoning_content: part, ...after })
        );
        const end = [chunk({ content: "ok" }), DONE];
        const expected = textOf(await send([...plain, ...end]), "reasoning_content");
        const output = await send([...mixed, ...end]);
        assert.equal(textOf(output, "reasoning_content"), expected, `${name} in pieces of ${size}`);
        assert.equal(reasoningBeforeAnswer(output), expected, "all of it before the answer");
        const sent = received(await send([...plain, ...end])).length;
        assert.equal(received(output).length, sent, "in as many chunks as without that field");
      }
    }
  });
}

test("reasoning and reasoning_content are one channel (#21545)", async () => {
  for (const [name, value] of Object.entries(SAMPLES)) {
    for (const size of [1, 3, 8, 24]) {
      const text = `the value is ${value} and that is all.`;
      const one = await send([
        ...pieces(text, size).map((part) => chunk({ reasoning: part })),
        chunk({ content: "ok" }),
        DONE,
      ]);
      const both = await send([
        ...pieces(text, size).map((part) => chunk({ reasoning: part, reasoning_content: part })),
        chunk({ content: "ok" }),
        DONE,
      ]);
      for (const field of ["reasoning", "reasoning_content"])
        assert.equal(textOf(both, field), textOf(one, "reasoning"), `${name} in ${field}, ${size}`);
      assert.equal(reasoningBeforeAnswer(both).length, textOf(one, "reasoning").length * 2);
    }
  }
});

test("a channel that resumes gives the same text as one that was never interrupted (#21545)", async () => {
  for (const [name, value] of Object.entries(SAMPLES)) {
    const text = `the value (${value}) is all.`;
    const whole = textOf(
      await send([chunk({ reasoning_content: text }), DONE]),
      "reasoning_content"
    );
    for (let at = 1; at < text.length; at++) {
      const output = await send([
        chunk({ reasoning_content: text.slice(0, at) }),
        chunk({ content: "meanwhile " }),
        chunk({ reasoning_content: text.slice(at) }),
        chunk({ content: "done" }),
        DONE,
      ]);
      assert.equal(
        textOf(output, "reasoning_content"),
        whole,
        `${name}, interrupted after ${at} characters`
      );
      assert.equal(textOf(output, "content"), "meanwhile done");
    }
  }
});

test("an ordinary ending leaves before the next channel starts (#21545)", async () => {
  for (const ending of [
    "that settles the answers",
    "the plan is risk-free",
    "a task-oriented approach.",
    "the result is 42",
    "Now",
    "it goes as follows:",
    "see https://example.com/docs",
    "done.\n",
    "\u{1F680}",
  ]) {
    const output = await send([
      chunk({ reasoning_content: ending }),
      chunk({ content: "answer" }),
      DONE,
    ]);
    assert.equal(reasoningBeforeAnswer(output), ending);
    assert.equal(textOf(output, "content"), "answer");
  }
});

test("the drained text goes out in a chunk with the stream identity and nothing else (#21545)", async () => {
  const output = await send([
    chunk({ reasoning_content: "thinking it over." }),
    chunk(
      { content: "answer" },
      { vendor_note: "a note", system_fingerprint: "fp", usage: { total_tokens: 3 } }
    ),
    DONE,
  ]);
  const drained = payloads(output).find(
    (payload) => payload.choices?.[0]?.delta?.reasoning_content === "thinking it over."
  );
  assert.deepEqual(drained, {
    id: "chatcmpl-1",
    object: "chat.completion.chunk",
    created: 7,
    model: "m",
    choices: [{ index: 0, delta: { reasoning_content: "thinking it over." } }],
  });
  assert.equal(output.split("a note").length - 1, 1, "the note is not repeated");
});

test("a chunk keeps its own event line when another one is drained before it (#21545)", async () => {
  const output = await send([
    `event: thinking\n${chunk({ reasoning_content: "thinking it over." })}`,
    `event: answer\n${chunk({ content: "answer" })}`,
    DONE,
  ]);
  const events = output
    .split("\n\n")
    .filter((event) => event.includes("data: {"))
    .map((event) => {
      const lines = event.split("\n");
      const delta = JSON.parse(lines.at(-1)!.slice(6)).choices[0].delta as Delta;
      return [lines.length > 1 ? lines[0] : "", Object.keys(delta).join()];
    });
  assert.deepEqual(events.slice(0, 3), [
    ["event: thinking", "reasoning_content"],
    ["event: thinking", "reasoning_content"],
    ["event: answer", "content"],
  ]);
});

test("a character split between chunks is not cut in half by the drain (#21545)", async () => {
  const [high, low] = ["\u{1F680}"[0], "\u{1F680}"[1]];
  const output = await send([
    chunk({ reasoning_content: `ready ${high}` }),
    chunk({ content: "answer" }),
    chunk({ reasoning_content: `${low} go` }),
    DONE,
  ]);
  const reasoning = received(output).filter(([field]) => field === "reasoning_content");
  assert.equal(reasoning.map(([, text]) => text).join(""), "ready \u{1F680} go");
  for (const [, text] of reasoning) assert.ok(text.isWellFormed(), JSON.stringify(text));
});

test("a reasoning summary ends in its own record before the answer starts (#21545)", async () => {
  const summary = { type: "reasoning.summary", index: 0, summary: "weighing both options." };
  const output = await send([
    chunk({ reasoning_details: [summary] }),
    chunk({ content: "answer" }),
    DONE,
  ]);
  const deltas = payloads(output).map((payload) => payload.choices[0].delta as Delta);
  const text = (delta: Delta) =>
    ((delta.reasoning_details ?? []) as Array<{ summary?: string }>)
      .map((detail) => detail.summary ?? "")
      .join("");
  const answerAt = deltas.findIndex((delta) => delta.content);
  assert.equal(deltas.slice(0, answerAt).map(text).join(""), summary.summary);
  assert.equal(
    received(output).some(([field]) => field.startsWith("reasoning")),
    false
  );
});

test("numbered records keep their order when the first one has to wait (#21545)", async () => {
  type Part = { index: number; summary?: string; function?: { arguments: string } };
  const shapes: Array<[string, (index: number, text: string) => Part]> = [
    ["reasoning_details", (index, summary) => ({ type: "reasoning.summary", index, summary })],
    ["tool_calls", (index, text) => ({ index, function: { arguments: text } })],
  ];
  const texts = ["the first ends in " + "sk-", "the second is complete."];
  for (const [field, part] of shapes) {
    const output = await send([
      ...texts.map((text, index) => chunk({ [field]: [part(index, text)] })),
      chunk({ content: "answer" }),
      DONE,
    ]);
    const parts = payloads(output).flatMap(
      (payload) => (payload.choices[0].delta[field] ?? []) as Part[]
    );
    const text = (record: Part) => record.summary ?? record.function?.arguments ?? "";
    const order = parts.filter(text).map(({ index }) => index);
    assert.deepEqual(order, [...order].sort(), field);
    texts.forEach((expected, index) => {
      const own = parts.filter((record) => record.index === index);
      assert.equal(own.map(text).join(""), expected, `${field} ${index}`);
    });
  }
});

test("a channel that starts through a record or an older field drains the others (#21545)", async () => {
  for (const [delta, field] of [
    [{ reasoning_details: [{ type: "reasoning.text", text: "one more thought." }] }, "record"],
    [{ function_call: { name: "search", arguments: "" } }, "older call"],
  ] as Array<[Delta, string]>) {
    const output = await send([chunk({ content: "let me look." }), chunk(delta)]);
    const [first] = received(output);
    assert.deepEqual(first, ["content", "let me look."], field);
    const at = payloads(output).findIndex((payload) => payload.choices[0].delta.content);
    const started = payloads(output).findIndex((payload) =>
      Object.keys(delta).some((key) => key in payload.choices[0].delta)
    );
    assert.ok(at < started, `${field}: the answer leaves first`);
  }
});

test("a tool call that starts drains the answer, and one choice does not drain another (#21545)", async () => {
  const start = { index: 0, id: "call_1", function: { name: "search", arguments: "" } };
  const two = (first: Delta, second: Delta) =>
    chunk(
      {},
      {
        choices: [
          { index: 0, delta: first },
          { index: 1, delta: second },
        ],
      }
    );
  const output = await send([
    two({ content: "let me look." }, { reasoning_content: "still thinking" }),
    two({ tool_calls: [start] }, { reasoning_content: " here" }),
  ]);
  const seen = payloads(output).flatMap((payload) =>
    (payload.choices as Array<{ index: number; delta: Delta }>).flatMap(({ index, delta }) =>
      Object.entries(delta)
        .filter(([, value]) => value !== "")
        .map(([field, value]) => (field === "tool_calls" ? "tool" : `${index}:${value}`))
    )
  );
  assert.deepEqual(seen, ["0:let me look.", "tool", "1:still thinking here"]);
});

test("the drained text does not wait for a metadata value that is still arriving (#21545)", async () => {
  const transform = createCredentialSseTransform({ windowSize: 512 });
  const writer = transform.writable.getWriter();
  const reader = transform.readable.getReader();
  const frames = [
    chunk(
      { reasoning_content: "thinking it over." },
      { usage_evidence: { note: "Authorization: ab" } }
    ),
    chunk({ content: "answer" }),
  ];
  const writing = (async () => {
    for (const frame of frames) await writer.write(new TextEncoder().encode(frame));
  })();
  let output = "";
  while (!output.includes("thinking it over.")) {
    const next = await Promise.race([
      reader.read(),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 1000).unref()),
    ]);
    if (!next) break;
    output += new TextDecoder().decode(next.value);
  }
  assert.ok(output.includes("thinking it over."), "it left while the stream was still open");
  const cancelling = reader.cancel();
  await writing.catch(() => undefined);
  await cancelling;
});

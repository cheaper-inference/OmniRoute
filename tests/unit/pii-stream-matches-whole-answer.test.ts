import test from "node:test";
import assert from "node:assert/strict";

process.env.PII_RESPONSE_SANITIZATION = "true";
process.env.PII_RESPONSE_SANITIZATION_MODE = "redact";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { clearPiiSettingsCache, setPiiSettings } = await import("../../src/lib/db/piiSettings.ts");
const { getPiiDetectionStats, resetPiiDetectionStats } =
  await import("../../src/lib/pii/piiDetectionStats.ts");
const { masksInStream, sanitizePII, sanitizePiiStreamText } =
  await import("../../src/lib/piiSanitizer.ts");
const { createPiiSseTransform } = await import("../../src/lib/streamingPiiTransform.ts");
const { previewPiiCustomPattern } = await import("../../src/shared/utils/piiCustomPatterns.ts");

interface Frame {
  type?: string;
  choices?: Array<{ index?: number; delta?: { content?: string } }>;
  delta?: string | { text?: string };
}

interface Format {
  start: object[];
  delta: (text: string) => object;
  end: (text: string) => object[];
  read: (frame: Frame) => string | undefined;
}

const FORMATS: Record<string, Format> = {
  "Chat Completions": {
    start: [],
    delta: (content) => ({ choices: [{ index: 0, delta: { content } }] }),
    end: () => [{ choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }],
    read: (frame) => frame.choices?.[0]?.delta?.content,
  },
  Messages: {
    start: [
      { type: "message_start", message: { id: "m", type: "message", role: "assistant" } },
      { type: "content_block_start", index: 0, content_block: { type: "text", text: "" } },
    ],
    delta: (text) => ({
      type: "content_block_delta",
      index: 0,
      delta: { type: "text_delta", text },
    }),
    end: () => [{ type: "content_block_stop", index: 0 }, { type: "message_stop" }],
    read: (frame) => (typeof frame.delta === "object" ? frame.delta.text : undefined),
  },
  Responses: {
    start: [],
    delta: (delta) => ({
      type: "response.output_text.delta",
      item_id: "i",
      output_index: 0,
      content_index: 0,
      delta,
    }),
    end: (text) => [
      {
        type: "response.output_text.done",
        item_id: "i",
        output_index: 0,
        content_index: 0,
        text,
      },
    ],
    read: (frame) =>
      frame.type === "response.output_text.delta" && typeof frame.delta === "string"
        ? frame.delta
        : undefined,
  },
};

function split(text: string, size: number): string[] {
  const chars = Array.from(text);
  const chunks: string[] = [];
  for (let i = 0; i < chars.length; i += size) chunks.push(chars.slice(i, i + size).join(""));
  return chunks;
}

async function send(frames: object[]): Promise<Frame[]> {
  const encoder = new TextEncoder();
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      for (const frame of frames) {
        const { type } = frame as Frame;
        const event = type ? `event: ${type}\n` : "";
        controller.enqueue(encoder.encode(`${event}data: ${JSON.stringify(frame)}\n\n`));
      }
      controller.close();
    },
  });
  const body = await new Response(source.pipeThrough(createPiiSseTransform())).text();
  return body
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)) as Frame);
}

async function stream(
  text: string,
  size: number,
  format: Format = FORMATS["Chat Completions"],
  end: object[] = format.end(text)
) {
  const frames = await send([...format.start, ...split(text, size).map(format.delta), ...end]);
  return frames.map((frame) => format.read(frame) ?? "").join("");
}

function useRules(enabledTypes: string[] | null, patterns: string[] = [], enabled = true) {
  setPiiSettings({
    enabledTypes,
    customPatterns: patterns.map((pattern, index) => ({
      id: `p${index}`,
      name: `p${index}`,
      type: "regex",
      pattern,
      enabled,
    })),
  });
  clearPiiSettingsCache();
}

/** How many characters of a long answer stay behind after its first chunk. */
async function heldBack(): Promise<number> {
  const text = "12 ".repeat(1500);
  const [first] = await send([FORMATS["Chat Completions"].delta(text)]);
  return text.length - (first.choices?.[0]?.delta?.content ?? "").length;
}

const START = { sent: "", read: new Map<RegExp, number>() };
const run = (length: number) =>
  Array.from({ length }, (_, i) => "abcdefghjkmnpqrstuvwxyz23456789"[(i * 7) % 31]).join("");
const FILLER = "plain words of the answer ".repeat(12);

test.beforeEach(() => {
  process.env.PII_RESPONSE_SANITIZATION_MODE = "redact";
  useRules(null);
});
test.after(() => resetDbInstance());

const CASES: Array<[name: string, text: string, masked: string]> = [
  ["a long API key", `key token_${run(256)} ok`, "key [API_KEY_REDACTED] ok"],
  ["an email with a two-part suffix", "to ana@example.com.br ok", "to [EMAIL_REDACTED] ok"],
  ["a short IPv6 address", "host fe80::1a2b:3c4d:5e6f ok", "host [IP_REDACTED] ok"],
  ["zero-width characters in a value", "to ana@exa\u200bmple.com ok", "to [EMAIL_REDACTED] ok"],
  ["emoji next to a value", "😀 ana@example.com 😀", "😀 [EMAIL_REDACTED] 😀"],
  ["a value in text with no spaces", "联系ana@example.com谢谢", "联系[EMAIL_REDACTED]谢谢"],
  [
    "a value judged by the word before it",
    "Tax ref 1000000008 ok",
    "Tax ref [ZA_TAXREF_REDACTED] ok",
  ],
  [
    "a value judged by a word that invisible characters push away",
    `Tax ${"\u200b".repeat(60)}ref 1000000008 ok`,
    `Tax ${"\u200b".repeat(60)}ref [ZA_TAXREF_REDACTED] ok`,
  ],
  [
    "a card right after another number",
    "ids 1234 5678 9012 3456 4111 1111 1111 1111 ok",
    "ids 1234 5678 9012 3456 [CC_REDACTED] ok",
  ],
  [
    "a card with many invisible characters inside",
    `card 4111 1111 ${"\u200b".repeat(250)}1111 1111 ok`,
    "card [CC_REDACTED] ok",
  ],
  ["an email after a long code", `to ${run(240)}-ana@example.com ok`, "to [EMAIL_REDACTED] ok"],
  [
    "an email joined to a long one",
    `to ana@${"mail.".repeat(12)}example.com_bob@example.com ok`,
    "to [EMAIL_REDACTED]_[EMAIL_REDACTED] ok",
  ],
  ["values inside an email", "to x.10.0.0.1-10.0.0.2@example.com ok", "to [IP_REDACTED] ok"],
  ["a number longer than a phone", "order 07418529630741 ok", "order 07418529630741 ok"],
  ["a Python slice", "y = x[::2] + z[::-1]", "y = x[::2] + z[::-1]"],
];

for (const [name, text, masked] of CASES) {
  test(`${name} comes out of a stream as in a whole answer`, async () => {
    const answer = `${FILLER}${text} ${FILLER}`;
    const expected = `${FILLER}${masked} ${FILLER}`;
    assert.equal(sanitizePII(answer).text, expected);
    for (const size of [1, 3, 7, 40]) {
      assert.equal(await stream(answer, size), expected, `chunks of ${size}`);
    }
  });
}

for (const [name, format] of Object.entries(FORMATS)) {
  test(`a long API key is masked in a ${name} stream`, async () => {
    const answer = `${FILLER}token_${run(256)} ${FILLER}`;
    assert.equal(await stream(answer, 9, format), `${FILLER}[API_KEY_REDACTED] ${FILLER}`);
  });
}

for (const [name, end] of [
  ["with a stop signal", undefined],
  ["with no stop signal", []],
] as const) {
  test(`an answer cut inside a value shows none of it, ${name}`, async () => {
    const out = await stream(`${FILLER}token_${run(300)}`, 9, undefined, end && [...end]);
    assert.equal(out, `${FILLER}[API_KEY_REDACTED]`);
  });
}

test("an open custom pattern masks a long value", async () => {
  useRules([], ["ACME-[a-z0-9]+", "CORP-[a-z0-9]{60,400}"]);
  for (const prefix of ["ACME-", "CORP-"]) {
    assert.equal(
      await stream(`${FILLER}${prefix}${run(300)} ${FILLER}`, 9),
      `${FILLER}[CUSTOM_REDACTED] ${FILLER}`
    );
  }
});

for (const [name, answer, keep] of [
  ["values that touch", "ACME-1111ACME-2222 ok", 12],
  ["emails cut before what joins them", "ana@example.com_bob@example.com ok", 19],
  ["emails cut after what joins them", "ana@example.com_bob@example.com ok", 18],
  ["emails joined by a hidden character too", "ana@example.com-\u200bbob@example.com ok", 18],
] as Array<[string, string, number]>) {
  test(`${name} stay together`, () => {
    useRules(null, ["ACME-\\d{4}"]);
    const { text, rest } = sanitizePiiStreamText(START, answer, keep);
    assert.deepEqual([text, rest], ["", answer]);
  });
}

test("a custom pattern that matches almost everything lets none of it out", async () => {
  useRules([], ["[a-z ]{2,300}"]);
  const out = await stream(FILLER.repeat(5), 9);
  assert.equal(out.replaceAll("[CUSTOM_REDACTED]", ""), "");
});

test("text held back in the middle of an emoji keeps the value before it whole", () => {
  useRules([], ["ACME-.{4}"]);
  const answer = "ACME-abc😀 ok";
  const { text, rest } = sanitizePiiStreamText(START, answer, 4);
  assert.deepEqual([text, rest], ["", answer]);
});

test("block mode refuses a long value in a stream", async () => {
  process.env.PII_RESPONSE_SANITIZATION_MODE = "block";
  await assert.rejects(stream(`${FILLER}token_${run(256)} ${FILLER}`, 9), /Blocked response/);
});

test("a value over the hold limit never shows its start", async () => {
  const value = `token_${run(9000)}`;
  const out = await stream(`${FILLER}${value} ${FILLER}`, 40);
  assert.ok(out.startsWith(`${FILLER}[API_KEY_REDACTED]`));
  assert.ok(!out.includes(value.slice(0, 40)));
});

for (const start of ["", "token_"]) {
  test(`the hold limit does not change what is masked after it (start: "${start}")`, async () => {
    for (const size of [40, 997]) {
      const out = await stream(`${FILLER}${start}${run(9000)}ana@example.com ok`, size);
      assert.equal(out.slice(-19), "[EMAIL_REDACTED] ok", `chunks of ${size}`);
    }
  });
}

test("a window over the hold limit is still respected", () => {
  const { text, rest } = sanitizePiiStreamText(START, "ab ".repeat(4000), 9000);
  assert.deepEqual([text.length, rest.length], [3000, 9000]);
});

test("a value over the hold limit goes out masked instead of holding the answer", () => {
  const { text, rest } = sanitizePiiStreamText(START, `token_${run(9000)}`, 200);
  assert.deepEqual([text, rest], ["[API_KEY_REDACTED]", ""]);
});

test("two choices in one stream keep their own text", async () => {
  const texts = [`a token_${run(256)} ${FILLER}`, `b ana@example.com.br ${FILLER}`];
  const [first, second] = texts.map((text) => split(text, 9));
  const frames: object[] = [];
  for (let i = 0; i < Math.max(first.length, second.length); i++) {
    [first[i], second[i]].forEach((content, index) => {
      if (content) frames.push({ choices: [{ index, delta: { content } }] });
    });
  }
  frames.push({ choices: [0, 1].map((index) => ({ index, delta: {}, finish_reason: "stop" })) });
  const out = ["", ""];
  for (const frame of await send(frames)) {
    for (const choice of frame.choices ?? []) out[choice.index ?? 0] += choice.delta?.content ?? "";
  }
  assert.deepEqual(out, [`a [API_KEY_REDACTED] ${FILLER}`, `b [EMAIL_REDACTED] ${FILLER}`]);
});

const delta = (index: number, content: string) => ({ index, delta: { content } });
const stop = (index: number) => ({ index, delta: {}, finish_reason: "stop" });
for (const [name, ...frames] of [
  ["before the other one goes on", [stop(0)], [delta(1, "ample.com ok")], [stop(1)]],
  [
    "in a frame that has more of the other one",
    [stop(0), delta(1, "am")],
    [delta(1, "ple.com ok")],
  ],
  ["after the last text of the other one", [delta(1, "ample.com ok")], [stop(0)], [stop(1)]],
  ["after a frame with no choices", undefined, [stop(0)], [delta(1, "ample.com ok")], [stop(1)]],
] as Array<[string, ...(object[] | undefined)[]]>) {
  test(`a choice that ends ${name} leaves its text held`, async () => {
    const out = ["", ""];
    const sent = [[delta(0, "a done")], [delta(1, "b ana@ex")], ...frames];
    for (const frame of await send(sent.map((choices) => ({ choices })))) {
      for (const choice of frame.choices ?? []) {
        out[choice.index ?? 0] += choice.delta?.content ?? "";
      }
    }
    assert.deepEqual(out, ["a done", "b [EMAIL_REDACTED] ok"]);
  });
}

test("too much unfinished reasoning ends the stream with an error", async () => {
  const reasoning_details = Array.from({ length: 40 }, (_, index) => ({
    type: "reasoning.summary",
    index,
    summary: `token_${run(8000)}`,
  }));
  const frame = { choices: [{ index: 0, delta: { reasoning_details } }] };
  await assert.rejects(send([frame]), /detail text limit exceeded/);
});

test("a held value is counted once", async () => {
  resetPiiDetectionStats();
  await stream(`${FILLER}ana@example.com token_${run(256)} ${FILLER}`, 3);
  assert.deepEqual(getPiiDetectionStats().response, { email: 1, api_key_generic: 1 });
});

for (const [name, pattern, value] of [
  ["a fixed length", "CORP-[a-z0-9]{300}", `CORP-${run(300)}`],
  ["a required ending", "CORP-[a-z0-9]{1,600}-END", `CORP-${run(600)}-END`],
]) {
  test(`a custom pattern with ${name} past the default window is masked in a stream`, async () => {
    useRules([], [pattern]);
    const out = await stream(`${FILLER}${value} ${FILLER}`, 9);
    assert.equal(out, `${FILLER}[CUSTOM_REDACTED] ${FILLER}`);
  });
}

for (const [name, patterns, expected, enabled = true] of [
  ["the longest pattern sets it", ["CORP-[a-z0-9]{300}", "ACME-[a-z0-9]{500}"], 505],
  ["a disabled pattern does not count", ["CORP-[a-z0-9]{300}"], 200, false],
  ["a pattern of 1,024 characters still fits", ["[a-z]{1024}"], 1024],
  ["a longer pattern leaves the default", ["[a-z]{1025}"], 200],
  ["an open pattern leaves the default", ["ACME-[a-z0-9]+"], 200],
] as Array<[string, string[], number, boolean?]>) {
  test(`stream window: ${name}`, async () => {
    useRules([], patterns, enabled);
    assert.equal(await heldBack(), expected);
  });
}

test("stream window: a larger PII_WINDOW_SIZE still counts", async (t) => {
  process.env.PII_WINDOW_SIZE = "2000";
  t.after(() => delete process.env.PII_WINDOW_SIZE);
  useRules([], ["CORP-[a-z0-9]{300}"]);
  assert.equal(await heldBack(), 2000);
});

for (const [name, pattern, value] of [
  ["a long value of a known length", "CORP-[a-z0-9]{300}", `CORP-${run(300)}`],
  ["a value past every window", "CORP-[a-z0-9]{1500}", `CORP-${run(1500)}`],
  ["a long value of an open pattern", "CORP-[a-z0-9]+", `CORP-${run(1500)}`],
  ["a long value that needs its ending", "CORP-[a-z0-9]+-END", `CORP-${run(300)}-END`],
  ["a short value that needs its ending", "CORP-[a-z0-9]+-END", "CORP-1a-END"],
  ["a value that needs text far after it", "CORP-[0-9]+(?=:[a-z0-9]+!)", `CORP-77:${run(300)}!`],
  [
    "a value that needs text far before it",
    "(?<=id:[a-z ]+)[0-9]{8}",
    `id:${"ab ".repeat(100)}12345678`,
  ],
  ["a value that starts like a shorter one", "CORP-[a-z0-9]+-END|CORP-", `CORP-${run(300)}-END`],
]) {
  test(`the pattern test in the panel is right about ${name}`, async () => {
    useRules([], [pattern]);
    const sampleText = `${FILLER}${value} ${FILLER}`;
    const result = previewPiiCustomPattern({ type: "regex", pattern, sampleText });
    assert.ok(result.valid);
    const masked = (await stream(sampleText, 4)) === result.preview;
    assert.equal(masksInStream(sampleText, result.regex), masked);
  });
}

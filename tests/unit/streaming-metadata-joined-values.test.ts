import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The metadata window masks the values that arrive on one path as one text, so a credential
// split between two of them is still found. A value that is a credential by itself has to stay
// masked too, whatever text its neighbours put next to it.

const isolated = fs.mkdtempSync(path.join(os.tmpdir(), "streaming-metadata-joined-"));
const originalDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = path.join(isolated, "data");

const { createCredentialSseTransform } =
  await import("../../src/lib/streamingCredentialTransform.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

test.after(() => {
  resetDbInstance();
  if (originalDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = originalDataDir;
  fs.rmSync(isolated, { recursive: true, force: true });
});

const frame = (value: unknown) => `data: ${JSON.stringify(value)}\n\n`;
const named = (event: { type: string; [field: string]: unknown }) =>
  `event: ${event.type}\n` + frame(event);
const chunk = (fields: object, delta: object = {}, finish: string | null = null) =>
  frame({
    id: "c1",
    object: "chat.completion.chunk",
    choices: [{ index: 0, delta, finish_reason: finish }],
    ...fields,
  });
const lane = { item_id: "msg_1", output_index: 0, content_index: 0 };

// `put` brings a value on one metadata path, `stop` brings one on the frame that ends the block,
// and `answer` writes reply text.
const SHAPES = [
  {
    shape: "nested Chat metadata",
    put: (note: string) => chunk({ usage_evidence: { note } }),
    stop: (note: string) => chunk({ usage_evidence: { note } }, {}, "stop"),
    answer: (content: string) => chunk({}, { content }),
    close: "data: [DONE]\n\n",
  },
  {
    shape: "root Chat metadata",
    put: (note: string) => chunk({ usage_evidence: note }),
    stop: (note: string) => chunk({ usage_evidence: note }, {}, "stop"),
    answer: (content: string) => chunk({}, { content }),
    close: "data: [DONE]\n\n",
  },
  {
    shape: "Messages metadata",
    put: (note: string) =>
      named({
        type: "content_block_delta",
        index: 0,
        delta: { type: "text_delta", text: "" },
        usage_evidence: note,
      }),
    stop: (note: string) => named({ type: "content_block_stop", index: 0, usage_evidence: note }),
    answer: (text: string) =>
      named({ type: "content_block_delta", index: 0, delta: { type: "text_delta", text } }),
    close: named({ type: "message_stop" }),
  },
  {
    shape: "Responses metadata",
    put: (note: string) =>
      named({ type: "response.output_text.delta", ...lane, delta: "", usage_evidence: note }),
    stop: (note: string) =>
      named({ type: "response.output_text.done", ...lane, text: "", usage_evidence: note }),
    answer: (delta: string) => named({ type: "response.output_text.delta", ...lane, delta }),
    close: named({ type: "response.completed", response: { output: [] } }),
  },
];

const word = (length: number) => "Q7w2E9r4T1y6U3i8O5p0A7s2D9f4G1h6J3k8L5z0".slice(0, length);
const hex = "0f1e2d3c4b5a69788796a5b4c3d2e1f0";

// What each one is, and the part of it that must never be readable. None is real.
const CREDENTIALS: Record<string, { text: string; secret: string }> = {
  groq: { text: "gsk" + "_" + word(36), secret: word(36) },
  xai: { text: "xai" + "-" + word(36), secret: word(36) },
  github: { text: "gh" + "p_" + word(36), secret: word(36) },
  stripe: { text: "sk" + "_live_" + word(27), secret: word(27) },
  twilio: { text: "S" + "K" + hex, secret: hex },
  jwt: {
    text: "ey" + "J" + word(20) + "." + word(27) + "." + word(22),
    secret: word(20) + "." + word(27) + "." + word(22),
  },
  auth_header: { text: "Authorization: Bearer " + word(30), secret: word(30) },
  slack: { text: "xox" + "b-" + word(24), secret: word(24) },
  oma_live: { text: "oma" + "_live_" + word(32), secret: word(32) },
  openai_compatible: { text: "sk" + "-" + hex, secret: hex },
};
// Used at the root of a Chat chunk, where a value is carried whole however short.
const CARRIED: typeof CREDENTIALS = {
  discord: {
    text: "M" + word(23) + "." + word(6) + "." + word(27),
    secret: word(23) + "." + word(6) + "." + word(27),
  },
};

/** The values that reach one path, in order. `own` is the credential and `other` another one. */
const SEQUENCES: Record<string, (own: string, other: string) => string[]> = {
  "sent twice": (own) => [own, own],
  "sent three times": (own) => [own, own, own],
  "sent four times": (own) => [own, own, own, own],
  "before a letter": (own) => [own, "x"],
  "before a digit": (own) => [own, "7"],
  "before an underscore": (own) => [own, "_"],
  "before a word": (own) => [own, "observed_characters"],
  "after a letter": (own) => ["x", own],
  "between letters": (own) => ["x", own, "x"],
  "before another credential": (own, other) => [own, other],
  "around another credential": (own, other) => [own, other, own],
  "after an image": (own) => ["data:image/png;base64,AAAA", own],
};

/** The same credential in pieces, alone or next to something that hides where it starts or ends. */
const splits = (own: string, other: string): Record<string, string[]> => {
  const halves = (text: string) => [text.slice(0, text.length >> 1), text.slice(text.length >> 1)];
  const quarters = halves(own).flatMap(halves);
  return {
    "in halves": halves(own),
    "in four pieces": quarters,
    "whole, then in halves": [own, ...halves(own)],
    "in halves, then whole": [...halves(own), own],
    "in halves between two whole ones": [own, ...halves(own), own],
    "in halves twice": [...halves(own), ...halves(own)],
    "in halves before another in halves": [...halves(own), ...halves(other)],
    "in halves after a letter": ["x", ...halves(own)],
    "in halves before a letter": [...halves(own), "x"],
    "in four pieces between letters": ["x", ...quarters, "x"],
  };
};

async function transformed(chunks: string[]): Promise<string> {
  const source = new Response(chunks.join("")).body!;
  return new Response(source.pipeThrough(createCredentialSseTransform())).text();
}

function metadataText(value: unknown, inside = false): string {
  if (typeof value === "string") return inside ? value : "";
  if (!value || typeof value !== "object") return "";
  return Object.entries(value)
    .map(([key, child]) => metadataText(child, inside || key === "usage_evidence"))
    .join("");
}

const events = (out: string): unknown[] =>
  out
    .split("\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));

/** Length of the longest piece of `secret` that `text` shows. */
function shown(secret: string, text: string): number {
  let longest = 0;
  for (let at = 0; at + longest < secret.length; at++)
    while (at + longest < secret.length && text.includes(secret.slice(at, at + longest + 1)))
      longest++;
  return longest;
}

for (const { shape, put, stop, answer, close } of SHAPES) {
  // The three ways a held value leaves: with the next value on its path, on the frame that ends
  // the block, and when answer text or the end of the stream sets it free.
  const exits: Record<string, (values: string[]) => string[]> = {
    "the next value": (values) => [...values.map(put), put(" " + "word ".repeat(140)), close],
    "a stop frame": (values) => [...values.slice(0, -1).map(put), stop(values.at(-1)!), close],
    "the end of the stream": (values) => [...values.map(put), close],
    "answer text": (values) => [...values.map(put), answer("hello ".repeat(200)), close],
    "answer text in between": (values) => [
      put(values[0]),
      answer("hello ".repeat(200)),
      ...values.slice(1).map(put),
      close,
    ],
  };
  const names = Object.keys(CREDENTIALS);
  for (const [index, name] of names.entries()) {
    test(`${shape}: a ${name} value stays masked next to its neighbours`, async () => {
      const { text, secret } = CREDENTIALS[name];
      const other = CREDENTIALS[names[(index + 1) % names.length]].text;
      for (const [where, sequence] of Object.entries(SEQUENCES))
        for (const [exit, chunks] of Object.entries(exits)) {
          const out = events(await transformed(chunks(sequence(text, other))));
          const seen = out.map((event) => metadataText(event)).join("");
          assert.ok(shown(secret, seen) < 8, `${where}, released by ${exit}: ${seen}`);
          assert.ok(seen.includes("[REDACTED:"), `${where}, released by ${exit}: no mask`);
        }
    });
  }

  test(`${shape}: a credential split between values is still masked`, async () => {
    const carried = shape === "root Chat metadata" ? CARRIED : {};
    const credentials = Object.entries({ ...CREDENTIALS, ...carried });
    for (const [index, [name, { text, secret }]] of credentials.entries()) {
      const other = credentials[(index + 1) % credentials.length][1].text;
      for (const [where, values] of Object.entries(splits(text, other)))
        for (const [exit, chunks] of Object.entries(exits)) {
          // Answer text sets the first half free, and a `done` event brings a complete value.
          if (exit === "answer text in between" && shape !== "root Chat metadata") continue;
          if (exit === "a stop frame" && shape === "Responses metadata") continue;
          const seen = events(await transformed(chunks(values)))
            .map((event) => metadataText(event))
            .join("");
          assert.ok(shown(secret, seen) < 8, `${name}, ${where}, released by ${exit}: ${seen}`);
        }
    }
  });
}

test("text with a boundary in an earlier value still leaves as the held text grows", async () => {
  const { put, close } = SHAPES[1];
  const values = ["one two", "x".repeat(600), "y".repeat(600)];
  const seen = events(await transformed([...values.map(put), close])).map((event) =>
    metadataText(event)
  );
  // The boundary is in the first value only. What follows it has none and stays whole.
  assert.deepEqual(seen, ["", "one ", "", "two" + values[1] + values[2]]);
});

test("a credential with a known prefix is masked across many values", async () => {
  for (const name of ["groq", "stripe", "oma_live"]) {
    const { text, secret } = CREDENTIALS[name];
    for (const { shape, put, close } of SHAPES)
      for (const size of [1, 3, 5]) {
        const pieces = text.match(new RegExp(`.{1,${size}}`, "g"))!;
        const out = events(await transformed([...["x", ...pieces, "x"].map(put), close]));
        const seen = out.map((event) => metadataText(event)).join("");
        assert.ok(shown(secret, seen) < 8, `${shape}, ${name} in pieces of ${size}: ${seen}`);
      }
  }
});

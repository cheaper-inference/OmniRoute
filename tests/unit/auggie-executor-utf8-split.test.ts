/**
 * A multi-byte character whose UTF-8 bytes reach Auggie's stdout in two reads
 * must stay whole in the response, streamed or not.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { writeNodeCliFixture } from "../helpers/nodeCliFixture.ts";

const { AuggieExecutor } = await import("@omniroute/open-sse/executors/auggie");

const TMP_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-auggie-utf8-"));
const EXPECTED = "héllo 世界";

// Fake CLI: writes "héllo 世界" in two reads, cut after the first byte of "世".
const SPLIT_WRITER = [
  `const bytes = Buffer.from("68c3a96c6c6f20e4b896e7958c", "hex");`,
  `process.stdout.write(bytes.subarray(0, 8));`,
  `setTimeout(() => process.stdout.write(bytes.subarray(8)), 50);`,
].join("\n");

async function readSseEvents(response: Response): Promise<Record<string, unknown>[]> {
  const text = await response.text();
  const events: Record<string, unknown>[] = [];
  for (const line of text.split("\n")) {
    if (!line.startsWith("data: ")) continue;
    const payload = line.slice("data: ".length).trim();
    if (payload === "[DONE]") continue;
    events.push(JSON.parse(payload));
  }
  return events;
}

async function withAuggieBin<T>(fn: () => Promise<T>): Promise<T> {
  const prevBin = process.env.AUGGIE_BIN;
  process.env.AUGGIE_BIN = writeNodeCliFixture(TMP_DIR, "fake-auggie-utf8-split", SPLIT_WRITER);
  try {
    return await fn();
  } finally {
    if (prevBin === undefined) delete process.env.AUGGIE_BIN;
    else process.env.AUGGIE_BIN = prevBin;
  }
}

test.after(() => {
  fs.rmSync(TMP_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("execute() keeps a character split across stdout reads whole (non-streaming)", async () => {
  await withAuggieBin(async () => {
    const executor = new AuggieExecutor();
    const { response } = await executor.execute({
      model: "sonnet4.6",
      body: { messages: [{ role: "user", content: "hello" }] },
      stream: false,
      credentials: {} as never,
    });

    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.choices[0].message.content, EXPECTED);
  });
});

test("execute() keeps a character split across stdout reads whole (streaming)", async () => {
  await withAuggieBin(async () => {
    const executor = new AuggieExecutor();
    const { response } = await executor.execute({
      model: "sonnet4.6",
      body: { messages: [{ role: "user", content: "hello" }] },
      stream: true,
      credentials: {} as never,
    });

    const events = await readSseEvents(response);
    let content = "";
    for (const event of events) {
      const choices = event.choices as Array<{ delta?: { content?: string } }> | undefined;
      content += choices?.[0]?.delta?.content ?? "";
    }
    assert.equal(content, EXPECTED);
  });
});

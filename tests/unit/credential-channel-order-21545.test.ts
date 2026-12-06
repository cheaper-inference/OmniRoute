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
  assert.ok(runs[0].text.startsWith("old "), `the held tail leads: ${JSON.stringify(runs[0].text)}`);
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

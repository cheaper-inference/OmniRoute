import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { QoderExecutor } from "../../open-sse/executors/qoder.ts";
import { buildQoderUsage, parseQoderCliResult } from "../../open-sse/services/qoderCli.ts";
import { extractUsageFromResponse } from "../../open-sse/handlers/usageExtractor.ts";
import { computeCostFromPricing } from "../../src/lib/usage/costCalculator.ts";

// Synthetic `--print --output-format json` result in the Claude Code result-envelope shape.
const withUsage = (usage: unknown) =>
  JSON.stringify({ type: "result", subtype: "success", is_error: false, result: "hi", usage });

/**
 * Fake qodercli: `--list-models` lists one model, `--print` prints the given envelope.
 * The run uses a temporary config directory and the print transport, so it never writes
 * under the home directory and an inherited `QODER_CLI_TRANSPORT=acp` cannot change it.
 */
async function withStubPrint(envelope: string, fn: () => Promise<void>) {
  const prevBin = process.env.CLI_QODER_BIN;
  const prevConfigDir = process.env.QODER_CLI_CONFIG_DIR;
  const prevTransport = process.env.QODER_CLI_TRANSPORT;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "qodercli-usage-"));
  process.env.QODER_CLI_CONFIG_DIR = path.join(dir, "config");
  delete process.env.QODER_CLI_TRANSPORT;
  fs.writeFileSync(path.join(dir, "envelope.json"), envelope);
  const stub = path.join(dir, "qodercli");
  fs.writeFileSync(
    stub,
    [
      "#!/bin/sh",
      'case "$*" in',
      '  *--list-models*) printf "MODEL\\nAuto\\nQwen3-Coder\\n"; exit 0;;',
      `  *--print*) cat >/dev/null; cat "${dir}/envelope.json"; exit 0;;`,
      "esac",
      "exit 0",
    ].join("\n"),
    { mode: 0o755 }
  );
  process.env.CLI_QODER_BIN = stub;
  try {
    await fn();
  } finally {
    if (prevBin === undefined) delete process.env.CLI_QODER_BIN;
    else process.env.CLI_QODER_BIN = prevBin;
    if (prevConfigDir === undefined) delete process.env.QODER_CLI_CONFIG_DIR;
    else process.env.QODER_CLI_CONFIG_DIR = prevConfigDir;
    if (prevTransport === undefined) delete process.env.QODER_CLI_TRANSPORT;
    else process.env.QODER_CLI_TRANSPORT = prevTransport;
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}

const run = (stream: boolean) =>
  new QoderExecutor().execute({
    model: "qwen3-coder-plus",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream,
    credentials: { apiKey: "pt-usage-fixture" },
  });

const FULL = { input_tokens: 12, output_tokens: 3, cache_read_input_tokens: 8 };

test("parseQoderCliResult reads the usage block of the print result", () => {
  const parsed = parseQoderCliResult(withUsage({ ...FULL, cache_creation_input_tokens: 5 }));
  assert.deepEqual(parsed.usage, { input: 12, output: 3, cacheRead: 8, cacheCreation: 5 });
});

test("parseQoderCliResult has no usage when the block is absent, empty or malformed", () => {
  for (const usage of [
    undefined,
    {},
    "x",
    [],
    { input_tokens: "12", output_tokens: -3 },
    { input_tokens: 1.5, output_tokens: 0.5 },
  ]) {
    assert.equal("usage" in parseQoderCliResult(withUsage(usage)), false);
  }
});

test("non-stream completion reports the CLI usage with the cache read split out", async () => {
  await withStubPrint(withUsage(FULL), async () => {
    const { response } = await run(false);
    const payload = (await response.json()) as { usage: Record<string, unknown> };
    assert.deepEqual(payload.usage, {
      prompt_tokens: 20,
      completion_tokens: 3,
      total_tokens: 23,
      prompt_tokens_details: { cached_tokens: 8 },
    });
  });
});

test("a cache write stays outside prompt_tokens like the Claude translator reports it", async () => {
  await withStubPrint(withUsage({ ...FULL, cache_creation_input_tokens: 5 }), async () => {
    const { response } = await run(false);
    const payload = (await response.json()) as { usage: Record<string, unknown> };
    assert.equal(payload.usage.prompt_tokens, 20);
    assert.deepEqual(payload.usage.prompt_tokens_details, {
      cached_tokens: 8,
      cache_creation_tokens: 5,
      cache_creation_in_prompt: false,
    });
  });
});

test("stream ends with the CLI usage on the stop chunk before [DONE]", async () => {
  await withStubPrint(withUsage(FULL), async () => {
    const { response } = await run(true);
    const frames = (await response.text())
      .split("\n\n")
      .filter((frame) => frame.startsWith("data: ") && !frame.includes("[DONE]"))
      .map((frame) => JSON.parse(frame.slice(6)));
    const last = frames[frames.length - 1];
    assert.equal(last.choices[0].finish_reason, "stop");
    assert.deepEqual(last.usage, {
      prompt_tokens: 20,
      completion_tokens: 3,
      total_tokens: 23,
      prompt_tokens_details: { cached_tokens: 8 },
    });
    assert.equal(frames.filter((frame) => "usage" in frame).length, 1);
  });
});

test("without a usage block the completion keeps zero usage and the stream carries none", async () => {
  await withStubPrint(withUsage(undefined), async () => {
    const payload = (await (await run(false)).response.json()) as { usage: unknown };
    assert.deepEqual(payload.usage, { prompt_tokens: 0, completion_tokens: 0, total_tokens: 0 });
    const body = await (await run(true)).response.text();
    assert.equal(body.includes('"usage"'), false);
  });
});

test("a fractional count is dropped like any other invalid count", () => {
  const parsed = parseQoderCliResult(
    withUsage({ input_tokens: 1.5, output_tokens: 3, cache_read_input_tokens: 8 })
  );
  assert.deepEqual(parsed.usage, { input: 0, output: 3, cacheRead: 8, cacheCreation: 0 });
});

test("billing: the extracted usage keeps the cache write outside the prompt, so input 12 is priced as 12", () => {
  // Input 12, cache read 8, cache write 5 -> prompt_tokens 20 with the write outside it.
  const usage = buildQoderUsage({ input: 12, output: 3, cacheRead: 8, cacheCreation: 5 });
  const extracted = extractUsageFromResponse({ usage }, "qoder");
  assert.equal(extracted.prompt_tokens, 20);
  // $1 per input token and nothing for the other buckets: the cost is the priced input tokens.
  const pricing = { input: 1_000_000, cached: 0, cache_creation: 0, output: 0 };
  assert.equal(computeCostFromPricing(pricing, extracted, { provider: "qoder" }), 12);
  assert.equal(extracted.prompt_tokens_details?.cache_creation_in_prompt, false);
});

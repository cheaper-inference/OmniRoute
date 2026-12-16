/**
 * Bedrock guardrail settings. A connection can name a guardrail (providerSpecificData
 * guardrailIdentifier, guardrailVersion, guardrailTrace). The Bedrock Converse route then sends
 * it as the request's `guardrailConfig`, which is the Converse form of the x-amzn-bedrock-guardrail*
 * headers of InvokeModel. A connection with no guardrailIdentifier sends nothing new.
 */
import test from "node:test";
import assert from "node:assert/strict";

import { BedrockExecutor } from "../../open-sse/executors/bedrock.ts";

type Sent = { input: Record<string, unknown> };

function executorWith(sent: Sent[], streaming = false) {
  return new BedrockExecutor(() => ({
    send: async (command: Sent) => {
      sent.push(command);
      if (streaming) {
        return {
          stream: (async function* () {
            yield { messageStop: { stopReason: "end_turn" } };
          })(),
        };
      }
      return {
        output: { message: { content: [{ text: "ok" }] } },
        stopReason: "end_turn",
        usage: { inputTokens: 1, outputTokens: 1, totalTokens: 2 },
      };
    },
  }));
}

async function run(
  psd: Record<string, unknown>,
  opts: { stream?: boolean; turns?: number; sent: Sent[] }
) {
  const messages: Array<{ role: string; content: string }> = [{ role: "user", content: "Hi" }];
  for (let i = 1; i < (opts.turns ?? 1); i++) {
    messages.push(
      { role: "assistant", content: `answer ${i}` },
      { role: "user", content: `more ${i}` }
    );
  }
  const executor = executorWith(opts.sent, opts.stream);
  await executor.execute({
    model: "anthropic.claude-sonnet-4-6",
    body: { messages, max_tokens: 8 },
    stream: opts.stream === true,
    credentials: { apiKey: "bedrock-key", providerSpecificData: { region: "eu-west-2", ...psd } },
  } as never);
  return opts.sent.at(-1)!.input;
}

test("no guardrail setting: the Converse request has no guardrailConfig (as today)", async () => {
  const input = await run({}, { sent: [] });
  assert.equal("guardrailConfig" in input, false);
});

test("guardrailIdentifier, version and trace become the Converse guardrailConfig", async () => {
  const input = await run(
    { guardrailIdentifier: "gr-abc123", guardrailVersion: "3", guardrailTrace: "enabled" },
    { sent: [] }
  );
  assert.deepEqual(input.guardrailConfig, {
    guardrailIdentifier: "gr-abc123",
    guardrailVersion: "3",
    trace: "enabled",
  });
});

test("the version defaults to DRAFT and the trace is left out when not set", async () => {
  const input = await run({ guardrailIdentifier: "gr-abc123" }, { sent: [] });
  assert.deepEqual(input.guardrailConfig, {
    guardrailIdentifier: "gr-abc123",
    guardrailVersion: "DRAFT",
  });
});

test("a bad trace value is dropped; a version or trace without an identifier sends nothing", async () => {
  const bad = await run(
    { guardrailIdentifier: "gr-abc123", guardrailTrace: "verbose" },
    { sent: [] }
  );
  assert.equal((bad.guardrailConfig as Record<string, unknown>).trace, undefined);
  const orphan = await run({ guardrailVersion: "2", guardrailTrace: "enabled" }, { sent: [] });
  assert.equal("guardrailConfig" in orphan, false);
  const blank = await run({ guardrailIdentifier: "   " }, { sent: [] });
  assert.equal("guardrailConfig" in blank, false);
});

test("the streaming route sends the same guardrailConfig", async () => {
  const input = await run(
    { guardrailIdentifier: "gr-abc123", guardrailVersion: "1" },
    { stream: true, sent: [] }
  );
  assert.deepEqual(input.guardrailConfig, {
    guardrailIdentifier: "gr-abc123",
    guardrailVersion: "1",
  });
});

test("two calls (N, N+1 with one more turn): both carry the guardrail and the shared turns are identical", async () => {
  const sent: Sent[] = [];
  const psd = { guardrailIdentifier: "gr-abc123", guardrailVersion: "3" };
  const first = await run(psd, { turns: 2, sent });
  const second = await run(psd, { turns: 3, sent });
  assert.deepEqual(first.guardrailConfig, second.guardrailConfig);
  const a = first.messages as unknown[];
  const b = second.messages as unknown[];
  assert.equal(JSON.stringify(b.slice(0, a.length)), JSON.stringify(a));
});

test("providerSpecificData validation accepts guardrail strings and rejects other types", async () => {
  const { z } = await import("zod");
  const { validateProviderSpecificData } =
    await import("../../src/shared/validation/providerSpecificData.ts");
  const schema = z
    .record(z.string(), z.unknown())
    .superRefine((data, ctx) => validateProviderSpecificData(data, ctx));
  assert.equal(
    schema.safeParse({ guardrailIdentifier: "gr-1", guardrailVersion: "2" }).success,
    true
  );
  assert.equal(schema.safeParse({ guardrailIdentifier: 42 }).success, false);
  assert.equal(schema.safeParse({ guardrailTrace: "x".repeat(300) }).success, false);
});

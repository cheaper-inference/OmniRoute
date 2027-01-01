import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { z } from "zod";
import { resolveStreamReadinessTimeout } from "../../open-sse/utils/streamReadinessPolicy.ts";
import { resolveConnectionStreamReadinessTimeoutMs } from "../../open-sse/handlers/chatCore/upstreamTimeouts.ts";
import {
  MAX_PROVIDER_SPECIFIC_TIMEOUT_MS,
  validateProviderSpecificData,
} from "../../src/shared/validation/providerSpecificData.ts";
import { updateProviderConnectionSchema } from "../../src/shared/validation/schemas.ts";

// Loaded before the first test: one registered after a top-level await can silently never run.
const { runEmptyTurnRetryLoop } =
  await import("../../open-sse/handlers/chatCore/emptyTurnRetryLoop.ts");
const { runReadinessFallback } =
  await import("../../open-sse/handlers/chatCore/streamReadinessFallback.ts");

const ROOT = path.resolve(import.meta.dirname, "../..");

function collectIssues(): {
  ctx: z.RefinementCtx;
  issues: Array<{ path: (string | number)[]; message: string }>;
} {
  const issues: Array<{ path: (string | number)[]; message: string }> = [];
  const ctx = {
    addIssue: (issue: { path?: (string | number)[]; message: string }) => {
      issues.push({ path: issue.path ?? [], message: issue.message });
    },
  } as unknown as z.RefinementCtx;
  return { ctx, issues };
}

describe("resolveConnectionStreamReadinessTimeoutMs", () => {
  test("a number applies to every model on the connection", () => {
    assert.equal(
      resolveConnectionStreamReadinessTimeoutMs(
        { streamReadinessTimeoutMs: 240_000 },
        "opencode-go",
        "any-model"
      ),
      240_000
    );
  });

  test("a map selects the model, preferring provider/model over model over *", () => {
    const psd = {
      streamReadinessTimeoutMs: {
        "*": 100_000,
        "subq-savant-1.4-free": 300_000,
        "opencode-go/subq-savant-1.4-free": 400_000,
      },
    };
    assert.equal(
      resolveConnectionStreamReadinessTimeoutMs(psd, "opencode-go", "subq-savant-1.4-free"),
      400_000
    );
    assert.equal(
      resolveConnectionStreamReadinessTimeoutMs(psd, "other", "subq-savant-1.4-free"),
      300_000
    );
    assert.equal(resolveConnectionStreamReadinessTimeoutMs(psd, "opencode-go", "glm-5"), 100_000);
  });

  test("returns undefined when nothing matches or the value is invalid", () => {
    assert.equal(resolveConnectionStreamReadinessTimeoutMs(undefined, "p", "m"), undefined);
    assert.equal(resolveConnectionStreamReadinessTimeoutMs({}, "p", "m"), undefined);
    assert.equal(
      resolveConnectionStreamReadinessTimeoutMs(
        { streamReadinessTimeoutMs: { other: 5000 } },
        "p",
        "m"
      ),
      undefined
    );
    for (const bad of [0, -1, 1.5, "90000", MAX_PROVIDER_SPECIFIC_TIMEOUT_MS + 1, null]) {
      assert.equal(
        resolveConnectionStreamReadinessTimeoutMs({ streamReadinessTimeoutMs: bad }, "p", "m"),
        undefined,
        `value ${String(bad)}`
      );
      assert.equal(
        resolveConnectionStreamReadinessTimeoutMs(
          { streamReadinessTimeoutMs: { m: bad } },
          "p",
          "m"
        ),
        undefined,
        `map value ${String(bad)}`
      );
    }
  });
});

describe("resolveStreamReadinessTimeout with a connection override", () => {
  test("the override replaces the adaptive window and raises the ceiling", () => {
    const result = resolveStreamReadinessTimeout({
      baseTimeoutMs: 80_000,
      maxTimeoutMs: 180_000,
      provider: "opencode-go",
      model: "subq-savant-1.4-free",
      body: { messages: [{ role: "user", content: "review" }] },
      overrideTimeoutMs: 300_000,
    });
    assert.equal(result.timeoutMs, 300_000);
    assert.equal(result.maxTimeoutMs, 300_000);
    assert.deepEqual(result.reasons, ["connection_override"]);
  });

  test("the override can also shorten the window", () => {
    const result = resolveStreamReadinessTimeout({
      baseTimeoutMs: 80_000,
      provider: "openai",
      model: "gpt-4.1",
      overrideTimeoutMs: 20_000,
    });
    assert.equal(result.timeoutMs, 20_000);
    assert.deepEqual(result.reasons, ["connection_override"]);
  });

  test("adaptive bumps do not stack on top of the override", () => {
    const result = resolveStreamReadinessTimeout({
      baseTimeoutMs: 80_000,
      provider: "openai",
      model: "gpt-4.1-high",
      body: { messages: Array.from({ length: 500 }, () => ({ role: "user", content: "x" })) },
      overrideTimeoutMs: 120_000,
    });
    assert.equal(result.timeoutMs, 120_000);
  });

  test("without an override the adaptive policy is unchanged", () => {
    const result = resolveStreamReadinessTimeout({
      baseTimeoutMs: 80_000,
      provider: "openai",
      model: "gpt-4.1",
    });
    assert.equal(result.timeoutMs, 80_000);
    assert.deepEqual(result.reasons, ["base"]);
  });
});

describe("validateProviderSpecificData streamReadinessTimeoutMs", () => {
  test("accepts a number and a model map", () => {
    for (const value of [90_000, { "*": 90_000, "subq-savant-1.4-free": 300_000 }]) {
      const { ctx, issues } = collectIssues();
      validateProviderSpecificData({ streamReadinessTimeoutMs: value }, ctx);
      assert.deepEqual(issues, []);
    }
  });

  test("rejects out-of-range numbers, bad map values, empty keys and arrays", () => {
    for (const value of [
      0,
      1.5,
      MAX_PROVIDER_SPECIFIC_TIMEOUT_MS + 1,
      "90000",
      [90_000],
      { m: 0 },
      { m: "x" },
      { "": 90_000 },
    ]) {
      const { ctx, issues } = collectIssues();
      validateProviderSpecificData({ streamReadinessTimeoutMs: value }, ctx);
      assert.equal(issues.length, 1, JSON.stringify(value));
      assert.deepEqual(issues[0]?.path, ["streamReadinessTimeoutMs"]);
    }
  });
});

test("provider connection updates accept and reject streamReadinessTimeoutMs", () => {
  const ok = updateProviderConnectionSchema.safeParse({
    providerSpecificData: { streamReadinessTimeoutMs: { "subq-savant-1.4-free": 300_000 } },
  });
  const bad = updateProviderConnectionSchema.safeParse({
    providerSpecificData: { streamReadinessTimeoutMs: { "subq-savant-1.4-free": 0 } },
  });
  assert.equal(ok.success, true);
  assert.equal(bad.success, false);
});

test("the streaming tail feeds the connection override into the readiness policy", () => {
  const source = readFileSync(
    path.join(ROOT, "open-sse/handlers/chatCore/streamingTail.ts"),
    "utf8"
  );
  const call = source.slice(source.indexOf("resolveStreamReadinessTimeout({"));
  const args = call.slice(0, call.indexOf("});"));
  assert.match(
    args,
    /overrideTimeoutMs:\s*resolveConnectionStreamReadinessTimeoutMs\(\s*credentials\?\.providerSpecificData,\s*provider,\s*model\s*\)/
  );
});

// Retries adopt another connection, so the window must follow the live credentials.
const frame = (delta: Record<string, unknown>) =>
  `data: ${JSON.stringify({ id: "c", object: "chat.completion.chunk", model: "m", choices: [{ delta, finish_reason: "stop" }] })}\n\n`;
const sseHeaders = { status: 200, headers: { "content-type": "text/event-stream" } };
const emptyTurn = () => new Response(`${frame({ content: "" })}data: [DONE]\n\n`, sseHeaders);
const slowTurn = (delayMs: number) =>
  new Response(
    new ReadableStream({
      async start(controller) {
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        controller.enqueue(
          new TextEncoder().encode(`${frame({ content: "served" })}data: [DONE]\n\n`)
        );
        controller.close();
      },
    }),
    sseHeaders
  );
const windowFor = (credentials: Record<string, unknown>) => () => {
  const ms = credentials.connectionId === "conn-B" ? 5_000 : 40;
  return { timeoutMs: ms, maxTimeoutMs: ms };
};

test("an empty-turn retry is judged with the adopted connection's window", async () => {
  const credentials: Record<string, unknown> = { connectionId: "conn-A" };
  const result = await runEmptyTurnRetryLoop({
    providerResponse: emptyTurn(),
    credentials,
    provider: "openai",
    currentModel: "gpt-4.1",
    model: "gpt-4.1",
    targetFormat: "openai",
    clientResponseFormat: "openai",
    isAborted: () => false,
    timeoutMs: 40,
    maxTimeoutMs: 40,
    resolveTimeouts: windowFor(credentials),
    maxRetries: 1,
    translatedBody: {},
    finalBody: {},
    providerUrl: "https://example.test",
    providerHeaders: {},
    correlationId: "c",
    traceId: "t",
    log: null,
    getProviderCredentials: (async () => ({ connectionId: "conn-B" })) as never,
    executeProviderRequest: async () => ({ response: slowTurn(200) }),
    noteOutcome: () => {},
    logTargetRequest: () => {},
    captureBody: (body: unknown) => body,
  });
  assert.equal(result.adopted, true);
  assert.match(await result.providerResponse.text(), /served/);
});

test("the stall retry is judged with the window of the connection that serves it", async () => {
  const credentials: Record<string, unknown> = { connectionId: "conn-A" };
  const outcome = await runReadinessFallback({
    failedReadiness: {
      ok: false,
      response: new Response(null, { status: 504 }),
      reason: "stall",
      code: "STREAM_READINESS_TIMEOUT",
      type: "stream_timeout",
      classificationReason: "stall",
    } as never,
    failedConnectionId: "conn-A",
    failedBody: new Response("x"),
    currentModel: "gpt-4.1",
    streamReadinessPolicy: { timeoutMs: 40, maxTimeoutMs: 40 },
    resolveReadinessPolicy: windowFor(credentials),
    provider: "openai",
    model: "gpt-4.1",
    reqLogger: { logTargetRequest: () => {} },
    providerUrl: "https://example.test",
    providerHeaders: {},
    finalBody: {},
    translatedBody: {},
    executeProviderRequest: async () => {
      credentials.connectionId = "conn-B";
      return { response: slowTurn(200) };
    },
    providerRequestCapture: { body: (body: unknown) => body },
  });
  assert.equal(outcome.ok, true);
});

test("the streaming tail resolves the window from the live credentials at every use", () => {
  const source = readFileSync(
    path.join(ROOT, "open-sse/handlers/chatCore/streamingTail.ts"),
    "utf8"
  );
  assert.match(source, /resolveTimeouts:\s*resolveReadinessPolicy,/);
  assert.match(source, /resolveReadinessPolicy,\s*\n/);
  assert.match(source, /contentStallTimeoutMs:\s*resolveReadinessPolicy\(\)\.timeoutMs/);
});

// A client abort (499) or mid-stream failure ends the stream before the SSE
// transform's flush() resolves `usage`. The failure finalizer still reports the
// tokens the provider already generated via `partialUsage`, but
// recordStreamingUsageStats dropped non-200 streams and null usage entirely, so
// the per-key rpm/tpm counters never advanced — a key that aborts every stream
// after the first token is invisible to the apiKeyPolicy quota gate.
import { test } from "node:test";
import assert from "node:assert/strict";

// Default grace is 10s: the abort finalizer waits for it before recording. 0 keeps
// the test fast; the finalization order is unchanged.
process.env.STREAM_DISCONNECT_GRACE_PERIOD_MS = "0";

const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
const { recordStreamingUsageStats } =
  await import("../../open-sse/handlers/chatCore/streamingUsageStats.ts");
const { getKeyQuotaCounters, KEY_QUOTA_WINDOW_MS } = await import("../../src/lib/db/keyQuota.ts");
const { recordKeyQuotaUsage } = await import("../../src/domain/keyQuota.ts");
const { getDbInstance } = await import("../../src/lib/db/core.ts");

// `getKeyQuotaCounters` weights the previous minute bucket by the elapsed share of the current
// window (`prev × (1 − elapsed/60s) + curr`), so a stream recorded near a minute boundary reads
// back weighted down once the read lands in the next window (#22804: 1 request ×
// (1 − 5020/60000) = 0.9163 requests, 5020 tokens → 4599.99). The recorded totals below sum the
// raw bucket rows instead: what the finalizer wrote, independent of when the test reads it.
type RecordedUsage = { rpm: number; tpm: number };

function recordedQuotaUsage(apiKeyId: string): RecordedUsage {
  const rows = getDbInstance()
    .prepare(
      `SELECT dimension_key, consumed FROM api_key_quota_counters
       WHERE api_key_id = ? AND dimension_key IN ('key-quota:rpm', 'key-quota:tpm')`
    )
    .all(apiKeyId) as Array<{ dimension_key: string; consumed: number }>;
  let rpm = 0;
  let tpm = 0;
  for (const row of rows) {
    if (row.dimension_key === "key-quota:rpm") rpm += row.consumed;
    else tpm += row.consumed;
  }
  return { rpm, tpm };
}

const h = await createChatPipelineHarness("stream-abort-quota");

test("aborted stream (status 499, partial usage) still advances rpm/tpm counters", () => {
  // Real shape from streamFailureFinalization: usage null, tokens in partialUsage.
  recordStreamingUsageStats(null, {
    partialUsage: { prompt_tokens: 97, completion_tokens: 4, total_tokens: 101, estimated: true },
    provider: "openai",
    model: "gpt-4o-mini",
    streamStatus: 499,
    startTime: Date.now(),
    ttft: 100,
    streamErrorCode: "client_disconnected",
    connectionId: "conn-1",
    apiKeyInfo: { id: "key-abort", name: "k" },
    effectiveServiceTier: undefined,
    isCombo: false,
    comboStrategy: null,
    endpoint: "/v1/chat/completions",
  });
  const c = recordedQuotaUsage("key-abort");
  assert.equal(c.rpm, 1, `rpm=${c.rpm} tpm=${c.tpm}`);
  assert.equal(c.tpm, 101, `tpm=${c.tpm}`);
});

test("failed stream with no usage object at all: rpm still advances", () => {
  recordStreamingUsageStats(null, {
    provider: "openai",
    model: "gpt-4o-mini",
    streamStatus: 502,
    startTime: Date.now(),
    ttft: 0,
    streamErrorCode: "upstream_error",
    connectionId: "conn-1",
    apiKeyInfo: { id: "key-no-usage", name: "k" },
    effectiveServiceTier: undefined,
    isCombo: false,
    comboStrategy: null,
  });
  const c = recordedQuotaUsage("key-no-usage");
  assert.equal(c.rpm, 1, `rpm=${c.rpm} tpm=${c.tpm}`);
  assert.equal(c.tpm, 0);
});

test("200 stream with real usage is unchanged", () => {
  recordStreamingUsageStats(
    { prompt_tokens: 5000, completion_tokens: 20, total_tokens: 5020 },
    {
      provider: "openai",
      model: "gpt-4o-mini",
      streamStatus: 200,
      startTime: Date.now(),
      ttft: 100,
      streamErrorCode: null,
      connectionId: "conn-1",
      apiKeyInfo: { id: "key-ok", name: "k" },
      effectiveServiceTier: undefined,
      isCombo: false,
      comboStrategy: null,
    }
  );
  const c = recordedQuotaUsage("key-ok");
  assert.equal(c.rpm, 1);
  assert.equal(c.tpm, 5020);
});

// The weighted read itself, pinned to a fixed clock: a record written 5,020 ms before the
// minute boundary contributes only its remaining share once the read lands in the next
// window. Exactly the numbers CI saw in #22804 (0.9163 requests / 4599.99 tokens) — now
// deterministic instead of dependent on when the pipeline happened to finish.
test("weighted read decays the previous bucket across a minute rollover (fixed clock)", () => {
  const keyId = "key-rollover-weighting";
  // A bucket several windows past "now" so no other test's writes share it.
  const windowStart =
    Math.floor(Date.now() / KEY_QUOTA_WINDOW_MS) * KEY_QUOTA_WINDOW_MS + 5 * KEY_QUOTA_WINDOW_MS;
  const recordAt = windowStart + KEY_QUOTA_WINDOW_MS - 5_020;
  const readAt = windowStart + KEY_QUOTA_WINDOW_MS + 5_020;
  recordKeyQuotaUsage(keyId, 5020, { now: () => recordAt });

  const weight = 1 - 5_020 / KEY_QUOTA_WINDOW_MS;
  const nextWindow = getKeyQuotaCounters(keyId, { now: () => readAt, monthTotalUsd: 0 });
  assert.ok(Math.abs(nextWindow.rpmUsed - weight) < 1e-9, `rpmUsed=${nextWindow.rpmUsed}`);
  assert.ok(Math.abs(nextWindow.tpmUsed - 5020 * weight) < 1e-9, `tpmUsed=${nextWindow.tpmUsed}`);

  // The same record read inside its own window is still the full amount.
  const sameWindow = getKeyQuotaCounters(keyId, { now: () => recordAt + 1_000, monthTotalUsd: 0 });
  assert.equal(sameWindow.rpmUsed, 1);
  assert.equal(sameWindow.tpmUsed, 5020);
});

// A combo reads each target's stream and fails over from a rejected one, so that attempt
// finishes here too. The client sent one request: only the target that answered counts it.
function recordComboAttempt(
  keyId: string,
  usage: unknown,
  attempt: { streamStatus: number; emittedOutput: boolean; partialUsage?: unknown }
) {
  recordStreamingUsageStats(usage, {
    provider: "openai",
    model: "gpt-4o-mini",
    startTime: Date.now(),
    ttft: 0,
    streamErrorCode: null,
    connectionId: "conn-1",
    apiKeyInfo: { id: keyId, name: "k" },
    effectiveServiceTier: undefined,
    isCombo: true,
    comboStrategy: "priority",
    ...attempt,
  });
  return recordedQuotaUsage(keyId);
}

test("combo attempt rejected before any output is not a request", () => {
  const failed = recordComboAttempt("key-combo-502", null, {
    streamStatus: 502,
    emittedOutput: false,
  });
  assert.deepEqual([failed.rpm, failed.tpm], [0, 0]);

  // A truncated target finishes its stream as 200 with no usage.
  const truncated = recordComboAttempt("key-combo-200", null, {
    streamStatus: 200,
    emittedOutput: false,
  });
  assert.deepEqual([truncated.rpm, truncated.tpm], [0, 0]);

  // An early usage frame leaves partial usage, but the attempt is still discarded.
  const withUsageFrame = recordComboAttempt("key-combo-usage", null, {
    streamStatus: 502,
    emittedOutput: false,
    partialUsage: { prompt_tokens: 40, completion_tokens: 0, total_tokens: 40 },
  });
  assert.deepEqual([withUsageFrame.rpm, withUsageFrame.tpm], [0, 0]);
});

test("combo attempt that sent output and then ended early is counted", () => {
  const c = recordComboAttempt("key-combo-abort", null, {
    streamStatus: 499,
    emittedOutput: true,
    partialUsage: { prompt_tokens: 97, completion_tokens: 4, total_tokens: 101, estimated: true },
  });
  assert.deepEqual([c.rpm, c.tpm], [1, 101]);
});

// End-to-end: the real pipeline, a stubbed upstream (no network), a client that
// aborts after the first token. The completed-stream control proves the counters
// move at all in this harness.
const enc = new TextEncoder();
const frame = (o: unknown) => enc.encode(`data: ${JSON.stringify(o)}\n\n`);
const base = { id: "c1", object: "chat.completion.chunk", created: 1, model: "gpt-4o-mini" };

function upstream(slowTail: boolean): Response {
  return new Response(
    new ReadableStream({
      async start(c) {
        c.enqueue(
          frame({
            ...base,
            choices: [
              {
                index: 0,
                delta: { role: "assistant", content: "hello world" },
                finish_reason: null,
              },
            ],
          })
        );
        await new Promise((r) => setTimeout(r, slowTail ? 2500 : 20));
        try {
          c.enqueue(frame({ ...base, choices: [{ index: 0, delta: {}, finish_reason: "stop" }] }));
          c.enqueue(
            frame({
              ...base,
              choices: [],
              usage: { prompt_tokens: 5000, completion_tokens: 20, total_tokens: 5020 },
            })
          );
          c.enqueue(enc.encode("data: [DONE]\n\n"));
          c.close();
        } catch {}
      },
    }),
    { headers: { "Content-Type": "text/event-stream" } }
  );
}

/** Reset first: seeding the key afterwards keeps it alive for the whole run. */
async function seedKey(...providers: string[]) {
  await h.resetStorage();
  for (const provider of providers) {
    await h.seedConnection(provider, { name: "stream-abort-quota", apiKey: "test-key" });
  }
  return h.seedApiKey({});
}

/** Polls until the recorded totals pass `ready`, then returns them either way. */
async function settledCounters(keyId: string, ready: (c: RecordedUsage) => boolean) {
  await h.waitFor(() => ready(recordedQuotaUsage(keyId)), 5000);
  return recordedQuotaUsage(keyId);
}

async function runPipeline(
  abortAfterFirstChunk: boolean,
  keyId: string,
  keyHash: string,
  model = "openai/gpt-4o-mini"
) {
  const ac = new AbortController();
  const req = new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${keyHash}` },
    body: JSON.stringify({
      model,
      stream: true,
      messages: [{ role: "user", content: `q ${crypto.randomUUID()}` }],
    }),
    signal: ac.signal,
  });
  const res = await h.handleChat(req);
  const reader = res.body!.getReader();
  const dec = new TextDecoder();
  let seen = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    seen += dec.decode(value, { stream: true });
    if (abortAfterFirstChunk && seen.includes("hello world")) {
      ac.abort();
      await reader.cancel("client gone").catch(() => {});
      break;
    }
  }
  return settledCounters(keyId, (c) => c.rpm >= 1 && c.tpm >= 1);
}

test("pipeline: completed stream is counted (control)", async () => {
  const key = await seedKey("openai");
  globalThis.fetch = (async () => upstream(false)) as typeof fetch;
  const c = await runPipeline(false, key.id, key.key);
  assert.ok(c.rpm >= 1 && c.tpm >= 5000, `rpm=${c.rpm} tpm=${c.tpm}`);
});

test("pipeline: client abort after first token still reaches rpm/tpm counters", async () => {
  const key = await seedKey("openai");
  globalThis.fetch = (async () => upstream(true)) as typeof fetch;
  const c = await runPipeline(true, key.id, key.key);
  assert.ok(c.rpm >= 1, `rpm=${c.rpm} tpm=${c.tpm}`);
  assert.ok(c.tpm >= 1, `rpm=${c.rpm} tpm=${c.tpm}`);
});

// Combo failover: the first target passes stream readiness, then the combo rejects it.
const roleFrame = frame({
  ...base,
  choices: [{ index: 0, delta: { role: "assistant" }, finish_reason: null }],
});
const errorFrame = frame({ error: { message: "upstream boom", type: "server_error" } });

function sse(frames: Uint8Array[]): Response {
  return new Response(
    new ReadableStream({
      async start(c) {
        for (const f of frames) {
          c.enqueue(f);
          await new Promise((r) => setTimeout(r, 5));
        }
        c.close();
      },
    }),
    { headers: { "Content-Type": "text/event-stream" } }
  );
}

async function seedFailoverCombo(first: () => Response, second: () => Response) {
  const key = await seedKey("openai", "groq");
  const name = `quota-combo-${crypto.randomUUID().slice(0, 8)}`;
  await h.combosDb.createCombo({
    name,
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    models: ["openai/gpt-4o-mini", "groq/llama-3.3-70b-versatile"],
  });
  const calls: string[] = [];
  globalThis.fetch = (async (url: string | URL | Request) => {
    const host = new URL(String(url)).host;
    calls.push(host);
    return host === "api.openai.com" ? first() : second();
  }) as typeof fetch;
  return { key, name, calls };
}

for (const [label, rejected] of [
  ["upstream error", [roleFrame, errorFrame]],
  ["truncated stream", [roleFrame]],
] as const) {
  test(`pipeline: combo failover after ${label} counts one request`, async () => {
    const { key, name, calls } = await seedFailoverCombo(
      () => sse([...rejected]),
      () => upstream(false)
    );
    const c = await runPipeline(false, key.id, key.key, name);
    assert.deepEqual(calls, ["api.openai.com", "api.groq.com"]);
    assert.equal(c.rpm, 1, `rpm=${c.rpm} tpm=${c.tpm}`);
    assert.equal(c.tpm, 5020, `rpm=${c.rpm} tpm=${c.tpm}`);
  });
}

test("pipeline: client abort on a combo target still reaches rpm/tpm counters", async () => {
  const { key, name } = await seedFailoverCombo(
    () => upstream(true),
    () => upstream(false)
  );
  const c = await runPipeline(true, key.id, key.key, name);
  assert.equal(c.rpm, 1, `rpm=${c.rpm} tpm=${c.tpm}`);
  assert.ok(c.tpm >= 1, `rpm=${c.rpm} tpm=${c.tpm}`);
});

test.after(() => h.cleanup());

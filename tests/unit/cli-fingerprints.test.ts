import test from "node:test";
import assert from "node:assert/strict";

const { applyFingerprint } = await import("../../open-sse/config/cliFingerprints.ts");

async function withEnv<T>(
  entries: Record<string, string | undefined>,
  fn: () => T | Promise<T>
): Promise<T> {
  const previous = new Map<string, string | undefined>();
  for (const [key, value] of Object.entries(entries)) {
    previous.set(key, process.env[key]);
    if (value === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = value;
    }
  }
  try {
    return await fn();
  } finally {
    for (const [key, value] of previous.entries()) {
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
  }
}

test("Codex CLI fingerprint orders prompt_cache_key before include", () => {
  const body = {
    model: "gpt-5.5-low",
    stream: true,
    input: [{ role: "user", content: "hello" }],
    instructions: "You are Codex.",
    store: false,
    reasoning: { effort: "low" },
    tools: [],
    tool_choice: "auto",
    include: ["reasoning.encrypted_content"],
    prompt_cache_key: "conv-codex",
    service_tier: "priority",
  };

  const result = applyFingerprint("codex", {}, body);
  const orderedKeys = Object.keys(JSON.parse(result.bodyString));

  assert.deepEqual(orderedKeys.slice(0, 10), [
    "model",
    "stream",
    "input",
    "instructions",
    "store",
    "reasoning",
    "prompt_cache_key",
    "tools",
    "tool_choice",
    "include",
  ]);
});

test("Mistral Vibe fingerprint sets the pinned User-Agent and the Vibe body field order", () => {
  const body = {
    model: "mistral-large-latest",
    messages: [{ role: "user", content: "hello" }],
    temperature: 0.2,
    stream: true,
    tools: [],
    parallel_tool_calls: false,
    tool_choice: "auto",
    reasoning_effort: "high",
    top_p: 0.9,
    max_tokens: 1024,
    // Unlisted fields keep their original position at the end of the body.
    stream_options: { include_usage: true },
  };

  const result = applyFingerprint(
    "mistral",
    {
      Authorization: "Bearer token",
      "Content-Type": "application/json",
      Accept: "text/event-stream",
    },
    body
  );

  assert.equal(result.headers["User-Agent"], "mistral-client-python/Mistral-Vibe/3.1.5");
  // Header order per the captured Stainless Python SDK set (Host absent — not set).
  assert.deepEqual(Object.keys(result.headers), [
    "Content-Type",
    "Accept",
    "User-Agent",
    "Authorization",
  ]);

  const orderedKeys = Object.keys(JSON.parse(result.bodyString));
  assert.deepEqual(orderedKeys, [
    "model",
    "messages",
    "temperature",
    "stream",
    "metadata",
    "tools",
    "parallel_tool_calls",
    "tool_choice",
    "reasoning_effort",
    "top_p",
    "max_tokens",
    "stream_options",
  ]);

  const metadata = (JSON.parse(result.bodyString) as Record<string, Record<string, unknown>>)
    .metadata;
  assert.equal(metadata.agent_entrypoint, "vibe");
  assert.equal(metadata.client_name, "vibe");
  assert.equal(metadata.call_type, "main_call");
  assert.equal(metadata.call_source, "vibe_code");
  assert.equal(metadata.host_kind, "local");
  assert.match(
    String(metadata.session_id),
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
  );
});

test("Mistral Vibe fingerprint is idempotent across re-runs on the same live body", () => {
  // Retries re-serialize the same live body through applyFingerprint; the
  // injected session_id must survive that re-run unchanged.
  const body: Record<string, unknown> = {
    model: "mistral-small-latest",
    messages: [],
    stream: true,
  };

  const first = applyFingerprint("mistral", {}, body);
  const second = applyFingerprint("mistral", {}, body);

  const firstMetadata = (JSON.parse(first.bodyString) as Record<string, Record<string, unknown>>)
    .metadata;
  const secondMetadata = (JSON.parse(second.bodyString) as Record<string, Record<string, unknown>>)
    .metadata;
  assert.equal(secondMetadata.session_id, firstMetadata.session_id);
  assert.deepEqual(Object.keys(JSON.parse(second.bodyString)), Object.keys(JSON.parse(first.bodyString)));
});

test("Mistral Vibe fingerprint keeps a client-provided metadata object untouched", () => {
  const result = applyFingerprint(
    "mistral",
    {},
    {
      model: "mistral-large-latest",
      messages: [],
      metadata: { agent_entrypoint: "client-agent", session_id: "client-session" },
    }
  );

  const parsed = JSON.parse(result.bodyString) as Record<string, Record<string, unknown>>;
  assert.deepEqual(parsed.metadata, {
    agent_entrypoint: "client-agent",
    session_id: "client-session",
  });
  assert.deepEqual(Object.keys(JSON.parse(result.bodyString)), ["model", "messages", "metadata"]);
});

test("Mistral Vibe fingerprint never adds an x-affinity header", () => {
  const result = applyFingerprint("mistral", { Authorization: "Bearer token" }, {
    model: "mistral-large-latest",
    messages: [],
  });

  for (const key of Object.keys(result.headers)) {
    assert.equal(/^x-affinity$/i.test(key), false);
  }
  // Only the caller's header plus the injected User-Agent — nothing else.
  assert.deepEqual(Object.keys(result.headers), ["User-Agent", "Authorization"]);
});

test("Mistral Vibe User-Agent follows the MISTRAL_VIBE_CLIENT_VERSION env at call time", async () => {
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: "9.9.9" }, () => {
    const result = applyFingerprint("mistral", {}, { model: "mistral-large-latest", messages: [] });
    assert.equal(result.headers["User-Agent"], "mistral-client-python/Mistral-Vibe/9.9.9");
  });
});

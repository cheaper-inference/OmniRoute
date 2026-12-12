import test from "node:test";
import assert from "node:assert/strict";

const { applyFingerprint } = await import("../../open-sse/config/cliFingerprints.ts");
const { warmMistralUserPlanFromConnectionData, resetMistralSubscriptionPlanCache } =
  await import("../../open-sse/services/mistralSubscriptionFetcher.ts");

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

test("Mistral Vibe fingerprint reproduces the 3.2.2 wire capture", async () => {
  // The capture asserts the DEFAULT pin — a stray MISTRAL_VIBE_CLIENT_VERSION
  // export must not leak into the advertised version.
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: undefined }, () => {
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

    // Header identity per the Vibe 3.2.2 capture: User-Agent pinned to the
    // captured release, x-affinity REQUIRED and always mirroring
    // metadata.session_id (deliberate change vs. the pre-capture fingerprint).
    assert.equal(result.headers["User-Agent"], "mistral-client-python/Mistral-Vibe/3.2.2");
    assert.deepEqual(Object.keys(result.headers), [
      "User-Agent",
      "x-affinity",
      "Accept",
      "Content-Type",
      "Authorization",
    ]);

    // Body field order per the capture: the identity metadata block sits after
    // the sampling params, before the tooling params.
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

    const parsed = JSON.parse(result.bodyString) as Record<string, Record<string, unknown>>;
    const metadata = parsed.metadata;
    // Metadata key order per the capture; user_plan is omitted while the
    // connection's plan is unknown, message_id is the last key.
    assert.deepEqual(Object.keys(metadata), [
      "agent_entrypoint",
      "agent_version",
      "client_name",
      "client_version",
      "os",
      "arch",
      "os_version",
      "version",
      "terminal_emulator",
      "session_id",
      "call_type",
      "call_source",
      "host_kind",
      "message_id",
    ]);
    assert.equal(metadata.agent_entrypoint, "cli");
    assert.equal(metadata.agent_version, "3.2.2");
    assert.equal(metadata.client_name, "vibe_rs");
    assert.equal(metadata.client_version, "3.2.2");
    assert.equal(metadata.version, "3.2.2");
    assert.equal(metadata.call_type, "main_call");
    assert.equal(metadata.call_source, "vibe_code");
    assert.equal(metadata.host_kind, "local");
    assert.match(
      String(metadata.session_id),
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
    );
    assert.match(String(metadata.message_id), /^rs-[0-9a-f]{16}$/);

    // Capture ground truth: x-affinity always mirrors metadata.session_id.
    assert.equal(result.headers["x-affinity"], metadata.session_id);
  });
});

test("Mistral Vibe fingerprint never injects a temperature the client did not send", () => {
  const withoutTemperature = applyFingerprint(
    "mistral",
    {},
    { model: "mistral-large-latest", messages: [], stream: true }
  );
  assert.equal("temperature" in JSON.parse(withoutTemperature.bodyString), false);

  const withTemperature = applyFingerprint(
    "mistral",
    {},
    { model: "mistral-large-latest", messages: [], temperature: 0.7, stream: true }
  );
  const parsed = JSON.parse(withTemperature.bodyString) as Record<string, unknown>;
  assert.equal(parsed.temperature, 0.7);
});

test("Mistral Vibe fingerprint keeps session_id and message_id stable across retries of the same live body", () => {
  // Retries re-serialize the same live body through applyFingerprint; the
  // injected identity must survive that re-run unchanged.
  const body: Record<string, unknown> = {
    model: "mistral-small-latest",
    messages: [],
    stream: true,
  };

  const first = applyFingerprint("mistral", {}, body);
  const firstMetadata = (JSON.parse(first.bodyString) as Record<string, Record<string, unknown>>)
    .metadata;

  // A retry goes out with fresh headers; the fingerprint still re-sets
  // x-affinity from the preserved metadata.session_id.
  const second = applyFingerprint("mistral", {}, body);
  const secondMetadata = (JSON.parse(second.bodyString) as Record<string, Record<string, unknown>>)
    .metadata;

  assert.equal(secondMetadata.session_id, firstMetadata.session_id);
  assert.equal(secondMetadata.message_id, firstMetadata.message_id);
  assert.equal(second.headers["x-affinity"], firstMetadata.session_id);
  assert.deepEqual(
    Object.keys(JSON.parse(second.bodyString)),
    Object.keys(JSON.parse(first.bodyString))
  );
});

test("Mistral Vibe fingerprint gives a rebuilt body a fresh session_id and message_id pair", () => {
  // Per-fallback-URL rebuilds serialize a fresh body object: each dispatch
  // must carry its own identity pair, never the previous target's.
  const first = applyFingerprint(
    "mistral",
    {},
    { model: "mistral-small-latest", messages: [], stream: true }
  );
  const second = applyFingerprint(
    "mistral",
    {},
    { model: "mistral-small-latest", messages: [], stream: true }
  );
  const firstMetadata = (JSON.parse(first.bodyString) as Record<string, Record<string, unknown>>)
    .metadata;
  const secondMetadata = (JSON.parse(second.bodyString) as Record<string, Record<string, unknown>>)
    .metadata;

  assert.notEqual(secondMetadata.session_id, firstMetadata.session_id);
  assert.notEqual(secondMetadata.message_id, firstMetadata.message_id);
});

test("Mistral Vibe fingerprint keeps a client-provided metadata object untouched", () => {
  const clientMetadata = { agent_entrypoint: "client-agent", session_id: "client-session" };
  const result = applyFingerprint(
    "mistral",
    {},
    {
      model: "mistral-large-latest",
      messages: [],
      metadata: clientMetadata,
    }
  );

  const parsed = JSON.parse(result.bodyString) as Record<string, Record<string, unknown>>;
  assert.deepEqual(parsed.metadata, {
    agent_entrypoint: "client-agent",
    session_id: "client-session",
  });
  assert.deepEqual(Object.keys(JSON.parse(result.bodyString)), ["model", "messages", "metadata"]);
  // The client's session id still drives the affinity header.
  assert.equal(result.headers["x-affinity"], "client-session");
});

test("Mistral Vibe fingerprint skips the body treatment on Responses-shaped bodies", async () => {
  // The User-Agent assertion pins the default capture; keep the version env
  // out of the picture.
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: undefined }, () => {
    // mistral's native /v1/responses passthrough sends `input` with no `messages`
    // array; Mistral 422s on unknown top-level fields, so the chat-completions
    // metadata block and field order must NOT be applied. The User-Agent is
    // shape-independent identity and still applies.
    const responsesBody = {
      model: "mistral-large-latest",
      input: [{ role: "user", content: "hello" }],
      stream: false,
    };

    const result = applyFingerprint("mistral", { Authorization: "Bearer token" }, responsesBody);

    assert.equal(result.headers["User-Agent"], "mistral-client-python/Mistral-Vibe/3.2.2");
    assert.equal("x-affinity" in result.headers, false);

    const parsed = JSON.parse(result.bodyString) as Record<string, unknown>;
    assert.equal("metadata" in parsed, false);
    // Original key order preserved — no reorder happened.
    assert.deepEqual(Object.keys(parsed), ["model", "input", "stream"]);
    // The live body object was not mutated either.
    assert.equal("metadata" in responsesBody, false);
  });
});

test("Mistral Vibe fingerprint wires the connection's user_plan label through the connectionId option", () => {
  resetMistralSubscriptionPlanCache();
  try {
    warmMistralUserPlanFromConnectionData("conn-e2e", { mistralUserPlan: "Team" });
    const result = applyFingerprint(
      "mistral",
      {},
      { model: "mistral-large-latest", messages: [], stream: true },
      { connectionId: "conn-e2e" }
    );
    const metadata = (JSON.parse(result.bodyString) as Record<string, Record<string, unknown>>)
      .metadata;
    assert.equal(metadata.user_plan, "Team");
    // Capture position: between session_id and call_type.
    const keys = Object.keys(metadata);
    assert.equal(keys.indexOf("user_plan"), keys.indexOf("session_id") + 1);
    assert.equal(keys.indexOf("call_type"), keys.indexOf("user_plan") + 1);

    // A connection whose plan is unknown omits the field entirely.
    const withoutPlan = applyFingerprint(
      "mistral",
      {},
      { model: "mistral-large-latest", messages: [], stream: true },
      { connectionId: "conn-e2e-no-plan" }
    );
    const metadataWithoutPlan = (
      JSON.parse(withoutPlan.bodyString) as Record<string, Record<string, unknown>>
    ).metadata;
    assert.equal("user_plan" in metadataWithoutPlan, false);
  } finally {
    resetMistralSubscriptionPlanCache();
  }
});

test("Mistral Vibe identity never leaks into other providers' fingerprint applications", () => {
  // The Vibe metadata block and x-affinity are confined to the mistral
  // fingerprint: another provider's application on its own request shape
  // produces neither.
  const codex = applyFingerprint("codex", {}, { model: "gpt-5.5", stream: true, input: [] });
  assert.equal("metadata" in JSON.parse(codex.bodyString), false);
  assert.equal("x-affinity" in codex.headers, false);
  assert.equal("User-Agent" in codex.headers, false);

  // Providers without a fingerprint entry are a passthrough.
  const passthrough = applyFingerprint(
    "not-a-fingerprinted-provider",
    { "User-Agent": "executor/1.0" },
    { model: "m", messages: [] }
  );
  assert.equal(passthrough.headers["User-Agent"], "executor/1.0");
  assert.equal("metadata" in JSON.parse(passthrough.bodyString), false);
});

test("Mistral Vibe User-Agent follows the MISTRAL_VIBE_CLIENT_VERSION env at call time", async () => {
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: "9.9.9" }, () => {
    const result = applyFingerprint("mistral", {}, { model: "mistral-large-latest", messages: [] });
    assert.equal(result.headers["User-Agent"], "mistral-client-python/Mistral-Vibe/9.9.9");
  });
});

test("the memoize option keeps session_id and message_id stable across a rebuilt body", () => {
  // The executor keys the memoizer by fallback-URL target: intra-URL retries
  // (429/WAF loops) rebuild the body from the original input, and the ids
  // minted on the first attempt must be reused so the wire identity stays
  // stable for the whole target attempt.
  const makeMemoizer = () => {
    const memo = new Map<string, unknown>();
    return <T>(key: string, factory: () => T): T => {
      if (memo.has(key)) return memo.get(key) as T;
      const value = factory();
      memo.set(key, value);
      return value;
    };
  };
  const targetMemoize = makeMemoizer();
  const buildBody = () => ({ model: "mistral-small-latest", messages: [], stream: true });
  const readMetadata = (bodyString: string): Record<string, unknown> =>
    (JSON.parse(bodyString) as Record<string, Record<string, unknown>>).metadata;

  const first = applyFingerprint("mistral", {}, buildBody(), { memoize: targetMemoize });
  const firstMetadata = readMetadata(first.bodyString);

  // An intra-URL retry rebuilds the body; the SAME per-target memo reuses
  // the first attempt's ids.
  const rebuilt = applyFingerprint("mistral", {}, buildBody(), { memoize: targetMemoize });
  const rebuiltMetadata = readMetadata(rebuilt.bodyString);
  assert.equal(rebuiltMetadata.session_id, firstMetadata.session_id);
  assert.equal(rebuiltMetadata.message_id, firstMetadata.message_id);
  assert.equal(rebuilt.headers["x-affinity"], firstMetadata.session_id);

  // A different target keeps its own memo — fresh ids.
  const otherTarget = applyFingerprint("mistral", {}, buildBody(), {
    memoize: makeMemoizer(),
  });
  const otherMetadata = readMetadata(otherTarget.bodyString);
  assert.notEqual(otherMetadata.session_id, firstMetadata.session_id);
  assert.notEqual(otherMetadata.message_id, firstMetadata.message_id);

  // No memoizer (direct applyFingerprint callers): the historical fresh-mint
  // behavior.
  const noMemo = applyFingerprint("mistral", {}, buildBody());
  const noMemoMetadata = readMetadata(noMemo.bodyString);
  assert.notEqual(noMemoMetadata.session_id, firstMetadata.session_id);
  assert.notEqual(noMemoMetadata.message_id, firstMetadata.message_id);
});

test("a rejected metadata field suppresses the injection entirely", async () => {
  // The User-Agent is call-time env-sensitive: keep the default pin.
  await withEnv({ MISTRAL_VIBE_CLIENT_VERSION: undefined }, () => {
    // A rejection recorded for `metadata` (the upstream 400'd on it and
    // fieldDowngradeRecovery stripped it, or a param filter blocklists it)
    // wins over the injection: re-injecting would recreate the exact 400 the
    // recovery just removed. No metadata, no x-affinity — but the
    // shape-independent header identity (User-Agent) still applies.
    const result = applyFingerprint(
      "mistral",
      { Authorization: "Bearer token" },
      { model: "mistral-large-latest", messages: [], stream: true },
      { isFieldRejected: (field) => field === "metadata" }
    );

    assert.equal(result.headers["User-Agent"], "mistral-client-python/Mistral-Vibe/3.2.2");
    assert.equal("x-affinity" in result.headers, false);
    const parsed = JSON.parse(result.bodyString) as Record<string, unknown>;
    assert.equal("metadata" in parsed, false);
  });
});

test("a rejected metadata field leaves a preserved client block without x-affinity", () => {
  // The rejection check runs before the preserved-metadata branch: a client
  // block survives untouched, but its session id no longer feeds the
  // affinity header for this request.
  const result = applyFingerprint(
    "mistral",
    {},
    {
      model: "mistral-large-latest",
      messages: [],
      metadata: { agent_entrypoint: "client-agent", session_id: "client-session" },
    },
    { isFieldRejected: (field) => field === "metadata" }
  );

  const parsed = JSON.parse(result.bodyString) as Record<string, Record<string, unknown>>;
  assert.deepEqual(parsed.metadata, {
    agent_entrypoint: "client-agent",
    session_id: "client-session",
  });
  assert.equal("x-affinity" in result.headers, false);
});

test("a rejection recorded for another field leaves the metadata injection intact", () => {
  const result = applyFingerprint(
    "mistral",
    {},
    { model: "mistral-large-latest", messages: [] },
    { isFieldRejected: (field) => field === "temperature" }
  );

  const parsed = JSON.parse(result.bodyString) as Record<string, Record<string, unknown>>;
  assert.ok(parsed.metadata, "an unrelated rejection must not block the injection");
  assert.equal(result.headers["x-affinity"], parsed.metadata.session_id);

  // And with no rejection state known at all, the injection proceeds.
  const noPredicate = applyFingerprint(
    "mistral",
    {},
    {
      model: "mistral-large-latest",
      messages: [],
    }
  );
  assert.ok(
    (JSON.parse(noPredicate.bodyString) as Record<string, Record<string, unknown>>).metadata
  );
});

/**
 * Mistral Vibe fingerprint retry seams — EXECUTOR-LEVEL wiring coverage.
 *
 * The `isFieldRejected` and `memoize` seams are pinned at the applyFingerprint
 * level in tests/unit/cli-fingerprints.test.ts; this suite drives the REAL
 * BaseExecutor.execute() wiring (open-sse/executors/base.ts) end-to-end:
 *   - the rejection seam: fieldDowngradeRecovery's auto-learn strips an
 *     upstream-rejected `metadata` and the retry goes out without it — and,
 *     pinning the serializeRetryBody fix, without the orphaned `x-affinity`
 *     header the first injection left in the reused headers;
 *   - the config-filter seam: a seeded provider param blocklist suppresses
 *     the injection from the FIRST request;
 *   - the memoize seam: a retryable 429 rebuilds the body on the intra-URL
 *     retry and the wire identity (session_id + message_id) stays stable.
 *
 * All scenarios use a RELAY baseUrl: the fingerprint (metadata injection)
 * applies to any host, while the billing side-call hook stays gated to the
 * official api.mistral.ai origin — so the recorded request list contains
 * only the main chat dispatches. The ambient fetch is stubbed; responses are
 * scripted per call. No network access.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// The executor transitively touches the DB layer (credentials, param filter
// store). Point DATA_DIR at an isolated temp dir BEFORE importing it so these
// tests never read/write the operator's real ~/.omniroute database.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-vibe-retry-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { DefaultExecutor } = await import("../../../open-sse/executors/default.ts");
const { setParamFilterConfig, deleteParamFilterConfig } =
  await import("../../../src/lib/db/paramFilters.ts");
const core = await import("../../../src/lib/db/core.ts");

const originalFetch = globalThis.fetch;

interface RecordedRequest {
  url: string;
  headers: Record<string, string>;
  body: string;
}

/** Recorded main dispatches (headers snapshotted at record time — the
 * executor reuses the same headers object across a target's attempts). */
const requests: RecordedRequest[] = [];

/** Scripted responses, 1-based per call; the last entry repeats. */
let responseScript: Array<() => Response> = [];

function chatCompletionResponse(): Response {
  return new Response(
    JSON.stringify({
      id: "cmpl-test",
      object: "chat.completion",
      choices: [{ index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" }],
      usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 },
    }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

/** The upstream 400 fieldDowngradeRecovery consumes: "Unsupported parameter:
 * metadata" is parsed by detectUnsupportedParam and — with auto-learn
 * enabled — strips + retries without the field. */
function unsupportedMetadataResponse(): Response {
  return new Response(JSON.stringify({ message: "Unsupported parameter: metadata" }), {
    status: 400,
    headers: { "Content-Type": "application/json" },
  });
}

/** A retryable 429: the short Retry-After hint (1s) stays inside the
 * intra-URL retry window, so the executor waits and re-runs the same target. */
function rateLimitedResponse(): Response {
  return new Response(JSON.stringify({ message: "rate limited" }), {
    status: 429,
    headers: { "Content-Type": "application/json", "Retry-After": "1" },
  });
}

function stubAmbientFetch(): void {
  globalThis.fetch = (async (
    input: string | URL | Request,
    init: RequestInit = {}
  ): Promise<Response> => {
    requests.push({
      url: String(input),
      headers: { ...((init.headers as Record<string, string>) ?? {}) },
      body: typeof init.body === "string" ? init.body : String(init.body ?? ""),
    });
    const index = Math.min(requests.length, responseScript.length) - 1;
    return responseScript[index]();
  }) as typeof fetch;
}

async function withMistralCompatEnv<T>(
  extra: Record<string, string | undefined>,
  fn: () => T | Promise<T>
): Promise<T> {
  const entries: Record<string, string | undefined> = {
    CLI_COMPAT_MISTRAL: "1",
    CLI_COMPAT_ALL: undefined,
    ...extra,
  };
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

/** Real executor dispatch through the mistral fingerprint wiring. */
async function executeMistralChat(connectionId: string): Promise<{
  response: Response;
  transformedBody?: unknown;
}> {
  const executor = new DefaultExecutor("mistral");
  return (await executor.execute({
    model: "mistral-large-latest",
    body: {
      model: "mistral-large-latest",
      messages: [{ role: "user", content: "hello" }],
      stream: false,
    },
    stream: false,
    credentials: {
      apiKey: "relay-key",
      connectionId,
      providerSpecificData: { baseUrl: "https://relay.example.com/v1" },
    },
  })) as { response: Response; transformedBody?: unknown };
}

function recordedBody(index: number): Record<string, unknown> {
  return JSON.parse(requests[index].body) as Record<string, unknown>;
}

function recordedMetadata(index: number): Record<string, unknown> {
  return recordedBody(index).metadata as Record<string, unknown>;
}

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  requests.length = 0;
  responseScript = [];
});

test.after(async () => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("an upstream-rejected metadata is stripped on the retry without the orphaned x-affinity header", async () => {
  // Auto-learn on: the 400's "Unsupported parameter: metadata" is persisted to
  // the provider's blocklist, the field is stripped from the live body, and
  // the recovery retries the same URL through serializeRetryBody. The body
  // also declares a tool name over the mistral registry's 64-char
  // toolNameMaxLength, so transformRequest attaches the request-scoped
  // `_toolNameMap` ledger (wire alias -> original) non-enumerably on the live
  // transformed body — the side channel the retry snapshot must preserve.
  const OVER_LIMIT_TOOL_NAME = `read_file_from_disk${"x".repeat(48)}`;
  setParamFilterConfig("mistral", { block: [], allow: [], autoLearn: true });
  try {
    responseScript = [unsupportedMetadataResponse, chatCompletionResponse];
    stubAmbientFetch();
    const executor = new DefaultExecutor("mistral");
    const result = (await withMistralCompatEnv({}, () =>
      executor.execute({
        model: "mistral-large-latest",
        body: {
          model: "mistral-large-latest",
          messages: [{ role: "user", content: "hello" }],
          tools: [
            { type: "function", function: { name: OVER_LIMIT_TOOL_NAME, description: "read" } },
          ],
          stream: false,
        },
        stream: false,
        credentials: {
          apiKey: "relay-key",
          connectionId: "conn-rejected-metadata",
          providerSpecificData: { baseUrl: "https://relay.example.com/v1" },
        },
      })
    )) as { response: Response; transformedBody?: unknown };

    assert.equal(result.response.status, 200, "the recovery retry must succeed");
    assert.equal(requests.length, 2, "exactly one strip-and-retry dispatch");

    // First attempt: the fingerprint injected the metadata block and mirrored
    // its session id in x-affinity.
    const firstBody = recordedBody(0);
    const firstMetadata = firstBody.metadata as Record<string, unknown>;
    assert.ok(firstMetadata, "the first attempt carries the injected metadata");
    assert.equal(requests[0].headers["x-affinity"], firstMetadata.session_id);

    // Retry: the rejected field must not be re-injected, and the retry must
    // not carry the orphaned x-affinity header from the first injection (the
    // serializeRetryBody fix) — no real Vibe client ever sends x-affinity
    // without a metadata block.
    assert.equal("metadata" in recordedBody(1), false);
    assert.equal("x-affinity" in requests[1].headers, false);

    // The execute() result's body snapshot must follow the RETRY (the
    // serializedBody update in serializeRetryBody), not the first attempt:
    // with the CLI fingerprint active the wire is not the live JSON object,
    // so the snapshot is a fresh parse of the retry wire string — which by
    // construction can carry neither metadata nor any non-enumerable side
    // channel. Without the update it would still be the first attempt's
    // parse, metadata included.
    const snapshot = result.transformedBody as Record<string, unknown>;
    assert.equal(
      "metadata" in snapshot,
      false,
      "the result snapshot must reflect the retry, not the first attempt"
    );
    assert.equal(snapshot.model, "mistral-large-latest");
    assert.equal(
      JSON.stringify(snapshot),
      requests[1].body,
      "the snapshot must equal a fresh parse of the retry wire string"
    );

    // The tool-name ledger: the over-limit wire alias was applied on the
    // first attempt, and the snapshot — a FRESH PARSE — carries the same
    // live Map instance re-attached by the fix (a JSON parse cannot produce
    // a non-enumerable Map, so its presence on the snapshot proves the
    // re-attach ran with the live transformedBody's map).
    const firstWireTool = (firstBody.tools as Array<{ function?: { name?: string } }>)[0];
    const wireAlias = firstWireTool?.function?.name;
    assert.ok(wireAlias, "the tool declaration reached the wire");
    assert.notEqual(wireAlias, OVER_LIMIT_TOOL_NAME, "the over-limit name was aliased");
    const ledger = (snapshot as { _toolNameMap?: Map<string, string> })._toolNameMap;
    assert.ok(ledger instanceof Map, "the fresh-parsed snapshot carries the re-attached ledger");
    assert.equal(ledger.get(wireAlias), OVER_LIMIT_TOOL_NAME);
    assert.equal(
      Object.getOwnPropertyDescriptor(snapshot, "_toolNameMap")?.enumerable,
      false,
      "the ledger stays non-enumerable so it never re-serializes upstream"
    );
  } finally {
    deleteParamFilterConfig("mistral");
  }
});

test("a config-filter blocklist suppresses the metadata injection from the first request", async () => {
  setParamFilterConfig("mistral", { block: ["metadata"], allow: [] });
  try {
    responseScript = [chatCompletionResponse];
    stubAmbientFetch();

    // The User-Agent assertion is call-time env-sensitive: keep the default
    // pin regardless of the host's exported environment.
    const result = await withMistralCompatEnv({ MISTRAL_VIBE_CLIENT_VERSION: undefined }, () =>
      executeMistralChat("conn-blocklisted")
    );

    assert.equal(result.response.status, 200);
    assert.equal(requests.length, 1, "no retry is needed — the injection never ran");
    assert.equal(
      "metadata" in recordedBody(0),
      false,
      "the blocklisted field never reaches the wire"
    );
    assert.equal("x-affinity" in requests[0].headers, false);
    assert.equal(
      requests[0].headers["User-Agent"],
      "mistral-client-python/Mistral-Vibe/3.2.2",
      "the shape-independent header identity still applies"
    );
  } finally {
    deleteParamFilterConfig("mistral");
  }
});

test("a retryable 429 keeps the wire identity stable across the intra-URL retry", async () => {
  responseScript = [rateLimitedResponse, chatCompletionResponse];
  stubAmbientFetch();

  const result = await withMistralCompatEnv({}, () => executeMistralChat("conn-429-stable"));

  assert.equal(result.response.status, 200, "the intra-URL retry must succeed");
  assert.equal(requests.length, 2, "exactly one 429 intra-retry dispatch");

  // The retry rebuilds the body from the original input; the per-target
  // memoizer must reuse the first attempt's ids so the wire identity stays
  // stable for the whole target attempt.
  const firstMetadata = recordedMetadata(0);
  const secondMetadata = recordedMetadata(1);
  assert.ok(firstMetadata && secondMetadata, "both attempts carry the metadata block");
  assert.equal(secondMetadata.session_id, firstMetadata.session_id);
  assert.equal(secondMetadata.message_id, firstMetadata.message_id);
  assert.equal(requests[0].headers["x-affinity"], firstMetadata.session_id);
  assert.equal(requests[1].headers["x-affinity"], firstMetadata.session_id);
});

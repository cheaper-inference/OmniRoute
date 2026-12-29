// The Command Code $1 Go plan is refused on both endpoints, each with its own wording. The
// refusal is about the plan, so a second attempt on the CLI endpoint cannot change it: the
// executor and the key test stop at the first one and say why. Other plans, other 403s and
// 404 keep the second attempt.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-go-plan-refusal-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { classifyProviderError, isPlanHarnessRefusal, PROVIDER_ERROR_TYPES } =
  await import("../../open-sse/services/errorClassifier.ts");
const { getMaxNonStreamingResponseBytes } = await import("../../open-sse/utils/responseBodyCap.ts");
const { validateCommandCodeProvider } = await import("../../src/lib/providers/validation.ts");
const { classifyFailure } =
  await import("../../src/app/api/providers/[id]/test/publicErrorBoundary.ts");
const { persistConnectionTestHealth } =
  await import("../../src/app/api/providers/[id]/test/connectionTestHealth.ts");
const { isCredentialHealthy, setCredentialHealth } =
  await import("../../src/lib/credentialHealth/cache.ts");

const NO_API_ACCESS =
  "Your Go plan doesn't include API access. Upgrade to Provider or higher at https://commandcode.ai/billing to use these endpoints.";
const HARNESS_ONLY =
  "This method is not allowed. The $1 Go plan can only be used in the Command Code harness: the Command Code CLI, the desktop app and the VS Code extension.";

const GO_PLAN_REFUSALS: Array<[string, string]> = [
  ["no API access", NO_API_ACCESS],
  ["harness only", HARNESS_ONLY],
];

// 403 texts that are not the Go plan refusal, although some of them look like it.
const OTHER_REFUSALS: Array<[string, string]> = [
  ["a plan that is not named", "Your plan doesn't include API access."],
  ["the GOAT plan", "Your GOAT plan doesn't include API access."],
  ["the word go", "Model unavailable on this plan. Go to https://commandcode.ai/billing"],
  ["one model of the Go plan", "Your Go plan doesn't include API access to claude-opus-4-7."],
  ["a Go plan with API access", "Your Go plan has API access, but this key was not found."],
];

const originalFetch = globalThis.fetch;

test.afterEach(() => {
  globalThis.fetch = originalFetch;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function refusal(message: string): Response {
  return new Response(
    JSON.stringify({ error: { message, type: "permission_error", code: "upgrade_required" } }),
    { status: 403, headers: { "Content-Type": "application/json" } }
  );
}

/** Answers the provider endpoint with `first` and the CLI endpoint with `second`. */
function stubEndpoints(
  first: () => Response | Promise<Response>,
  second: () => Response | Promise<Response>
): string[] {
  const paths: string[] = [];
  globalThis.fetch = async (url) => {
    const { pathname } = new URL(String(url));
    paths.push(pathname);
    return pathname === "/alpha/generate" ? second() : first();
  };
  return paths;
}

function cliAnswer(): Response {
  return new Response(
    'data: {"type":"text-delta","text":"ok"}\n\n' +
      'data: {"type":"finish","finishReason":"stop","usage":{"inputTokens":1,"outputTokens":1,"totalTokens":2}}\n\n',
    { status: 200, headers: { "Content-Type": "text/event-stream" } }
  );
}

/** A local server that answers 403, starts the body and never ends it. */
async function stalledRefusal(t: test.TestContext): Promise<() => Promise<Response>> {
  const server = http.createServer((_request, response) => {
    response.writeHead(403, { "Content-Type": "application/json" });
    response.write('{"error":{"message":"');
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => {
    server.closeAllConnections();
    server.close();
  });
  const { port } = server.address() as AddressInfo;
  return () => originalFetch(`http://127.0.0.1:${port}/`);
}

async function chat() {
  const executor = await getExecutor("command-code");
  const { response } = await executor.execute({
    model: "deepseek/deepseek-v4-flash",
    stream: false,
    credentials: { apiKey: "cc_test_key" },
    body: { messages: [{ role: "user", content: "Hi" }] },
  });
  return response;
}

for (const [name, message] of GO_PLAN_REFUSALS) {
  test(`chat stops at the first Go plan refusal (${name}) and keeps its text`, async () => {
    const paths = stubEndpoints(() => refusal(message), cliAnswer);
    const response = await chat();
    assert.deepEqual(paths, ["/provider/v1/chat/completions"]);
    assert.equal(response.status, 403);
    const body = await response.text();
    assert.ok(body.includes(message), body);
    assert.equal(isPlanHarnessRefusal(body), true);
    assert.equal(
      classifyProviderError(403, body, "command-code"),
      PROVIDER_ERROR_TYPES.PROJECT_ROUTE_ERROR
    );
  });

  test(`key test stops at the first Go plan refusal (${name}) and names the plan`, async () => {
    const paths = stubEndpoints(() => refusal(message), cliAnswer);
    const result = await validateCommandCodeProvider({ apiKey: "cc_test_key" });
    assert.deepEqual(paths, ["/provider/v1/chat/completions"]);
    assert.equal(result.valid, false);
    assert.match(String(result.error), /Command Code \$1 Go plan/);
    assert.match(String(result.error), /plan with API access/);
  });
}

for (const [name, message] of OTHER_REFUSALS) {
  test(`a 403 about ${name} keeps the second attempt`, async () => {
    assert.equal(isPlanHarnessRefusal(message), false);

    const chatPaths = stubEndpoints(() => refusal(message), cliAnswer);
    assert.equal((await chat()).status, 200);
    assert.deepEqual(chatPaths, ["/provider/v1/chat/completions", "/alpha/generate"]);

    const keyPaths = stubEndpoints(() => refusal(message), cliAnswer);
    const result = await validateCommandCodeProvider({ apiKey: "cc_test_key" });
    assert.equal(result.valid, true);
    assert.deepEqual(keyPaths, ["/provider/v1/chat/completions", "/alpha/generate"]);
  });
}

test("a 403 body over the size cap is not read and keeps the second attempt", async () => {
  // It names the Go plan only to show that nobody read it.
  const overCap = () =>
    new Response(NO_API_ACCESS, {
      status: 403,
      headers: { "Content-Length": String(getMaxNonStreamingResponseBytes() + 1) },
    });
  const paths = stubEndpoints(overCap, cliAnswer);
  assert.equal((await chat()).status, 200);
  assert.deepEqual(paths, ["/provider/v1/chat/completions", "/alpha/generate"]);

  const keyPaths = stubEndpoints(overCap, cliAnswer);
  assert.equal((await validateCommandCodeProvider({ apiKey: "cc_test_key" })).valid, true);
  assert.deepEqual(keyPaths, ["/provider/v1/chat/completions", "/alpha/generate"]);
});

test("a 403 body that never ends does not hold the chat", { timeout: 30_000 }, async (t) => {
  const paths = stubEndpoints(await stalledRefusal(t), cliAnswer);
  assert.equal((await chat()).status, 200);
  assert.deepEqual(paths, ["/provider/v1/chat/completions", "/alpha/generate"]);
});

test("a 403 body that never ends does not hold the key test", { timeout: 30_000 }, async (t) => {
  const stalled = await stalledRefusal(t);
  const paths = stubEndpoints(stalled, stalled);
  assert.deepEqual(await validateCommandCodeProvider({ apiKey: "cc_test_key" }), {
    valid: false,
    error: "Invalid API key",
  });
  assert.deepEqual(paths, ["/provider/v1/chat/completions", "/alpha/generate"]);
});

test("a 404 keeps the second attempt even when its text names the Go plan", async () => {
  const paths = stubEndpoints(() => new Response(NO_API_ACCESS, { status: 404 }), cliAnswer);
  assert.equal((await chat()).status, 200);
  assert.deepEqual(paths, ["/provider/v1/chat/completions", "/alpha/generate"]);
});

test("key test names the Go plan when only the CLI endpoint refuses it", async () => {
  stubEndpoints(
    () => refusal("upgrade_required"),
    () => refusal(HARNESS_ONLY)
  );
  const result = await validateCommandCodeProvider({ apiKey: "cc_test_key" });
  assert.equal(result.valid, false);
  assert.match(String(result.error), /Command Code \$1 Go plan/);
});

test("key test still reports an invalid key when both endpoints refuse the key", async () => {
  stubEndpoints(
    () => refusal("invalid api key"),
    () => refusal("invalid api key")
  );
  assert.deepEqual(await validateCommandCodeProvider({ apiKey: "cc_test_key" }), {
    valid: false,
    error: "Invalid API key",
  });
});

/** The error of a key test when both endpoints refuse the plan, as Command Code does. */
async function goPlanKeyTestError(): Promise<string> {
  stubEndpoints(
    () => refusal(NO_API_ACCESS),
    () => refusal(HARNESS_ONLY)
  );
  const result = await validateCommandCodeProvider({ apiKey: "cc_test_key" });
  return String(result.error);
}

test("a refused Go plan key has its own diagnosis and stays out of combos", async () => {
  const error = await goPlanKeyTestError();
  const diagnosis = classifyFailure({ error, provider: "command-code" });
  assert.equal(diagnosis.type, "plan_not_accepted");
  assert.notEqual(
    classifyFailure({ error, provider: "openai" }).type,
    "plan_not_accepted",
    "only Command Code has this plan"
  );

  setCredentialHealth("go-plan-gate", "command-code", "error", error, diagnosis.type ?? undefined);
  assert.equal(isCredentialHealthy("go-plan-gate"), false);
});

test("a key test does not shorten the pause of a refused Go plan", async () => {
  const error = await goPlanKeyTestError();
  const pausedUntil = new Date(Date.now() + 20 * 60 * 60 * 1000).toISOString();
  const connection = { testStatus: "active", rateLimitedUntil: pausedUntil };

  async function pauseAfterFailedTest(message: string): Promise<unknown> {
    let saved: Record<string, unknown> = {};
    await persistConnectionTestHealth({
      connectionId: "go-plan-pause",
      provider: "command-code",
      connection,
      latest: connection,
      result: { valid: false, error: message },
      diagnosis: classifyFailure({ error: message, provider: "command-code" }),
      operatorDisabled: false,
      clearErrorState: false,
      now: new Date().toISOString(),
      persist: async (_id, update) => {
        saved = update;
        return update;
      },
    });
    return saved.rateLimitedUntil;
  }

  assert.equal(await pauseAfterFailedTest(error), pausedUntil);
  assert.notEqual(await pauseAfterFailedTest("Invalid API key"), pausedUntil);
});

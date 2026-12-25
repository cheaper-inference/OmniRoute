/**
 * #23269: the neutral Arena 403 message no longer contains "reCAPTCHA", so the model-test
 * text pattern (`/cloudflare|bot management|recaptcha|cf-chl|just a moment/i`, used by
 * `isBotBlockedOutcome` and by the stream branch of `runSingleModelTest`) stops matching
 * it, as it already did not match the token-present message `Arena API error: 403`.
 *
 * These tests pin why the model-test result does not change:
 *   1. a model test never sends a chat probe to Arena (web-session provider, #14780);
 *   2. with status 403, both readers give the neutral text the result the old token hint had;
 *   3. a late Arena 403 on the streaming chat route reaches the tester with numeric status 403.
 *
 * Run: node --import tsx/esm --import ./tests/_setup/isolateDataDir.ts --test tests/unit/lmarena-403-model-test-classification-23269.test.ts
 */

import { after, before, describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const createdDataDir = process.env.DATA_DIR
  ? null
  : fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-lmarena-23269-"));
if (createdDataDir) process.env.DATA_DIR = createdDataDir;

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { runSingleModelTest, extractModelTestResponseText } =
  await import("../../src/lib/api/modelTestRunner.ts");
const { isBotBlockedOutcome, isHideWorthyFailure } =
  await import("../../src/lib/api/modelHealthClassification.ts");
const { LMArenaExecutor } = await import("../../open-sse/executors/lmarena.ts");
const { __setTlsFetchOverrideForTesting } =
  await import("../../open-sse/services/lmarenaTlsClient.ts");
const { withEarlyStreamKeepalive, OPENAI_CHAT_ERROR_FRAME } =
  await import("../../open-sse/utils/earlyStreamKeepalive.ts");

const TEST_ARENA_MODEL_ID = "019e080d-c29d-7d9a-aa54-faed41da0763";
const NEUTRAL_MESSAGE =
  "Arena API error: 403. Arena refused the request. Possible causes: a stale session cookie, a model Arena has stopped serving, or a browser check Arena wants passed first. Paste a fresh Cookie header from arena.ai and pick a model from the current Arena list.";
/** What the same 403 returned before #23269. */
const OLD_TOKEN_HINT_MESSAGE =
  "Arena API error: 403. If this persists, supply a browser reCAPTCHA v3 token via credentials.providerSpecificData.recaptchaV3Token (in addition to the session cookie).";
/** Control: the existing token-present message, which never contained "reCAPTCHA". */
const TOKEN_PRESENT_MESSAGE = "Arena API error: 403";

const originalFetch = globalThis.fetch;

after(() => {
  globalThis.fetch = originalFetch;
  __setTlsFetchOverrideForTesting(null);
  core.resetDbInstance();
  if (createdDataDir) {
    fs.rmSync(createdDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

/** The real executor's 403 response for an upstream body with no reCAPTCHA marker. */
async function arenaNeutral403(): Promise<Response> {
  __setTlsFetchOverrideForTesting(async () => ({
    status: 403,
    headers: new Headers({ "Content-Type": "application/json" }),
    text: '{"error":"forbidden"}',
    body: null,
  }));
  try {
    const result = await new LMArenaExecutor().execute({
      model: TEST_ARENA_MODEL_ID,
      body: { messages: [{ role: "user", content: "Hello" }] },
      credentials: { cookie: "session=test" },
      signal: new AbortController().signal,
      log: null,
    });
    return result.response;
  } finally {
    __setTlsFetchOverrideForTesting(null);
  }
}

describe("Arena 403 in model tests (#23269)", () => {
  it("never sends a model-test chat probe to Arena", async () => {
    let tlsCalls = 0;
    let fetchCalls = 0;
    __setTlsFetchOverrideForTesting(async () => {
      tlsCalls += 1;
      return { status: 403, headers: new Headers(), text: '{"error":"forbidden"}', body: null };
    });
    globalThis.fetch = async () => {
      fetchCalls += 1;
      throw new Error("no network in this test");
    };
    try {
      for (const providerId of ["lmarena", "lma"]) {
        const result = await runSingleModelTest({ providerId, modelId: TEST_ARENA_MODEL_ID });
        assert.equal(result.skipped, true, `${providerId} probe is skipped`);
        assert.equal(result.httpStatus, 422);
        assert.equal(isHideWorthyFailure(result), false);
        assert.equal(isBotBlockedOutcome(result), false);
      }
    } finally {
      __setTlsFetchOverrideForTesting(null);
      globalThis.fetch = originalFetch;
    }
    assert.equal(tlsCalls, 0);
    assert.equal(fetchCalls, 0);
  });

  it("classifies a 403 with the neutral text like the old token hint", async () => {
    const response = await arenaNeutral403();
    assert.equal(response.status, 403);
    assert.equal((await response.json()).error.message, NEUTRAL_MESSAGE);

    // The shape the generic (non-2xx) branch of runSingleModelTest returns for a 403.
    const outcome = (error: string) => ({
      status: "error" as const,
      statusCode: 403,
      httpStatus: 403,
      error,
    });
    for (const message of [OLD_TOKEN_HINT_MESSAGE, TOKEN_PRESENT_MESSAGE]) {
      assert.equal(
        isBotBlockedOutcome(outcome(NEUTRAL_MESSAGE)),
        isBotBlockedOutcome(outcome(message))
      );
      assert.equal(
        isHideWorthyFailure(outcome(NEUTRAL_MESSAGE)),
        isHideWorthyFailure(outcome(message))
      );
    }
    assert.equal(isBotBlockedOutcome(outcome(NEUTRAL_MESSAGE)), true);
  });

  it("without a numeric status, the text pattern no longer matches the neutral text", () => {
    // Documents the narrowed text match; the tests above and below show the tester always
    // has status 403 for an Arena 403, so this case does not occur for Arena.
    assert.equal(isBotBlockedOutcome({ status: "error", error: OLD_TOKEN_HINT_MESSAGE }), true);
    assert.equal(isBotBlockedOutcome({ status: "error", error: NEUTRAL_MESSAGE }), false);
    assert.equal(isBotBlockedOutcome({ status: "error", error: TOKEN_PRESENT_MESSAGE }), false);
  });

  it("a late Arena 403 on the streaming chat route keeps numeric status 403", async () => {
    const arena403 = await arenaNeutral403();
    // The test, not the clock, decides when the upstream answers: `late` stays pending until
    // the keepalive wrapper has already committed HTTP 200, so a slow runner cannot reorder them.
    let releaseLate: (response: Response) => void = () => {};
    const late = new Promise<Response>((resolve) => {
      releaseLate = resolve;
    });
    // Same error frame the /v1/chat/completions keepalive wrapper uses.
    const streamed = await withEarlyStreamKeepalive(late, {
      thresholdMs: 0,
      errorFrame: OPENAI_CHAT_ERROR_FRAME,
    });
    releaseLate(arena403);

    assert.equal(streamed.status, 200);
    assert.deepEqual(await extractModelTestResponseText(streamed, true), {
      text: "",
      error: { message: NEUTRAL_MESSAGE, statusCode: 403 },
    });
  });

  describe("stream branch of runSingleModelTest", () => {
    let connectionId = "";

    before(async () => {
      const connection = await createProviderConnection({
        provider: "openai",
        authType: "apikey",
        name: "lmarena-23269-stream-branch",
        apiKey: "sk-lmarena-23269-stream-branch", // pragma: allowlist secret
        isActive: true,
        testStatus: "active",
      });
      connectionId = String((connection as { id: string }).id);
    });

    /**
     * An upstream 403 that answers after the 1 s keepalive threshold of the streaming chat
     * route: the route has already committed HTTP 200, so the 403 reaches the tester as an
     * error frame, and runSingleModelTest takes its stream branch.
     */
    async function probeWithLate403(message: string) {
      globalThis.fetch = async (input) => {
        const url = String(input instanceof Request ? input.url : input);
        if (!url.endsWith("/chat/completions")) throw new Error("unexpected request in test");
        await new Promise((resolve) => setTimeout(resolve, 1_500));
        return new Response(
          JSON.stringify({ error: { message, type: "api_error", code: "cloudflare_or_bot" } }),
          { status: 403, headers: { "content-type": "application/json" } }
        );
      };
      try {
        const result = await runSingleModelTest({
          providerId: "openai",
          modelId: "gpt-4o",
          connectionId,
          timeoutMs: 20_000,
        });
        return {
          error: result.error ?? "",
          outcome: {
            status: result.status,
            statusCode: result.statusCode,
            httpStatus: result.httpStatus,
            isTransient: result.isTransient,
            isQuota: result.isQuota,
            rateLimited: result.rateLimited,
            hideWorthy: isHideWorthyFailure(result),
            botBlocked: isBotBlockedOutcome(result),
          },
        };
      } finally {
        globalThis.fetch = originalFetch;
      }
    }

    it("gives the neutral text the result the old token hint had", async () => {
      const before23269 = await probeWithLate403(OLD_TOKEN_HINT_MESSAGE);
      const after23269 = await probeWithLate403(NEUTRAL_MESSAGE);

      assert.ok(before23269.error.includes(OLD_TOKEN_HINT_MESSAGE), before23269.error);
      assert.ok(after23269.error.includes(NEUTRAL_MESSAGE), after23269.error);
      assert.deepEqual(after23269.outcome, before23269.outcome);
      assert.equal(after23269.outcome.statusCode, 403);
      // For these texts only the stream branch sets isTransient; the non-2xx branch does not.
      assert.equal(after23269.outcome.isTransient, true);
      assert.equal(after23269.outcome.hideWorthy, false);
      assert.equal(after23269.outcome.botBlocked, true);
    });
  });
});

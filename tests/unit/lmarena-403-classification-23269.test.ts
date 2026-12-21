/**
 * #23269 (defect B): an Arena 403 asks for a browser reCAPTCHA v3 token only when the
 * upstream body mentions reCAPTCHA. Any other 403 (stale session, a model Arena stopped
 * serving, a browser check) gets a neutral message that lists the possible causes.
 *
 * The 403 bodies here are synthetic: only the "recaptcha" marker comes from public
 * community notes about Arena; the real 403 body was never captured by us.
 *
 * Run: node --import tsx/esm --import ./tests/_setup/isolateDataDir.ts --test tests/unit/lmarena-403-classification-23269.test.ts
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { LMArenaExecutor } from "../../open-sse/executors/lmarena.ts";
import { __setTlsFetchOverrideForTesting } from "../../open-sse/services/lmarenaTlsClient.ts";
import { classifyProviderError } from "../../open-sse/services/errorClassifier.ts";
import {
  classifyError,
  isModelPermanentlyUnavailable,
} from "../../open-sse/services/accountFallback.ts";

const TEST_ARENA_MODEL_ID = "019e080d-c29d-7d9a-aa54-faed41da0763";
const TOKEN_HINT_MESSAGE =
  "Arena API error: 403. If this persists, supply a browser reCAPTCHA v3 token via credentials.providerSpecificData.recaptchaV3Token (in addition to the session cookie).";
const NEUTRAL_MESSAGE =
  "Arena API error: 403. Arena refused the request. Possible causes: a stale session cookie, a model Arena has stopped serving, or a browser check Arena wants passed first. Paste a fresh Cookie header from arena.ai and pick a model from the current Arena list.";

async function runArena403(upstreamText: string): Promise<{ status: number; text: string }> {
  __setTlsFetchOverrideForTesting(async () => ({
    status: 403,
    headers: new Headers({ "Content-Type": "application/json" }),
    text: upstreamText,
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
    return { status: result.response.status, text: await result.response.text() };
  } finally {
    __setTlsFetchOverrideForTesting(null);
  }
}

describe("LMArena 403 classification (#23269)", () => {
  it("does not ask for a reCAPTCHA token when the 403 body names no challenge", async () => {
    const { status, text } = await runArena403('{"error":"forbidden","detail":"probe-7f3a"}');

    assert.equal(status, 403);
    assert.deepEqual(JSON.parse(text).error, {
      message: NEUTRAL_MESSAGE,
      type: "api_error",
      code: "cloudflare_or_bot",
    });
    assert.doesNotMatch(text, /probe-7f3a/);
  });

  it("keeps the reCAPTCHA token hint when the 403 body mentions reCAPTCHA", async () => {
    const { status, text } = await runArena403('{"error":"recaptcha","detail":"probe-9c1d"}');

    assert.equal(status, 403);
    assert.deepEqual(JSON.parse(text).error, {
      message: TOKEN_HINT_MESSAGE,
      type: "api_error",
      code: "cloudflare_or_bot",
    });
    assert.doesNotMatch(text, /probe-9c1d/);
  });

  it("classifies the neutral 403 exactly like the old token hint", async () => {
    const { text: neutralBody } = await runArena403('{"error":"forbidden"}');
    const parsed = JSON.parse(neutralBody);
    const tokenHintBody = JSON.stringify({
      ...parsed,
      error: { ...parsed.error, message: TOKEN_HINT_MESSAGE },
    });

    for (const provider of ["lmarena", "lma"]) {
      assert.equal(
        classifyProviderError(403, neutralBody, provider),
        classifyProviderError(403, tokenHintBody, provider),
        `classifyProviderError differs for ${provider}`
      );
      assert.equal(
        classifyError(403, neutralBody, { provider }),
        classifyError(403, tokenHintBody, { provider }),
        `classifyError differs for ${provider}`
      );
    }
    assert.equal(classifyError(403, neutralBody), classifyError(403, tokenHintBody));
    assert.equal(isModelPermanentlyUnavailable(neutralBody), false);
    assert.equal(isModelPermanentlyUnavailable(tokenHintBody), false);
  });
});

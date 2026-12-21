// tests/unit/chatcore-stream-error-result.test.ts
// Characterization of isSemaphoreCapacityError / createStreamingErrorResult /
// getUpstreamErrorIdentifier — streaming error-result helpers extracted from handleChatCore
// (chatCore god-file decomposition, #3501). Locks the semaphore code matching, the JSON error body
// of a failure before the first stream byte (real status, application/json, optional code/type,
// Retry-After only with a hint), and the string-code extraction.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createSafeAbortError,
  formatStreamRecoveryRetryWarning,
  isSemaphoreCapacityError,
  createStreamingErrorResult,
  getSafeErrorMetadata,
  getUpstreamErrorIdentifier,
  getRetryAfterMs,
} from "../../open-sse/handlers/chatCore/streamErrorResult.ts";

test("isSemaphoreCapacityError matches the two semaphore codes only", () => {
  assert.equal(isSemaphoreCapacityError({ code: "SEMAPHORE_TIMEOUT" }), true);
  assert.equal(isSemaphoreCapacityError({ code: "SEMAPHORE_QUEUE_FULL" }), true);
  assert.equal(isSemaphoreCapacityError({ code: "OTHER" }), false);
  assert.equal(isSemaphoreCapacityError(null), false);
  assert.equal(isSemaphoreCapacityError("SEMAPHORE_TIMEOUT"), false);
});

test("formatStreamRecoveryRetryWarning sanitizes hostile error names", () => {
  const secret = "STREAM_RECOVERY_NAME_SECRET";
  const credentialName = new Proxy(
    {},
    {
      get(_target, key) {
        if (key === "name") return `password=${secret} /home/alice/recovery.ts`;
        throw new Error("hostile recovery metadata");
      },
    }
  );
  const credentialWarning = formatStreamRecoveryRetryWarning(1, 4, credentialName);
  assert.doesNotMatch(credentialWarning, /STREAM_RECOVERY_NAME_SECRET|\/home\/alice/);
  assert.match(credentialWarning, /\[REDACTED\]/);

  const hostileGetter = new Proxy(
    {},
    {
      get() {
        throw new Error("hostile name getter");
      },
    }
  );
  assert.equal(
    formatStreamRecoveryRetryWarning(2, 4, hostileGetter),
    "transparent early-retry 2/4 after truncation"
  );
});

test("createStreamingErrorResult builds a JSON error body with the real status", async () => {
  const result = createStreamingErrorResult(503, "boom");
  assert.equal(result.success, false);
  assert.equal(result.status, 503);
  assert.equal(result.error, "boom");
  assert.equal(result.response.status, 503);
  assert.match(result.response.headers.get("Content-Type") ?? "", /^application\/json/);
  assert.equal(result.response.headers.get("X-Accel-Buffering"), null);
  assert.equal(result.response.headers.get("Retry-After"), null);
  assert.equal(result.response.headers.get("retry-after-ms"), null);
  const body = await result.response.text();
  assert.doesNotMatch(body, /^data:|\[DONE\]/);
  assert.equal(JSON.parse(body).error.message, "boom");
});

test("createStreamingErrorResult attaches optional code and type", async () => {
  const result = createStreamingErrorResult(429, "slow down", "rate_limited", "rate_limit_error");
  const json = JSON.parse(await result.response.text());
  assert.equal(json.error.code, "rate_limited");
  assert.equal(json.error.type, "rate_limit_error");
});

test("createStreamingErrorResult sanitizes code and type at the JSON boundary", async () => {
  const result = createStreamingErrorResult(
    502,
    "upstream failed",
    "STREAM_CODE_SECRET",
    "server_error\nX-Leak: yes"
  );
  const body = await result.response.text();
  const json = JSON.parse(body) as { error: { code: string; type: string } };

  assert.equal(json.error.code, "bad_gateway");
  assert.equal(json.error.type, "server_error");
  assert.doesNotMatch(body, /STREAM_CODE_SECRET|X-Leak/);
});

test("createStreamingErrorResult sanitizes message, code, and type at the JSON boundary", async () => {
  const secret = "STREAM_RESULT_SECRET";
  const result = createStreamingErrorResult(
    502,
    `upstream password=${secret} at /home/alice/stream.ts:10:2`,
    "password_hunter2",
    "authorization_BearerSecret"
  );
  const body = await result.response.text();
  const json = JSON.parse(body);

  assert.equal(json.error.message, "upstream password=[REDACTED]");
  assert.equal(json.error.code, "bad_gateway");
  assert.equal(json.error.type, "server_error");
  assert.doesNotMatch(body, new RegExp(`${secret}|/home/alice|\\bat \\S`));
  assert.equal(result.error, `upstream password=${secret} at /home/alice/stream.ts:10:2`);
});

test("createStreamingErrorResult sends Retry-After and retry-after-ms only when a hint exists", async () => {
  const hinted = createStreamingErrorResult(429, "slow down", "rate_limited", undefined, 2500);
  assert.equal(hinted.response.headers.get("Retry-After"), "3");
  assert.equal(hinted.response.headers.get("retry-after-ms"), "2500");
  assert.equal(JSON.parse(await hinted.response.text()).error.message, "slow down");

  for (const hint of [undefined, null, 0, -5, Number.NaN, Number.POSITIVE_INFINITY, "5" as never]) {
    const result = createStreamingErrorResult(429, "slow down", "rate_limited", undefined, hint);
    assert.equal(result.response.headers.get("Retry-After"), null, String(hint));
    assert.equal(result.response.headers.get("retry-after-ms"), null, String(hint));
  }
});

test("getRetryAfterMs reads a positive finite hint off an error and nothing else", () => {
  assert.equal(getRetryAfterMs({ retryAfterMs: 4000 }), 4000);
  for (const bad of [
    {},
    { retryAfterMs: 0 },
    { retryAfterMs: "4000" },
    { retryAfterMs: Number.NaN },
    null,
    "x",
  ]) {
    assert.equal(getRetryAfterMs(bad), undefined, JSON.stringify(bad));
  }
  const hostile = new Proxy(
    {},
    {
      get() {
        throw new Error("hostile getter");
      },
    }
  );
  assert.equal(getRetryAfterMs(hostile), undefined);
});

test("getUpstreamErrorIdentifier returns a non-empty string code or undefined", () => {
  assert.equal(getUpstreamErrorIdentifier({ code: "ECONNRESET" }), "ECONNRESET");
  assert.equal(getUpstreamErrorIdentifier({ code: "" }), undefined);
  assert.equal(getUpstreamErrorIdentifier({ code: 123 }), undefined);
  assert.equal(getUpstreamErrorIdentifier(null), undefined);
  assert.equal(getUpstreamErrorIdentifier("ECONNRESET"), undefined);
  const hostile = new Proxy(
    {},
    {
      get() {
        throw new Error("hostile code getter");
      },
    }
  );
  assert.doesNotThrow(() => isSemaphoreCapacityError(hostile));
  assert.equal(getUpstreamErrorIdentifier(hostile), undefined);
  const hostileAbort = new Proxy(
    {},
    {
      get(_target, key) {
        if (key === "name") return "AbortError";
        throw new Error("hostile abort metadata");
      },
    }
  );
  assert.equal(getSafeErrorMetadata(hostileAbort).name, "AbortError");
  let codeReads = 0;
  const mutableCode = new Proxy(
    {},
    {
      get(_target, key) {
        if (key !== "code") return undefined;
        codeReads += 1;
        return codeReads === 1 ? "SEMAPHORE_TIMEOUT" : "OTHER";
      },
    }
  );
  assert.equal(isSemaphoreCapacityError(mutableCode), true);
  assert.equal(codeReads, 1);
  const safeAbort = createSafeAbortError();
  assert.equal(safeAbort.name, "AbortError");
  assert.equal(safeAbort.message, "Request aborted");
});

test("non-streaming runNonStreamingProviderLeg is inside a try that maps semaphore errors", async () => {
  const fs = await import("node:fs");
  // After the decomposition the non-streaming branch lives in the leaf; its
  // function-level try/catch is what maps semaphore errors.
  const src = fs.readFileSync("open-sse/handlers/chatCore/nonStreamingResponse.ts", "utf8");
  // `let`, not `const`, since 6077b9dd (#12867) made the finalization step reassign
  // legResult. The guard is about the try/catch that wraps the call, not the keyword.
  const idx = src.search(/(?:const|let) legResult = await runNonStreamingProviderLeg/);
  assert.ok(idx >= 0, "non-streaming branch must exist");
  const start = src.lastIndexOf("export async function runNonStreamingResponse(", idx);
  const end = src.indexOf("} catch (error)", idx);
  assert.ok(start >= 0 && end > start, "non-stream block bounds");
  const block = src.slice(start, end);
  assert.match(
    block,
    /try\s*\{[\s\S]*runNonStreamingProviderLeg/,
    "non-stream leg must sit in a try so SEMAPHORE_TIMEOUT cannot escape handleChatCore"
  );
  const catchBlock = src.slice(end);
  assert.match(
    catchBlock,
    /isSemaphoreCapacityError/,
    "same catch that maps stream semaphore errors must cover the non-stream leg"
  );
});

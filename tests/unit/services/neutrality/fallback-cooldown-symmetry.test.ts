// Guard fallback in accountFallback.ts and the upload quota bypass in auth.ts and ciPayloadQuotaFailure.ts.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { checkFallbackError } from "@omniroute/open-sse/services/accountFallback.ts";
import { isCIPayloadQuotaFailure } from "@/sse/services/ciPayloadQuotaFailure.ts";

import { SPONSOR_PROVIDER_IDS, SPONSOR_RESILIENCE_PEERS } from "./_invariance.ts";

test("equivalent sponsor and non-sponsor connections receive identical fallback decisions", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: Date.UTC(2026, 6, 31, 12) });
  const model = "neutrality-fallback-model";
  const fixtures = [
    { status: 400, text: "Invalid request" },
    { status: 401, text: "Invalid API key" },
    { status: 402, text: "Insufficient balance" },
    { status: 403, text: "Forbidden for this route" },
    { status: 404, text: "Model not found", code: "model_not_found" },
    { status: 408, text: "Request timed out" },
    { status: 429, text: "Too many requests" },
    { status: 429, text: "Too many requests", headers: { "retry-after": "7" } },
    { status: 429, text: "Daily quota exhausted" },
    { status: 500, text: "Internal server error" },
    { status: 503, text: "Service unavailable" },
    { status: 504, text: "Gateway timeout" },
  ];
  for (const id of SPONSOR_PROVIDER_IDS) {
    const peer = SPONSOR_RESILIENCE_PEERS[id];
    for (const { status, text, code, headers } of fixtures) {
      for (const backoff of [0, 2]) {
        const classify = (provider: string) =>
          checkFallbackError(status, text, backoff, model, provider, headers ?? null, null, {
            code,
          });
        assert.deepEqual(
          classify(id),
          classify(peer),
          `${id} vs ${peer}, ${status} ${text}, backoff ${backoff}`
        );
      }
    }
  }
});

test("only Cheaper Inference's structured 429 upload quota bypasses fallback and cooling", () => {
  const statuses = [200, ...Object.values(HTTP_STATUS)];
  const codes = [
    undefined,
    null,
    "",
    "rate_limit_exceeded",
    "PAYLOAD_UPLOAD_QUOTA",
    "payload_upload_quota",
  ];
  const providers = [null, "openai", "openrouter", ...SPONSOR_PROVIDER_IDS];
  const bypasses: Array<[string | null, number, string | null | undefined]> = [];

  for (const provider of providers) {
    for (const status of statuses) {
      for (const code of codes) {
        if (isCIPayloadQuotaFailure(provider, status, code))
          bypasses.push([provider, status, code]);
      }
    }
  }
  assert.deepEqual(bypasses, [
    ["cheaperinference", 429, "payload_upload_quota"],
    ["cinf", 429, "payload_upload_quota"],
  ]);

  const normalThrottle = checkFallbackError(429, "Too many requests", 0, null, "cheaperinference");
  assert.equal(normalThrottle.shouldFallback, true);
  assert.ok(normalThrottle.cooldownMs > 0);

  // Check the wiring before account state is read or model health is recorded.
  // tests/unit/ci-payload-quota-scope.test.ts exercises the persisted path with a database.
  const authUrl = new URL("../../../../src/sse/services/auth.ts", import.meta.url);
  const auth = readFileSync(authUrl, "utf8");
  const earlyReturn = auth.match(
    /export async function markAccountUnavailable\([\s\S]*?(?=const currentMutex)/
  )?.[0];
  assert.ok(earlyReturn, "markAccountUnavailable should have a pre-mutex error guard");
  assert.match(
    earlyReturn,
    /if\s*\(isCIPayloadQuotaFailure\(provider,\s*status,\s*options\.structuredError\?\.code\)\)\s*\{?\s*return\s*\{\s*shouldFallback:\s*false,\s*cooldownMs:\s*0\s*\}/
  );
});

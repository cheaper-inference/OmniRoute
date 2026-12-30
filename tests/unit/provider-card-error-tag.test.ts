// The error tag of a provider card. A refused Command Code Go plan carries no status code after a
// key test, so without its own tag the card would show only "ERR".
import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

import { getConnectionErrorTag } from "../../src/app/(dashboard)/dashboard/providers/connectionErrorTag.ts";
import {
  COMMAND_CODE_GO_PLAN_MESSAGE,
  PLAN_NOT_ACCEPTED,
} from "../../open-sse/services/planHarnessRefusal.ts";

const messages = JSON.parse(
  fs.readFileSync(new URL("../../src/i18n/messages/en.json", import.meta.url), "utf8")
).providers as Record<string, string>;
const t = Object.assign((key: string) => messages[key], { has: (key: string) => key in messages });

test("a refused Go plan has its own tag after a key test", () => {
  const connection = {
    lastErrorType: PLAN_NOT_ACCEPTED,
    lastError: COMMAND_CODE_GO_PLAN_MESSAGE,
    errorCode: PLAN_NOT_ACCEPTED,
  };
  assert.equal(getConnectionErrorTag(connection, t), "Plan not accepted here");
});

test("the other tags stay the same", () => {
  const cases: Array<[Parameters<typeof getConnectionErrorTag>[0], string | null]> = [
    [null, null],
    [undefined, null],
    [{}, "ERR"],
    [{ prefixShadowed: { code: "prefix_shadowed" } }, "prefix_shadowed"],
    [{ lastErrorType: "runtime_error" }, messages.errorTypeRuntime],
    [{ lastErrorType: "upstream_auth_error" }, messages.errorTypeUpstreamAuth],
    [{ lastErrorType: "auth_missing" }, messages.errorTypeUpstreamAuth],
    [{ lastErrorType: "token_refresh_failed" }, messages.errorTypeUpstreamAuth],
    [{ lastErrorType: "token_expired" }, messages.errorTypeUpstreamAuth],
    [{ lastErrorType: "upstream_rate_limited" }, messages.errorTypeRateLimited],
    [{ lastErrorType: "upstream_unavailable" }, messages.errorTypeUpstreamUnavailable],
    [{ lastErrorType: "network_error" }, messages.errorTypeNetworkError],
    [{ lastErrorType: "project_route_error", errorCode: 403 }, "403"],
    [{ errorCode: "429" }, "429"],
    [{ errorCode: 399 }, "ERR"],
    [{ lastError: "[401]: refused" }, messages.errorTypeUpstreamAuth],
    [{ lastError: "[403]: refused" }, messages.errorTypeUpstreamAuth],
    [{ lastError: "[503]: down" }, "503"],
    [{ lastError: "Runtime stopped" }, messages.errorTypeRuntime],
    [{ lastError: "Not runnable" }, messages.errorTypeRuntime],
    [{ lastError: "Not installed" }, messages.errorTypeRuntime],
    [{ lastError: "Invalid API key" }, messages.errorTypeUpstreamAuth],
    [{ lastError: "Token invalid" }, messages.errorTypeUpstreamAuth],
    [{ lastError: "Key revoked" }, messages.errorTypeUpstreamAuth],
    [{ lastError: "Unauthorized" }, messages.errorTypeUpstreamAuth],
    [{ lastError: "something else" }, "ERR"],
    // An unknown type gives no tag of its own, also when it is the name of an object property.
    [{ lastErrorType: "brand_new_type" }, "ERR"],
    [{ lastErrorType: "constructor" }, "ERR"],
    [{ lastErrorType: "toString", lastError: "[503]: down" }, "503"],
    // The order: prefix, type, status code, code in the message, words of the message.
    [
      { prefixShadowed: { code: "prefix_shadowed" }, lastErrorType: "network_error" },
      "prefix_shadowed",
    ],
    [{ lastErrorType: "network_error", errorCode: 503 }, messages.errorTypeNetworkError],
    [{ errorCode: 429, lastError: "[401]: refused" }, "429"],
    [{ lastError: "[503]: runtime not installed" }, "503"],
    [{ lastError: "Runtime: invalid API key" }, messages.errorTypeRuntime],
  ];
  for (const [connection, tag] of cases) {
    assert.equal(getConnectionErrorTag(connection, t), tag, JSON.stringify(connection));
  }
});

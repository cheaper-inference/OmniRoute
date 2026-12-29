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
    [{ prefixShadowed: { code: "prefix_shadowed" } }, "prefix_shadowed"],
    [{ lastErrorType: "runtime_error" }, messages.errorTypeRuntime],
    [{ lastErrorType: "upstream_auth_error" }, messages.errorTypeUpstreamAuth],
    [{ lastErrorType: "upstream_rate_limited" }, messages.errorTypeRateLimited],
    [{ lastErrorType: "upstream_unavailable" }, messages.errorTypeUpstreamUnavailable],
    [{ lastErrorType: "network_error" }, messages.errorTypeNetworkError],
    [{ lastErrorType: "project_route_error", errorCode: 403 }, "403"],
    [{ lastError: "[401]: refused" }, messages.errorTypeUpstreamAuth],
    [{ lastError: "[503]: down" }, "503"],
    [{ lastError: "Runtime not installed" }, messages.errorTypeRuntime],
    [{ lastError: "Invalid API key" }, messages.errorTypeUpstreamAuth],
    [{ lastError: "something else" }, "ERR"],
  ];
  for (const [connection, tag] of cases) {
    assert.equal(getConnectionErrorTag(connection, t), tag, JSON.stringify(connection));
  }
});

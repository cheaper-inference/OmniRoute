/**
 * Codex rate-limit UI headers. The Codex client reads `x-codex-<limit>-limit-name`,
 * `x-codex-promo-message`, `x-codex-active-limit` and `x-codex-rate-limit-reached-type` next to the
 * used-percent and reset headers. They are account quota headers like the others: they win the
 * forwarding budget over filler headers, and a foreign combo account's values are not forwarded.
 */
import assert from "node:assert/strict";
import { test } from "node:test";

import {
  MAX_FORWARDED_UPSTREAM_RESPONSE_HEADER_BYTES,
  buildStreamingResponseHeaders,
  isCodexAccountQuotaHeader,
  type StreamingResponseHeadersMeta,
} from "../../open-sse/handlers/chatCore/responseHeaders.ts";

const NEW_HEADERS: Record<string, string> = {
  "x-codex-other-limit-name": "GPT-5-Codex-Spark",
  "x-codex-promo-message": "Limits are doubled this week",
  "x-codex-active-limit": "codex_other",
  "x-codex-rate-limit-reached-type": "workspace_member_usage_limit_reached",
};

const BASE_HEADERS: Record<string, string> = {
  "x-request-id": "req-codex-limit-ui",
  "x-codex-primary-used-percent": "41",
  "x-codex-primary-reset-after-seconds": "120",
  "x-codex-plan-type": "team",
};

const wireBytes = (name: string, value: string) =>
  new TextEncoder().encode(`${name}: ${value}\r\n`).byteLength;

function get(headers: Record<string, string>, name: string): string | undefined {
  return Object.entries(headers).find(([key]) => key.toLowerCase() === name)?.[1];
}

/**
 * The request id, the used-percent family and `x-codex-rate-limit-reached-type` (priority 0 and 2
 * today) fill the budget up to `S2`. One filler header (priority 3, sorts before `x-codex-*`) is
 * sized to fit exactly beside them. The other three new headers fit only when they rank above the
 * filler, that is, when they count as Codex quota headers.
 */
function upstream(): Headers {
  const headers = new Headers({ ...BASE_HEADERS });
  headers.set("x-codex-rate-limit-reached-type", NEW_HEADERS["x-codex-rate-limit-reached-type"]);
  let used = 0;
  headers.forEach((value, name) => {
    used += wireBytes(name, value);
  });
  const fillerOverhead = wireBytes("x-a-filler", "");
  headers.set(
    "x-a-filler",
    "f".repeat(MAX_FORWARDED_UPSTREAM_RESPONSE_HEADER_BYTES - used - fillerOverhead)
  );
  for (const [name, value] of Object.entries(NEW_HEADERS)) headers.set(name, value);
  return headers;
}

test("the four Codex limit-UI headers count as account quota headers", () => {
  for (const name of Object.keys(NEW_HEADERS))
    assert.equal(isCodexAccountQuotaHeader(name), true, name);
  assert.equal(isCodexAccountQuotaHeader("x-codex-turn-state"), false);
  assert.equal(isCodexAccountQuotaHeader("x-request-id"), false);
});

test("the direct path forwards the four limit-UI headers ahead of filler headers", () => {
  const out = buildStreamingResponseHeaders(upstream(), {
    isCombo: false,
  } satisfies StreamingResponseHeadersMeta);
  for (const [name, value] of Object.entries(NEW_HEADERS))
    assert.equal(get(out, name), value, name);
  assert.equal(get(out, "x-codex-primary-used-percent"), "41");
  assert.equal(get(out, "x-a-filler"), undefined, "the filler header loses the budget");
});

test("a foreign combo account's limit-UI headers are not forwarded", () => {
  const out = buildStreamingResponseHeaders(upstream(), {
    isCombo: true,
    requestedConnectionId: "conn-mine",
    selectedConnectionId: "conn-other-user",
  } satisfies StreamingResponseHeadersMeta);
  for (const name of Object.keys(NEW_HEADERS)) assert.equal(get(out, name), undefined, name);
  assert.equal(get(out, "x-request-id"), "req-codex-limit-ui");
});

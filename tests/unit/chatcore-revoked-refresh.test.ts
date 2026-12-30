// Contract of createRevokedRefreshDeactivator, extracted from handleChatCore. The end-to-end path
// (a real 401 and a rejected refresh) stays covered by codex-revoked-refresh-deactivates.test.ts;
// this file locks each guard and the order of the side effects.
import test from "node:test";
import assert from "node:assert/strict";

const { createRevokedRefreshDeactivator } =
  await import("../../open-sse/handlers/chatCore/revokedRefresh.ts");

type Deps = Parameters<typeof createRevokedRefreshDeactivator>[0];

const REVOKED = { error: "unrecoverable_refresh_error", code: "refresh_token_invalidated" };
const CONNECTION_ID = "connection-0001";

function setup(overrides: Partial<Deps> = {}) {
  const events: unknown[][] = [];
  const deactivate = createRevokedRefreshDeactivator({
    provider: "codex",
    log: { warn: (...args: unknown[]) => events.push(["warn", ...args]) },
    readLatestRefreshToken: async (id) => {
      events.push(["read", id]);
      return "token-presented";
    },
    shouldIsolateProbeFailures: async () => false,
    writeTerminalStatus: (async (...args: unknown[]) => {
      events.push(["write", ...args]);
    }) as unknown as Deps["writeTerminalStatus"],
    onCredentialRefreshRejected: (code) => events.push(["rejected", code]),
    ...overrides,
  });
  return { deactivate, events };
}

test("a revoked refresh token is reported, then parks the connection", async () => {
  const { deactivate, events } = setup();
  await deactivate(REVOKED, CONNECTION_ID, "token-presented");
  assert.deepEqual(events, [
    ["read", CONNECTION_ID],
    ["rejected", "refresh_token_invalidated"],
    [
      "write",
      CONNECTION_ID,
      {
        testStatus: "expired",
        isActive: false,
        lastError: "Refresh token rejected (refresh_token_invalidated); re-authentication required",
        lastErrorType: "unauthorized",
        errorCode: "401",
      },
      "production",
      { stage: "request", status: 401, code: "refresh_token_invalidated" },
    ],
    [
      "warn",
      "TOKEN",
      "CODEX | refresh token rejected (refresh_token_invalidated) — connection connecti deactivated, re-authentication required",
    ],
  ]);
});

test("a rejection without a code uses the generic one", async () => {
  const { deactivate, events } = setup();
  await deactivate({ error: "unrecoverable_refresh_error" }, CONNECTION_ID, "token-presented");
  assert.deepEqual(events[1], ["rejected", "unrecoverable_refresh_error"]);
});

for (const [name, overrides, result, connectionId] of [
  ["another provider", { provider: "claude" }, REVOKED, CONNECTION_ID],
  ["no connection id", {}, REVOKED, ""],
  ["a recoverable result", {}, null, CONNECTION_ID],
  ["no refresh needed", {}, { error: "no_refresh_needed" }, CONNECTION_ID],
  ["an isolated probe", { shouldIsolateProbeFailures: async () => true }, REVOKED, CONNECTION_ID],
] as [string, Partial<Deps>, unknown, string][]) {
  test(`${name} leaves the connection alone`, async () => {
    const { deactivate, events } = setup(overrides);
    await deactivate(result, connectionId, "token-presented");
    assert.deepEqual(events, []);
  });
}

test("a token rotated in the meantime keeps the connection active", async () => {
  const { deactivate, events } = setup({ readLatestRefreshToken: async () => "token-newer" });
  await deactivate(REVOKED, CONNECTION_ID, "token-presented");
  assert.deepEqual(events, []);
});

test("a failed write is logged and never thrown", async () => {
  const { deactivate, events } = setup({
    writeTerminalStatus: (async () => {
      throw new Error("disk full");
    }) as unknown as Deps["writeTerminalStatus"],
    onCredentialRefreshRejected: undefined,
  });
  await deactivate(REVOKED, CONNECTION_ID, "token-presented");
  assert.deepEqual(events.at(-1), [
    "warn",
    "TOKEN",
    "Revoked-refresh deactivation failed (non-fatal): Error: disk full",
  ]);
});

// A Cursor connection takes a newer token from this host only when it belongs to the same account.
import test from "node:test";
import assert from "node:assert/strict";
import { renewCursorConnection } from "../../src/lib/cursor/renewal.ts";

const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");
const token = (sub: string, serial = 1) =>
  `${encode({ alg: "none" })}.${encode({ sub, serial })}.sig`;

/** The logins found on this host; nothing real is read. */
function host(ide: string | null, agent: string | null = null) {
  const found = (accessToken: string | null) => async () =>
    (accessToken ? { found: true, accessToken } : { found: false }) as never;
  return {
    tryIdeAuth: found(ide),
    tryAgentAuth: found(agent),
    checkCursorAgentAvailability: async () => ({ available: false, binaryPath: null }),
  };
}

const connection = (accountId?: string) => ({ accessToken: token("user-b"), accountId });

test("a login of another account on this host is not taken", async () => {
  const other = token("user-a");
  assert.deepEqual(await renewCursorConnection(connection("user-b"), host(other, other)), {
    status: "unchanged",
  });
});

test("without a stored account id, the account of the current token decides", async () => {
  assert.deepEqual(await renewCursorConnection(connection(), host(token("user-a"))), {
    status: "unchanged",
  });
});

test("a newer token of the same account is taken", async () => {
  const newer = token("user-b", 2);
  const result = await renewCursorConnection(connection("user-b"), host(newer));
  assert.equal(result.status === "renewed" && result.accessToken, newer);
});

test("the agent login is used when the IDE login belongs to another account", async () => {
  const newer = token("user-b", 2);
  const result = await renewCursorConnection(connection("user-b"), host(token("user-a"), newer));
  assert.deepEqual(result, { status: "renewed", accessToken: newer, source: "cursor-agent" });
});

test("a connection whose account is not known works as before", async () => {
  const result = await renewCursorConnection({ accessToken: "old-token" }, host("new-token"));
  assert.equal(result.status === "renewed" && result.accessToken, "new-token");
});

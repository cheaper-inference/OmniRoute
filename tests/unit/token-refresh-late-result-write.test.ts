/**
 * A refresh that settles after the rotation-lane timeout is saved late. It must
 * never overwrite tokens that a newer refresh (or a new sign-in) saved in the
 * meantime: the late write compares the stored refresh token with the one it
 * presented, inside the write transaction, and skips the write when it changed.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-late-refresh-write-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const { getAccessToken } = await import("../../open-sse/services/tokenRefresh.ts");
const { setRefreshLaneMaxMsForTest } = await import("../../open-sse/services/refreshSerializer.ts");

const silentLog = { info() {}, warn() {}, error() {} };
const LANE_MS = 75;

test.after(() => {
  setRefreshLaneMaxMsForTest(null);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true });
});

const lateTokenResponse = () =>
  new Response(
    JSON.stringify({
      access_token: "access-late",
      refresh_token: "refresh-late",
      expires_in: 3600,
    }),
    { status: 200, headers: { "content-type": "application/json" } }
  );

async function createClaudeConnection(name: string, refreshToken: string) {
  const connection = await providersDb.createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name,
    accessToken: "access-old",
    refreshToken,
    isActive: true,
  });
  return (connection as { id: string }).id;
}

/**
 * Each case presents its own refresh token: the in-memory rotation map would
 * otherwise answer a repeated token without calling the upstream.
 *
 * Starts a refresh whose upstream answer arrives after the lane timeout, runs
 * `between` while it is pending, then releases the answer and waits for the
 * late write to settle. The write callback saves the tokens with no option of
 * its own, like any caller that persists refreshed credentials.
 */
async function runLateRefresh(
  connectionId: string,
  refreshToken: string,
  between: () => Promise<void>,
  afterTokens: () => Promise<unknown> = async () => {}
) {
  setRefreshLaneMaxMsForTest(LANE_MS);
  const previousSpacing = process.env.CODEX_REFRESH_SPACING_MS;
  process.env.CODEX_REFRESH_SPACING_MS = "0";
  const realFetch = globalThis.fetch;
  let releaseAnswer!: () => void;
  const answered = new Promise<void>((resolve) => (releaseAnswer = resolve));
  globalThis.fetch = (async () => {
    await answered;
    return lateTokenResponse();
  }) as typeof fetch;
  let writeSettled = false;
  try {
    const result = await getAccessToken(
      "claude",
      { connectionId, accessToken: "access-old", refreshToken },
      silentLog,
      null,
      async (tokens: { accessToken?: string; refreshToken?: string }) => {
        try {
          await providersDb.updateProviderConnection(connectionId, {
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
          });
          await afterTokens();
        } finally {
          writeSettled = true;
        }
      }
    );
    assert.equal(result, null, "the caller that timed out still sees a refresh failure");
    await between();
    releaseAnswer();
    for (let attempt = 0; attempt < 400 && !writeSettled; attempt++) {
      await new Promise((resolve) => setTimeout(resolve, 5));
    }
    assert.equal(writeSettled, true, "the late refresh result reaches the write callback");
  } finally {
    globalThis.fetch = realFetch;
    setRefreshLaneMaxMsForTest(null);
    if (previousSpacing === undefined) delete process.env.CODEX_REFRESH_SPACING_MS;
    else process.env.CODEX_REFRESH_SPACING_MS = previousSpacing;
  }
}

test("a late refresh never overwrites newer tokens", async () => {
  const connectionId = await createClaudeConnection("Late refresh after a newer one", "refresh-a");

  await runLateRefresh(connectionId, "refresh-a", async () => {
    await providersDb.updateProviderConnection(connectionId, {
      accessToken: "access-newer",
      refreshToken: "refresh-newer",
    });
  });

  const stored = await providersDb.getProviderConnectionById(connectionId);
  assert.equal(stored?.accessToken, "access-newer");
  assert.equal(stored?.refreshToken, "refresh-newer");
});

test("a late refresh with no newer tokens saved in between is still saved", async () => {
  const connectionId = await createClaudeConnection("Late refresh alone", "refresh-b");

  await runLateRefresh(connectionId, "refresh-b", async () => {});

  const stored = await providersDb.getProviderConnectionById(connectionId);
  assert.equal(stored?.accessToken, "access-late");
  assert.equal(stored?.refreshToken, "refresh-late");
});

test("a late refresh keeps every write of its own result after it saves the new tokens", async () => {
  const connectionId = await createClaudeConnection(
    "Late refresh with a second write",
    "refresh-c"
  );

  // The same callback saves the rotated tokens, then one more field, as the
  // manual refresh route does for the ChatGPT id token.
  await runLateRefresh(
    connectionId,
    "refresh-c",
    async () => {},
    () => providersDb.updateProviderConnection(connectionId, { idToken: "id-after-rotation" })
  );

  const stored = await providersDb.getProviderConnectionById(connectionId);
  assert.equal(stored?.refreshToken, "refresh-late");
  assert.equal(stored?.idToken, "id-after-rotation");
});

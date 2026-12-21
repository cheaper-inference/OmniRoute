import { test } from "node:test";
import assert from "node:assert/strict";

import {
  MuseSparkWebExecutor,
  __fetchFreshAccessTokenForTesting,
  __resetMuseSparkConversationCacheForTesting,
  __resetMuseSparkTokenCacheForTesting,
  __setMuseSparkBrowserPoolForTesting,
  __setMuseSparkWebSocketForTesting,
} from "../../open-sse/executors/muse-spark-web.ts";

// Heisenberg is the plain-fetch GraphQL call that refreshes the ecto_1_sess cookie before the
// browser is used to read the WebSocket access token.

function installPool() {
  const acquires: string[] = [];
  __setMuseSparkBrowserPoolForTesting({
    acquire: async (key: string) => {
      acquires.push(key);
      return { id: key } as never;
    },
    openPage: async () =>
      ({
        goto: async () => {},
        content: async () => "<html>no token</html>",
        close: async () => {},
      }) as never,
  });
  return acquires;
}

async function withHeisenbergStatus<T>(status: number, fn: () => Promise<T>): Promise<T> {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async () => new Response("{}", { status })) as typeof fetch;
  try {
    return await fn();
  } finally {
    globalThis.fetch = originalFetch;
    __setMuseSparkBrowserPoolForTesting(undefined);
    __resetMuseSparkTokenCacheForTesting();
  }
}

test("fetchFreshAccessToken: a Heisenberg 401 fails with status 401 and never opens the browser", async () => {
  __resetMuseSparkTokenCacheForTesting();
  const acquires = installPool();
  await withHeisenbergStatus(401, async () => {
    const result = await __fetchFreshAccessTokenForTesting("ecto_1_sess=EXPIRED");
    assert.equal(result.ok, false);
    assert.equal((result as { status?: number }).status, 401);
    assert.equal(acquires.length, 0, "no browser launch for an expired session");
  });
});

test("fetchFreshAccessToken: a Heisenberg 500 still falls through to the browser", async () => {
  __resetMuseSparkTokenCacheForTesting();
  const acquires = installPool();
  await withHeisenbergStatus(500, async () => {
    const result = await __fetchFreshAccessTokenForTesting("ecto_1_sess=FLAKY");
    assert.equal(result.ok, false);
    assert.equal((result as { status?: number }).status, undefined);
    assert.equal(acquires.length, 1, "a server error is not proof the session is dead");
  });
});

test("muse-spark-web: an expired cookie-only session answers HTTP 401, not 400", async () => {
  __resetMuseSparkConversationCacheForTesting();
  __resetMuseSparkTokenCacheForTesting();
  const acquires = installPool();
  class NeverOpenedWs {
    send() {}
    close() {}
  }
  const restoreWs = __setMuseSparkWebSocketForTesting(NeverOpenedWs as never);
  try {
    await withHeisenbergStatus(401, async () => {
      // Cookie only, no ecto1 token: the real production dispatch, no test override.
      const result = await new MuseSparkWebExecutor().execute({
        model: "muse-spark-thinking",
        body: { messages: [{ role: "user", content: "hi" }] },
        stream: false,
        credentials: { apiKey: "ecto_1_sess=EXPIRED", connectionId: "conn-heisenberg-401" },
        signal: null,
        log: null,
      } as never);
      const body = await result.response.json();
      assert.equal(result.response.status, 401, JSON.stringify(body).slice(0, 200));
      assert.equal(acquires.length, 0);
    });
  } finally {
    restoreWs();
  }
});

test("muse-spark-web: a cookie-only request with a failed browser read stays HTTP 400", async () => {
  __resetMuseSparkConversationCacheForTesting();
  __resetMuseSparkTokenCacheForTesting();
  installPool();
  const restoreWs = __setMuseSparkWebSocketForTesting(class {} as never);
  try {
    await withHeisenbergStatus(200, async () => {
      const result = await new MuseSparkWebExecutor().execute({
        model: "muse-spark-thinking",
        body: { messages: [{ role: "user", content: "hi" }] },
        stream: false,
        credentials: { apiKey: "ecto_1_sess=LIVE", connectionId: "conn-heisenberg-200" },
        signal: null,
        log: null,
      } as never);
      assert.equal(result.response.status, 400);
    });
  } finally {
    restoreWs();
  }
});

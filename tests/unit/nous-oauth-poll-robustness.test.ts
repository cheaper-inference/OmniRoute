import test from "node:test";
import assert from "node:assert/strict";
import { nous } from "../../src/lib/oauth/providers/nous.ts";

function mockFetch(handler: () => Promise<Response> | Response) {
  const original = globalThis.fetch;
  globalThis.fetch = (async () => handler()) as typeof fetch;
  return () => {
    globalThis.fetch = original;
  };
}

test("nous poll: an HTML 503 keeps polling instead of failing", async () => {
  const restore = mockFetch(
    () =>
      new Response("<html><body>bad gateway</body></html>", {
        status: 503,
        headers: { "content-type": "text/html" },
      })
  );
  try {
    const result = await nous.pollToken(nous.config, "dc");
    assert.equal(result.ok, false);
    assert.equal((result.data as { error?: string }).error, "authorization_pending");
  } finally {
    restore();
  }
});

test("nous poll: an empty 429 keeps polling", async () => {
  const restore = mockFetch(() => new Response("", { status: 429 }));
  try {
    const result = await nous.pollToken(nous.config, "dc");
    assert.equal(result.ok, false);
    assert.equal((result.data as { error?: string }).error, "authorization_pending");
  } finally {
    restore();
  }
});

test("nous poll: an explicit invalid_grant is terminal", async () => {
  const restore = mockFetch(
    () =>
      new Response(
        JSON.stringify({ error: "invalid_grant", error_description: "Invalid device code" }),
        {
          status: 400,
          headers: { "content-type": "application/json" },
        }
      )
  );
  try {
    const result = await nous.pollToken(nous.config, "dc");
    assert.equal(result.ok, false);
    assert.equal((result.data as { error?: string }).error, "expired_token");
  } finally {
    restore();
  }
});

test("nous poll: a body-read transport failure returns pending", async () => {
  const fake = {
    ok: false,
    status: 500,
    text: async () => {
      throw new Error("socket closed after headers");
    },
  } as unknown as Response;
  const restore = mockFetch(() => fake);
  try {
    const result = await nous.pollToken(nous.config, "dc");
    assert.equal(result.ok, false);
    assert.equal((result.data as { error?: string }).error, "authorization_pending");
  } finally {
    restore();
  }
});

test("nous poll: a 503 whose body is JSON null keeps polling", async () => {
  // JSON.parse("null") succeeds, so without an envelope check the caller reads
  // `error` off null and throws instead of treating the 503 as transient.
  const restore = mockFetch(
    () => new Response("null", { status: 503, headers: { "content-type": "application/json" } })
  );
  try {
    const result = await nous.pollToken(nous.config, "dc");
    assert.equal(result.ok, false);
    assert.equal((result.data as { error?: string }).error, "authorization_pending");
  } finally {
    restore();
  }
});

test("nous poll: a 200 whose body is JSON null is not a token", async () => {
  const restore = mockFetch(
    () => new Response("null", { status: 200, headers: { "content-type": "application/json" } })
  );
  try {
    const result = await nous.pollToken(nous.config, "dc");
    assert.equal(result.ok, false);
    assert.equal(
      (result.data as { error?: string }).error,
      "invalid_response",
      "a null envelope must be reported, not read through"
    );
  } finally {
    restore();
  }
});

test("nous poll: an array envelope is rejected like any other non-object", async () => {
  const restore = mockFetch(
    () => new Response("[]", { status: 429, headers: { "content-type": "application/json" } })
  );
  try {
    const result = await nous.pollToken(nous.config, "dc");
    assert.equal(result.ok, false);
    assert.equal((result.data as { error?: string }).error, "authorization_pending");
  } finally {
    restore();
  }
});

test("nous poll: every request carries a timeout signal", async () => {
  const original = globalThis.fetch;
  let signal: AbortSignal | null | undefined;
  globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
    signal = init?.signal;
    return new Response(JSON.stringify({ error: "authorization_pending" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  try {
    const result = await nous.pollToken(nous.config, "dc");
    assert.equal(result.ok, false);
    assert.equal((result.data as { error?: string }).error, "authorization_pending");
  } finally {
    globalThis.fetch = original;
  }
  assert.ok(signal instanceof AbortSignal, "pollToken must pass an AbortSignal to fetch");
  assert.equal(signal?.aborted, false, "the signal must still be live when the request starts");
});

test("nous poll: a timed-out attempt keeps polling", async () => {
  const restore = mockFetch(() => {
    throw Object.assign(new Error("The operation was aborted due to timeout"), {
      name: "TimeoutError",
    });
  });
  try {
    const result = await nous.pollToken(nous.config, "dc");
    assert.equal(result.ok, false);
    assert.equal(
      (result.data as { error?: string }).error,
      "authorization_pending",
      "a timeout is transient — the device ticket must survive it"
    );
  } finally {
    restore();
  }
});

/**
 * zedAuth.ts plain bugs:
 *  - zedLlmFetch retried (and dropped the first response) on ANY status that carried an
 *    expired/outdated-token header, including a 200 whose body is the real answer. That
 *    sent the same completion twice.
 *  - parseZedCallbackPayload("null") threw a TypeError instead of the validation message.
 */
import test from "node:test";
import assert from "node:assert/strict";

import {
  clearZedCaches,
  parseZedCallbackPayload,
  zedLlmFetch,
  ZED_HEADERS,
  type ZedCredentials,
} from "../../open-sse/shared/zedAuth.ts";
import { zedHosted } from "../../src/lib/oauth/providers/zed-hosted.ts";

const credentials: ZedCredentials = {
  accessToken: "zed-test-access-token-0000",
  providerSpecificData: { userId: "u1", organizationId: "org1" },
};

type Completion = () => Response;

/** Run `fn` with a fetch mock: llm_tokens answers 200, /completions answers from `next()`. */
async function withMockedZed(
  next: Completion,
  fn: (calls: string[]) => Promise<void>
): Promise<void> {
  const original = globalThis.fetch;
  const calls: string[] = [];
  clearZedCaches();
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    calls.push(`${init?.method || "GET"} ${new URL(url).pathname}`);
    if (url.endsWith("/client/llm_tokens")) {
      return new Response(JSON.stringify({ token: `llm-${calls.length}` }), { status: 200 });
    }
    if (url.endsWith("/completions")) return next();
    return new Response("{}", { status: 500 });
  }) as typeof fetch;
  try {
    await fn(calls);
  } finally {
    globalThis.fetch = original;
    clearZedCaches();
  }
}

const completionCalls = (calls: string[]) => calls.filter((c) => c === "POST /completions").length;
const call = () => zedLlmFetch(credentials, "/completions", { fetchOptions: { method: "POST" } });

for (const header of [ZED_HEADERS.expiredToken, ZED_HEADERS.outdatedToken]) {
  test(`a 200 that carries ${header} is returned as is, with no second request`, async () => {
    await withMockedZed(
      () => new Response("answer", { status: 200, headers: { [header]: "true" } }),
      async (calls) => {
        const res = await call();
        assert.equal(res.status, 200);
        assert.equal(await res.text(), "answer");
        assert.equal(completionCalls(calls), 1, `calls=${JSON.stringify(calls)}`);
      }
    );
  });
}

test("a 401 refreshes the LLM token and retries once, and the first body is cancelled", async () => {
  let cancelled = false;
  let n = 0;
  await withMockedZed(
    () => {
      n += 1;
      if (n > 1) return new Response("second", { status: 200 });
      const body = new ReadableStream({
        pull(controller) {
          controller.enqueue(new TextEncoder().encode("first"));
        },
        cancel() {
          cancelled = true;
        },
      });
      return new Response(body, { status: 401 });
    },
    async (calls) => {
      const res = await call();
      assert.equal(await res.text(), "second");
      assert.equal(completionCalls(calls), 2);
      assert.equal(calls.filter((c) => c === "POST /client/llm_tokens").length, 2);
      assert.equal(cancelled, true, "the first response body must be cancelled before the retry");
    }
  );
});

test("an error status that carries the expired-token header is retried once", async () => {
  let n = 0;
  await withMockedZed(
    () =>
      n++ === 0
        ? new Response("expired", { status: 403, headers: { [ZED_HEADERS.expiredToken]: "true" } })
        : new Response("fresh", { status: 200 }),
    async (calls) => {
      const res = await call();
      assert.equal(await res.text(), "fresh");
      assert.equal(completionCalls(calls), 2);
    }
  );
});

test("an error status without the token headers is not retried", async () => {
  await withMockedZed(
    () => new Response("down", { status: 500 }),
    async (calls) => {
      const res = await call();
      assert.equal(res.status, 500);
      assert.equal(completionCalls(calls), 1);
    }
  );
});

test("the retry happens only once even if the second answer is also a 401", async () => {
  await withMockedZed(
    () => new Response("no", { status: 401 }),
    async (calls) => {
      const res = await call();
      assert.equal(res.status, 401);
      assert.equal(completionCalls(calls), 2);
    }
  );
});

const VALIDATION = /Zed callback must include user_id and access_token/;

test("parseZedCallbackPayload: pasted `null` gives the validation message, not a TypeError", () => {
  assert.throws(() => parseZedCallbackPayload("null"), VALIDATION);
  assert.throws(() => parseZedCallbackPayload("  null  "), VALIDATION);
});

test("parseZedCallbackPayload: other JSON values that are not an object keep the validation message", () => {
  for (const text of ["true", "1", '"x"', "[]", "{}"]) {
    assert.throws(() => parseZedCallbackPayload(text), VALIDATION, text);
  }
});

test("parseZedCallbackPayload: JSON objects and callback URLs still parse", () => {
  assert.deepEqual(parseZedCallbackPayload('{"user_id":"u1","access_token":"abc"}'), {
    userId: "u1",
    encryptedAccessToken: "abc",
  });
  assert.deepEqual(parseZedCallbackPayload("http://127.0.0.1:58443/?user_id=u2&access_token=xyz"), {
    userId: "u2",
    encryptedAccessToken: "xyz",
  });
});

test("the sign-in exchange route entry reports `null` with the validation message", async () => {
  await assert.rejects(
    () => zedHosted.exchangeToken(zedHosted.config, "null", "http://127.0.0.1:58443/", "unused"),
    (error: Error) => error.name === "Error" && VALIDATION.test(error.message)
  );
});

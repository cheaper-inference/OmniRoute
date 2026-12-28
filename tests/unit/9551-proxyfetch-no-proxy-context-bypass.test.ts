import test from "node:test";
import assert from "node:assert/strict";
import {
  runWithDirectFetchContext,
  runWithProxyContext,
  resolveProxyForRequest,
  proxyFetch,
} from "../../open-sse/utils/proxyFetch.ts";

async function withEnv(
  overrides: Record<string, string | undefined>,
  fn: () => unknown
): Promise<unknown> {
  const previous = new Map<string, string | undefined>();

  for (const [key, value] of Object.entries(overrides)) {
    previous.set(key, process.env[key]);
    if (value === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = value;
    }
  }

  try {
    return await fn();
  } finally {
    for (const [key, value] of previous.entries()) {
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
  }
}

test("[9551] BUG: context-proxy ignores NO_PROXY for non-local domains", async () => {
  await withEnv(
    {
      NO_PROXY: "ark.cn-beijing.volces.com",
      HTTP_PROXY: undefined,
    },
    async () => {
      await runWithProxyContext({ type: "http", host: "127.0.0.1", port: 7897 }, () => {
        const resolved = resolveProxyForRequest("https://ark.cn-beijing.volces.com/api/v3/models");
        assert.equal(resolved.source, "direct", "NO_PROXY should bypass context proxy");
      });
    }
  );
});

test("[9551] resolveProxyForRequest: context-proxy respects NO_PROXY=*", async () => {
  await withEnv(
    {
      NO_PROXY: "*",
      HTTP_PROXY: undefined,
    },
    async () => {
      await runWithProxyContext({ type: "http", host: "127.0.0.1", port: 7897 }, () => {
        const resolved = resolveProxyForRequest("https://api.openai.com/v1/chat/completions");
        assert.equal(resolved.source, "direct", "NO_PROXY=* should bypass context proxy");
      });
    }
  );
});

test("direct fetch context overrides an inherited proxy context", async () => {
  await runWithProxyContext({ type: "http", host: "127.0.0.1", port: 7897 }, () =>
    runWithDirectFetchContext(() => {
      const resolved = resolveProxyForRequest("https://api.commandcode.ai/alpha/generate");
      assert.equal(resolved.source, "direct");
      assert.equal(resolved.proxyUrl, null);
    })
  );
});

for (const [target, exclusion] of [
  ["https://api.openai.com/v1/images/edits", "api.openai.com"],
  ["https://chatgpt.com/backend-api/codex/images/edits", ".chatgpt.com"],
  ["https://apihub.agnes-ai.com/v1/images/generations", "*"],
  ["http://127.0.0.1/v1/images/edits", ""],
  ["http://192.168.1.10/v1/images/edits", ""],
  ["http://agnes-sidecar/v1/images/edits", ""],
] as const) {
  test(`required edit egress honors direct exclusions: ${target}`, async (t) => {
    await withEnv(
      {
        NO_PROXY: exclusion,
        no_proxy: undefined,
        OMNIROUTE_LOCAL_PROVIDER_NODE_HOSTS: "agnes-sidecar",
      },
      async () => {
        const transport = t.mock.fn(async () => new Response("direct"));
        const response = await runWithProxyContext(
          { type: "http", host: "127.0.0.1", port: 7897 },
          () => {
            assert.deepEqual(resolveProxyForRequest(target), { source: "direct", proxyUrl: null });
            if (exclusion !== "*") {
              assert.deepEqual(resolveProxyForRequest("https://example.com/v1/images/edits"), {
                source: "context",
                proxyUrl: "http://127.0.0.1:7897",
              });
            }
            return proxyFetch(
              target,
              { method: "POST", body: "synthetic" },
              {
                undiciFetch: transport,
                nativeFetch: transport,
              }
            );
          },
          { noFastFail: true, requireAssignedProxy: true }
        );
        assert.equal(await response.text(), "direct");
        assert.equal(transport.mock.callCount(), 1);
      }
    );
  });
}

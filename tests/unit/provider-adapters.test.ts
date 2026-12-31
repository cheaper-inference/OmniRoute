import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ProviderRouter,
  parseProviderConfig,
  publicProviderConfigs,
} from "../../open-sse/services/providerAdapters.ts";

describe("provider adapters", () => {
  it("parses YAML and redacts credentials", () => {
    const config = parseProviderConfig(
      "providers:\n  - id: cloud\n    kind: openai\n    baseUrl: https://api.openai.com/v1\n    model: gpt-4o\n    apiKey: secret"
    );
    assert.equal(config.providers.length, 1);
    assert.equal("apiKey" in publicProviderConfigs(config)[0], false);
  });

  it("selects the first configured provider by default and rejects unknown IDs", () => {
    const router = new ProviderRouter({
      providers: [
        { id: "z", kind: "local", baseUrl: "http://localhost", model: "first" },
        { id: "a", kind: "local", baseUrl: "http://localhost", model: "second" },
      ],
    });
    assert.equal(router.select().id, "z");
    assert.equal(router.select("").id, "z");
    assert.equal(router.select("a").id, "a");
    assert.throws(() => router.select("missing"), /Unknown provider: missing/);
    const empty = new ProviderRouter(parseProviderConfig("providers: []"));
    assert.throws(() => empty.select(), /No providers configured/);
  });

  it("rejects malformed configuration mappings and identifies the failing entry", () => {
    assert.throws(() => parseProviderConfig("[]"), /Provider config must be a mapping/);
    assert.throws(() => parseProviderConfig("providers: {}"), /requires a providers list/);
    for (const entry of ["null", "[]", "false"]) {
      assert.throws(
        () => parseProviderConfig(`providers: [${entry}]`),
        /Provider 0 must be a mapping/
      );
    }
    assert.throws(() => parseProviderConfig("providers: [{}]"), /Invalid provider 0/);
  });

  it("routes OpenAI, Anthropic, and local requests", async () => {
    const router = new ProviderRouter(
      parseProviderConfig(
        "providers:\n  - id: openai\n    kind: openai\n    baseUrl: https://api.openai.com/v1\n    model: gpt-4o\n    apiKey: oa-key\n  - id: claude\n    kind: anthropic\n    baseUrl: https://api.anthropic.com/v1\n    model: claude-sonnet\n    apiKey: an-key\n  - id: local\n    kind: local\n    baseUrl: http://localhost:11434/v1\n    model: llama3"
      )
    );
    const calls: Array<{ url: string; init: RequestInit }> = [];
    const fakeFetch: typeof fetch = async (url, init) => {
      assert.ok(init);
      calls.push({ url: String(url), init });
      return new Response("{}");
    };
    const request = { messages: [{ role: "user", content: "hi" }] };
    await router.complete(request, "openai", fakeFetch);
    await router.complete(request, "claude", fakeFetch);
    await router.complete(request, "local", fakeFetch);
    assert.equal(calls[0].url, "https://api.openai.com/v1/chat/completions");
    assert.equal(calls[1].url, "https://api.anthropic.com/v1/messages");
    assert.equal(new Headers(calls[1].init.headers).get("x-api-key"), "an-key");
    assert.equal(calls[2].url, "http://localhost:11434/v1/chat/completions");
  });
});

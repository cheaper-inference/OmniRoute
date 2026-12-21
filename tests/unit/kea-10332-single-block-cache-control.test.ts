import test from "node:test";
import assert from "node:assert/strict";
import {
  resolveConnectionCacheOverride,
  shouldPreserveCacheControl,
} from "../../open-sse/utils/cacheControlPolicy.ts";
import { translateRequest } from "../../open-sse/translator/index.ts";

// KEA-10332: a custom OpenAI-compatible connection whose operator opted into OpenAI-format
// cache_control passthrough lost the client's marker on a one-block turn (the last user turn
// of a Claude Code request): the lone text part collapsed into a plain string.
const PROVIDER = "openai-compatible-mylab";
const CLAUDE_CODE_UA = "claude-cli/2.1.300 (external, cli)";
const MARKER = { type: "ephemeral" };

function claudeBody() {
  return {
    model: "m1",
    max_tokens: 16,
    messages: [{ role: "user", content: [{ type: "text", text: "hi", cache_control: MARKER }] }],
  };
}

async function translateFor(providerSpecificData: Record<string, unknown> | undefined) {
  const connectionCacheOverride = resolveConnectionCacheOverride(providerSpecificData);
  const preserveCacheControl = shouldPreserveCacheControl({
    userAgent: CLAUDE_CODE_UA,
    isCombo: false,
    targetProvider: PROVIDER,
    targetFormat: "openai",
    targetModel: "m1",
    connectionCacheOverride,
  });
  const credentials = { apiKey: "k", ...(providerSpecificData ? { providerSpecificData } : {}) };
  const out = (await translateRequest(
    "claude",
    "openai",
    "m1",
    claudeBody(),
    true,
    credentials,
    PROVIDER,
    null,
    { preserveCacheControl }
  )) as { messages: Array<{ role: string; content: unknown }> };
  return out.messages;
}

test("custom provider with openai-format passthrough keeps the marker on a lone text part", async () => {
  const messages = await translateFor({
    cache: { supportsPromptCaching: true, cacheControlPassthrough: "openai-format" },
  });
  assert.deepEqual(messages, [
    { role: "user", content: [{ type: "text", text: "hi", cache_control: MARKER }] },
  ]);
});

test("custom provider without the cache override still sends plain text", async () => {
  const messages = await translateFor(undefined);
  assert.deepEqual(messages, [{ role: "user", content: "hi" }]);
});

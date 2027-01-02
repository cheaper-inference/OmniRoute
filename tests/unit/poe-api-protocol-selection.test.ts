import assert from "node:assert/strict";
import test from "node:test";

import {
  isPoeMessagesEligibleModel,
  resolvePoeUpstreamUrl,
} from "@omniroute/open-sse/config/providers/registry/poe/index.ts";

test("Poe protocol selection requires a distinct Claude component for Messages", () => {
  for (const model of ["Claude", "poe/Claude-Sonnet", "vendor.claude_opus"]) {
    assert.equal(isPoeMessagesEligibleModel(model), true, model);
  }
  for (const model of [null, undefined, "", "notclaude", "claudelike", "poe/claudette"]) {
    assert.equal(isPoeMessagesEligibleModel(model), false, String(model));
  }
});

test("Poe protocol defaults are independent when no base URL is configured", () => {
  const defaults = {
    defaultChatUrl: "https://chat.example.test/custom",
    responsesBaseUrl: "https://responses.example.test/custom",
    messagesUrl: "https://messages.example.test/custom",
  };
  for (const [protocol, path, expected] of [
    ["chat", "chat/completions", defaults.defaultChatUrl],
    ["responses", "responses", defaults.responsesBaseUrl],
    ["messages", "messages", defaults.messagesUrl],
  ] as const) {
    assert.equal(resolvePoeUpstreamUrl({ protocol }), `https://api.poe.com/v1/${path}`);
    assert.equal(resolvePoeUpstreamUrl({ protocol, ...defaults }), expected);
  }
});

test("Poe protocol changes replace stale endpoint suffixes and keep the configured prefix", () => {
  const root = "https://gateway.example.test/team/v1";
  for (const suffix of ["messages/", "responses"]) {
    assert.equal(
      resolvePoeUpstreamUrl({
        protocol: "chat",
        configuredBaseUrl: `${root}/${suffix}`,
        defaultChatUrl: "https://fallback.example.test/chat",
      }),
      `${root}/chat/completions`
    );
  }
});

import assert from "node:assert/strict";
import { after, test } from "node:test";

import {
  connectionUsageBlock,
  describeUsageBlock,
  isStreamingRequest,
} from "../../open-sse/services/emissary/usageCapability.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { emissaryHost, providerReportsUsage } from "../../src/lib/emissary/host.ts";

after(() => resetDbInstance());

const off = { id: "c1", providerSpecificData: { disableStreamOptions: true } };

function check(over: Partial<Parameters<typeof connectionUsageBlock>[0]>) {
  return connectionUsageBlock({
    host: emissaryHost,
    provider: "openai",
    modelStr: "openai/gpt-5.2",
    connection: off,
    streaming: true,
    ...over,
  });
}

test("providers without reliable counts", () => {
  for (const id of [
    "kiro",
    "amazon-q",
    "gitlab",
    "gitlab-duo",
    "nlpcloud",
    "replicate",
    "oneminai",
    "auggie",
    "devin-cli",
    "devin-cli-agentic",
    "cloudflare-playground",
    "duckduckgo-web",
    "grok-web",
    "claude-web",
    "notrack-web",
    "chatplayground",
    "maxai",
  ])
    assert.equal(providerReportsUsage(id), false, id);
  for (const id of [
    "anthropic",
    "openai",
    "openrouter",
    "gemini",
    "claude",
    "codex",
    "cursor",
    "syntx",
    "chatgpt-web-codex",
    "openai-compatible-x",
  ])
    assert.equal(providerReportsUsage(id), true, id);
  assert.equal(providerReportsUsage("nw"), false); // alias of notion-web
  assert.equal(providerReportsUsage("aq"), false); // alias of amazon-q
});

test("stream usage turned off", () => {
  assert.equal(check({}), "stream_usage_disabled");
  assert.equal(check({ streaming: false }), null);
  // not an OpenAI-format stream
  assert.equal(check({ provider: "anthropic", modelStr: "anthropic/claude-opus-5-5" }), null);
  assert.equal(check({ connection: { id: "c2", providerSpecificData: {} } }), null);
  assert.equal(check({ connection: null }), null);
});

test("usage option never sent for a responses-format model or connection", () => {
  assert.equal(check({ modelStr: "openai/gpt-6" }), null);
  assert.equal(check({ modelStr: "openai/gpt-5.2-pro" }), null);
  assert.equal(
    check({
      provider: "openai-compatible-responses-x",
      modelStr: "openai-compatible-responses-x/m",
    }),
    null
  );
});

test("a force-stream provider streams whatever the client asked", () => {
  // cline is declared forceStream and speaks the OpenAI format
  assert.equal(
    check({ provider: "cline", modelStr: "cline/some-model", streaming: false }),
    "stream_usage_disabled"
  );
});

test("a provider without counts is blocked with or without a connection", () => {
  for (const connection of [null, off])
    assert.equal(
      check({ provider: "kiro", modelStr: "kiro/m", connection, streaming: false }),
      "provider_has_no_counts"
    );
});

test("each reason says what to do", () => {
  assert.match(describeUsageBlock("stream_usage_disabled"), /set disableStreamOptions to false/);
  assert.match(describeUsageBlock("provider_has_no_counts"), /map a different model/);
});

test("streaming follows the client's body and headers", () => {
  assert.equal(isStreamingRequest({ stream: true }, null), true);
  assert.equal(isStreamingRequest({ stream: false }, { accept: "text/event-stream" }), false);
  assert.equal(isStreamingRequest({ streaming: true }, null), true);
  assert.equal(isStreamingRequest({ messages: [] }, { Accept: "text/event-stream" }), true);
  assert.equal(
    isStreamingRequest({ messages: [] }, new Headers({ accept: "text/event-stream" })),
    true
  );
  assert.equal(isStreamingRequest({ messages: [] }, { accept: "application/json" }), false);
  assert.equal(isStreamingRequest({ messages: [] }, undefined), false);
});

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
    sourceFormat: "openai",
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
    "devin",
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

test("a /v1/responses request to public OpenAI stays in Responses format", () => {
  const model = { modelStr: "openai/gpt-4.1" };
  assert.equal(check({ ...model, sourceFormat: "openai-responses" }), null);
  assert.equal(check({ ...model, sourceFormat: "openai" }), "stream_usage_disabled");
});

test("per-model overrides decide the wire format", () => {
  assert.equal(check({ formats: { apiFormat: "responses" } }), null);
  assert.equal(check({ formats: { targetFormat: "claude" } }), null);
  assert.equal(check({ formats: {} }), "stream_usage_disabled");
});

test("a Claude-format model on an OpenAI-format provider", () => {
  assert.equal(check({ provider: "github", modelStr: "github/claude-sonnet-5" }), null);
});

test("dothoosh's format depends on declared formats the pool doesn't have", () => {
  for (const provider of ["dothoosh", "dh"])
    assert.equal(check({ provider, modelStr: `${provider}/glm-5` }), null, provider);
});

test("native Responses passthrough", () => {
  const xai = { provider: "xai", modelStr: "xai/some-model" };
  assert.equal(check(xai), "stream_usage_disabled");
  assert.equal(check({ ...xai, sourceFormat: "openai-responses" }), null);
  // a node forced to Responses upstream forwards a Responses request as it is
  const node = {
    provider: "openai-compatible-x",
    modelStr: "openai-compatible-x/m",
    connection: {
      id: "c1",
      providerSpecificData: {
        disableStreamOptions: true,
        _omnirouteForceResponsesUpstream: true,
      },
    },
  };
  assert.equal(check(node), "stream_usage_disabled");
  assert.equal(check({ ...node, sourceFormat: "openai-responses" }), null);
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
  const streaming = (
    body: Record<string, unknown>,
    headers: Headers | Record<string, unknown> | null | undefined,
    sourceFormat: string | null = "openai"
  ) => isStreamingRequest(body, headers, sourceFormat);
  assert.equal(streaming({ stream: true }, null), true);
  assert.equal(streaming({ stream: false }, { accept: "text/event-stream" }), false);
  assert.equal(streaming({ streaming: true }, null), true);
  assert.equal(streaming({ messages: [] }, { Accept: "text/event-stream" }), true);
  assert.equal(streaming({ messages: [] }, new Headers({ accept: "text/event-stream" })), true);
  assert.equal(streaming({ messages: [] }, { accept: "application/json" }), false);
  assert.equal(streaming({ messages: [] }, undefined), false);
});

test("the given source format wins over the body's shape", () => {
  const body = { max_tokens: 10, messages: [{ role: "user", content: "hi" }] };
  const headers = { accept: "application/json, text/event-stream" };
  assert.equal(isStreamingRequest(body, headers, "openai"), false);
  assert.equal(isStreamingRequest(body, headers, "claude"), true);
  assert.equal(isStreamingRequest(body, headers, null), true); // detected as Claude
});

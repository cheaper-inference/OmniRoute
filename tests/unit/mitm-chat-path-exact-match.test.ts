import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const routing = require("../../src/mitm/_internal/standaloneRouting.cjs");

const here = path.dirname(url.fileURLToPath(import.meta.url));
const serverSource = fs.readFileSync(path.resolve(here, "../../src/mitm/server.cjs"), "utf-8");

const MESSAGES_AGENTS = ["claude-code", "kiro"];

test("the Messages agents treat /v1/messages as a chat request, with or without a query", () => {
  for (const agent of MESSAGES_AGENTS) {
    const config = routing.getAgentRouteConfig(agent);
    assert.equal(routing.isChatUrl(config, "/v1/messages"), true, `${agent} /v1/messages`);
    assert.equal(routing.isChatUrl(config, "/v1/messages?beta=true"), true, `${agent} ?beta=true`);
    assert.equal(routing.isChatUrl(config, "/v1/messages?a=/v1/models"), true, `${agent} query`);
  }
});

test("count_tokens and batches under /v1/messages are not chat requests and pass through", () => {
  for (const agent of MESSAGES_AGENTS) {
    const config = routing.getAgentRouteConfig(agent);
    for (const target of [
      "/v1/messages/count_tokens",
      "/v1/messages/count_tokens?beta=true",
      "/v1/messages/batches",
      "/v1/messages/batches?limit=5",
      "/v1/messages/batches/msgbatch_01/results",
      "/v1/messages/batches/msgbatch_01/cancel",
    ]) {
      assert.equal(routing.isChatUrl(config, target), false, `${agent} ${target}`);
    }
  }
});

test("a path that only contains /v1/messages is not a chat request", () => {
  const config = routing.getAgentRouteConfig("claude-code");
  for (const target of ["/v1/messagesX", "/x/v1/messages", "/v1/models?next=/v1/messages", "/"]) {
    assert.equal(routing.isChatUrl(config, target), false, target);
  }
});

test("Copilot, Codex and Open Code match whole paths too", () => {
  const cases: Array<[string, string, string]> = [
    ["copilot", "/responses", "/responses/input_tokens"],
    ["ghe-copilot", "/chat/completions", "/chat/completionsX"],
    ["codex", "/backend-api/codex/responses", "/backend-api/codex/responses/compact"],
    ["open-code", "/zen/v1/messages", "/zen/v1/messages/count_tokens"],
  ];
  for (const [agent, chatPath, otherPath] of cases) {
    const config = routing.getAgentRouteConfig(agent);
    assert.equal(routing.isChatUrl(config, `${chatPath}?a=1`), true, `${agent} ${chatPath}`);
    assert.equal(routing.isChatUrl(config, otherPath), false, `${agent} ${otherPath}`);
  }
});

test("the Gemini-style patterns still match as a part of the path", () => {
  // antigravity, and every agent id without its own entry, keep their ':generateContent' suffixes.
  for (const agent of ["antigravity", "unknown"]) {
    const config = routing.getAgentRouteConfig(agent);
    assert.equal(
      routing.isChatUrl(config, "/v1internal:generateContent"),
      true,
      `${agent} generateContent`
    );
    assert.equal(
      routing.isChatUrl(config, "/v1beta/models/gemini-pro:streamGenerateContent?alt=sse"),
      true,
      `${agent} streamGenerateContent`
    );
    assert.equal(routing.isChatUrl(config, "/v1/messages"), false, `${agent} /v1/messages`);
    assert.equal(routing.isChatUrl(config, "/v1/models"), false, `${agent} /v1/models`);
  }
});

test("the route config keeps its public patterns", () => {
  assert.deepEqual(routing.getAgentRouteConfig("claude-code").chatUrlPatterns, ["/v1/messages"]);
  assert.deepEqual(routing.getAgentRouteConfig("kiro").chatUrlPatterns, ["/v1/messages"]);
});

test("server.cjs decides chat requests with the shared helper, not a substring test", () => {
  assert.match(serverSource, /standaloneRoutingShim\.isChatUrl\(routeConfig, req\.url\)/);
  assert.doesNotMatch(serverSource, /chatUrlPatterns\.some\(/);
  assert.doesNotMatch(serverSource, /req\.url\.includes\(/);
});

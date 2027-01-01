import assert from "node:assert/strict";
import test from "node:test";
import { GheCopilotExecutor } from "../../open-sse/executors/ghe-copilot.ts";

const executor = new GheCopilotExecutor();
const chat = "gpt-4o";
const responses = "gpt-4o-codex";

test("GHE chat and Responses preserve the chosen host and path prefix", () => {
  const api = "https://api.example.invalid/team";
  const proxy = "https://proxy.example.invalid/legacy";
  const gheUrl = "https://enterprise.example.invalid/root";
  for (const [providerSpecificData, base] of [
    [{ copilotApiUrl: api + "/responses/", copilotProxyUrl: proxy, gheUrl }, api],
    [{ copilotApiUrl: "", copilotProxyUrl: proxy + "/chat/completions/", gheUrl }, proxy],
    [{ gheUrl: gheUrl + "///" }, gheUrl],
  ] as const) {
    assert.equal(
      executor.buildUrl(chat, false, 0, { providerSpecificData }),
      base + "/chat/completions"
    );
    assert.equal(
      executor.buildUrl(responses, true, 0, { providerSpecificData }),
      base + "/responses"
    );
  }
});

test("GHE only removes the Messages suffix for the Messages shim", () => {
  const base = "https://enterprise.example.invalid/v1/messages";
  const options = { providerSpecificData: { gheUrl: base } };
  assert.equal(executor.buildUrl("claude-test", true, 0, options), base);
  assert.equal(executor.buildUrl(chat, true, 0, options), base + "/chat/completions");
  assert.equal(executor.buildUrl(responses, true, 0, options), base + "/responses");
});

test("GHE keeps the chat suffix guard and missing host errors", () => {
  const suffix = "/chat/completions";
  const base = "https://enterprise.example.invalid" + suffix;
  assert.equal(
    executor.buildUrl(chat, false, 0, { providerSpecificData: { gheUrl: base + suffix } }),
    base
  );
  for (const model of [chat, responses]) {
    assert.throws(() => executor.buildUrl(model, false), {
      message: "GHE Copilot executor requires gheUrl in providerSpecificData",
    });
  }
});

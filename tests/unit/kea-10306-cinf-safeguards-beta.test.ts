import test from "node:test";
import assert from "node:assert/strict";
import { CheaperInferenceExecutor } from "../../open-sse/executors/cheaperinference.ts";

// KEA-10306: Claude Code's auto-mode classifier sends the top-level `safeguards` field together
// with `anthropic-beta: dangerous-tool-use-2026-09-03`. On the Cheaper Inference Messages lane
// the body kept `safeguards` but the executor dropped every client beta, so the upstream got
// the field without the beta that asks it to act on it.
const creds = { apiKey: "k" };
const MESSAGES_URL = "https://api.cheaperinference.com/v1/messages";

function headersFor(model: string, clientBeta: string, body: Record<string, unknown>) {
  const ex = new CheaperInferenceExecutor();
  return {
    url: ex.buildUrl(model, true, 0, creds),
    headers: ex.buildHeaders(creds, true, { "anthropic-beta": clientBeta }, model, undefined, body),
    sent: ex.transformRequest(model, structuredClone(body), true, creds) as Record<string, unknown>,
  };
}

test("Messages lane forwards the client's dangerous-tool-use beta next to safeguards", () => {
  const model = "claude-fable-5";
  const body = {
    model,
    max_tokens: 16,
    safeguards: { classifier: "auto" },
    messages: [{ role: "user", content: "hi" }],
  };
  const { url, headers, sent } = headersFor(
    model,
    "dangerous-tool-use-2026-09-03,afk-mode-2026-01-31",
    body
  );
  assert.equal(url, MESSAGES_URL);
  assert.deepEqual(sent.safeguards, { classifier: "auto" });
  assert.equal(headers["anthropic-beta"], "dangerous-tool-use-2026-09-03,afk-mode-2026-01-31");
});

test("Messages lane forwards only allowlisted client betas", () => {
  const model = "claude-fable-5";
  const body = { model, max_tokens: 16, messages: [{ role: "user", content: "hi" }] };
  const { headers } = headersFor(model, "made-up-beta-2099-01-01", body);
  assert.equal(headers["anthropic-beta"], undefined);
});

test("Chat Completions lane sends no anthropic-beta", () => {
  const model = "minimax-m2.7";
  const body = { model, messages: [{ role: "user", content: "hi" }] };
  const { url, headers } = headersFor(model, "dangerous-tool-use-2026-09-03", body);
  assert.notEqual(url, MESSAGES_URL);
  assert.equal(headers["anthropic-beta"], undefined);
});

import assert from "node:assert/strict";
import test from "node:test";
import { isCodexNativeResponsesRequest } from "@/sse/handlers/requestShapeGuards";

test("source matching requires a responses path and reads only nested metadata", () => {
  const body = { model: "example", metadata: { source: "Desktop-CODEX", version: 2 } };
  assert.equal(isCodexNativeResponsesRequest(body, "/v1/responses/", null), true);
  assert.equal(isCodexNativeResponsesRequest(body, "/v1/responses-extra", null), false);
  assert.equal(isCodexNativeResponsesRequest({ source: "codex" }, "/v1/responses", null), false);
  assert.equal(isCodexNativeResponsesRequest({ metadata: "codex" }, "/v1/responses", null), false);
});

test("compact requests and array user agents work without a body", () => {
  assert.equal(isCodexNativeResponsesRequest(null, "/v1/responses/compact/", null), true);
  assert.equal(
    isCodexNativeResponsesRequest(undefined, "/v1/responses", {
      "User-Agent": ["desktop", "Codex"],
    }),
    true
  );
  assert.equal(
    isCodexNativeResponsesRequest(null, "/v1/chat/completions", { "User-Agent": "Codex" }),
    false
  );
});

import test from "node:test";
import assert from "node:assert/strict";

// KEA-10844: the Ollama chat endpoint is classified as "openai" by path, because the
// translated body carries max_tokens, which the body heuristic can read as Claude (and the
// Claude path dropped stop). Every other endpoint must keep its previous classification.
const { detectFormatFromEndpoint, detectFormat, isOllamaChatEndpoint } =
  await import("../../open-sse/services/provider.ts");

const claudeLookingBody = {
  model: "claude-haiku-4.5",
  max_tokens: 5,
  stop: ["7"],
  messages: [{ role: "user", content: [{ type: "text", text: "List 1 to 30." }] }],
};

test("KEA-10844: only the two exact Ollama chat paths are Ollama chat endpoints", () => {
  assert.equal(isOllamaChatEndpoint("/v1/api/chat"), true);
  assert.equal(isOllamaChatEndpoint("/api/chat"), true);
  for (const path of [
    "/v1/api/chat/x",
    "/api/chats",
    "/v1/chat/completions",
    "/v1/api/tags",
    "",
    "api/chat",
  ]) {
    assert.equal(isOllamaChatEndpoint(path), false, path);
  }
});

test("KEA-10844: the Ollama chat endpoint is openai even for a body the heuristic reads as Claude", () => {
  assert.notEqual(
    detectFormat(claudeLookingBody),
    "openai",
    "precondition: the body heuristic says otherwise"
  );
  assert.equal(detectFormatFromEndpoint(claudeLookingBody, "/v1/api/chat"), "openai");
  assert.equal(detectFormatFromEndpoint(claudeLookingBody, "/api/chat"), "openai");
});

test("KEA-10844: other endpoints keep their classification for the same body", () => {
  assert.equal(detectFormatFromEndpoint(claudeLookingBody, "/v1/chat/completions"), "openai");
  assert.equal(detectFormatFromEndpoint(claudeLookingBody, "/v1/messages"), "claude");
  assert.equal(detectFormatFromEndpoint(claudeLookingBody, "/v1/responses"), "openai-responses");
  assert.equal(
    detectFormatFromEndpoint(claudeLookingBody, "/v1beta/models/x:generateContent"),
    "openai"
  );
  // Unknown paths (and no path) still fall back to the body heuristic.
  for (const path of ["", "/v1/api/chat/x", "/api/chats", "/v1/unknown"]) {
    assert.equal(
      detectFormatFromEndpoint(claudeLookingBody, path),
      detectFormat(claudeLookingBody),
      path
    );
  }
});

import test from "node:test";
import assert from "node:assert/strict";

import {
  applyResponsesPreviousResponseIdPolicy,
  normalizeResponsesPreviousResponseIdMode,
  shouldStripPreviousResponseId,
} from "../../open-sse/utils/responsesStatePolicy.ts";

test("responses previous_response_id policy defaults to auto", () => {
  assert.equal(normalizeResponsesPreviousResponseIdMode(undefined), "auto");
  assert.equal(normalizeResponsesPreviousResponseIdMode("invalid"), "auto");
  assert.equal(normalizeResponsesPreviousResponseIdMode("strip"), "strip");
  assert.equal(normalizeResponsesPreviousResponseIdMode("preserve"), "preserve");
});

test("auto strips previous_response_id for stateless Responses upstreams when input is non-empty", () => {
  const result = applyResponsesPreviousResponseIdPolicy(
    {
      model: "gpt-5.5",
      previous_response_id: "resp_prev_123",
      input: [{ type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] }],
    },
    { mode: "auto", sourceFormat: "openai-responses", targetFormat: "openai-responses" }
  );

  assert.equal(result.stripped, true);
  assert.equal((result.body as Record<string, unknown>).previous_response_id, undefined);
});

test("auto keeps previous_response_id when input would be empty (GitHub 400 continuity)", () => {
  // GitHub Copilot /responses: "One of input or previous_response_id or 'prompt'
  // or 'conversation' must be provided." Stripping the id while input stays []
  // ships a body with neither field.
  const result = applyResponsesPreviousResponseIdPolicy(
    { model: "gpt-5.5", previous_response_id: "resp_prev_123", input: [] },
    { mode: "auto", sourceFormat: "openai-responses", targetFormat: "openai-responses" }
  );

  assert.equal(result.stripped, false);
  assert.equal((result.body as Record<string, unknown>).previous_response_id, "resp_prev_123");
});

test("explicit strip mode still strips previous_response_id even when input is empty", () => {
  const result = applyResponsesPreviousResponseIdPolicy(
    { model: "gpt-5.5", previous_response_id: "resp_prev_123", input: [] },
    { mode: "strip", sourceFormat: "openai-responses", targetFormat: "openai-responses" }
  );

  assert.equal(result.stripped, true);
  assert.equal((result.body as Record<string, unknown>).previous_response_id, undefined);
});

test("auto preserves previous_response_id when Responses storage is explicitly enabled", () => {
  const result = applyResponsesPreviousResponseIdPolicy(
    { model: "gpt-5.5", previous_response_id: "resp_prev_123", input: [] },
    {
      mode: "auto",
      sourceFormat: "openai-responses",
      targetFormat: "openai-responses",
      credentials: { providerSpecificData: { openaiStoreEnabled: true } },
    }
  );

  assert.equal(result.stripped, false);
  assert.equal((result.body as Record<string, unknown>).previous_response_id, "resp_prev_123");
});

test("auto preserves previous_response_id for provider-owned ChatGPT Web Codex state", () => {
  const result = applyResponsesPreviousResponseIdPolicy(
    {
      model: "chatgpt-web-codex/instant",
      previous_response_id: "resp_chatgpt_web_codex",
      input: [],
    },
    {
      mode: "auto",
      provider: "chatgpt-web-codex",
      sourceFormat: "openai-responses",
      targetFormat: "openai-responses",
    }
  );

  assert.equal(result.stripped, false);
  assert.equal(
    (result.body as Record<string, unknown>).previous_response_id,
    "resp_chatgpt_web_codex"
  );
});

test("strip and preserve modes override auto detection", () => {
  assert.equal(
    shouldStripPreviousResponseId({
      mode: "strip",
      sourceFormat: "openai",
      targetFormat: "openai",
    }),
    true
  );
  assert.equal(
    shouldStripPreviousResponseId({
      mode: "preserve",
      sourceFormat: "openai-responses",
      targetFormat: "openai-responses",
    }),
    false
  );
});

test("auto leaves unrelated non-Responses requests untouched", () => {
  const body = { model: "gpt-4o-mini", previous_response_id: "client-extra-field" };
  const result = applyResponsesPreviousResponseIdPolicy(body, {
    mode: "auto",
    sourceFormat: "openai",
    targetFormat: "openai",
  });

  assert.equal(result.body, body);
  assert.equal(result.stripped, false);
});

test("explicit modes, provider-owned state and unrelated formats skip storage access", () => {
  let reads = 0;
  const credentials = {
    get providerSpecificData() {
      reads++;
      return { openaiStoreEnabled: true };
    },
  };
  const options = { provider: "chatgpt-web-codex", sourceFormat: "openai-responses", credentials };
  assert.equal(shouldStripPreviousResponseId({ ...options, mode: "strip" }), true);
  assert.equal(shouldStripPreviousResponseId({ ...options, mode: "invalid" }), false);
  assert.equal(
    shouldStripPreviousResponseId({ ...options, provider: "openai", mode: "preserve" }),
    false
  );
  assert.equal(shouldStripPreviousResponseId({ mode: "auto", credentials }), false);
  assert.equal(reads, 0);

  const body = { previous_response_id: "resp_prev", input: ["next"] };
  const result = applyResponsesPreviousResponseIdPolicy(body, {
    mode: "invalid",
    targetFormat: "openai-responses",
    credentials,
  });
  assert.equal(result.mode, "auto");
  assert.equal(result.body, body);
  assert.equal(reads, 1);
});

test("auto checks strict storage opt-in before preserving missing-input continuity", () => {
  let reads = 0;
  const options = {
    mode: "auto",
    sourceFormat: "openai-responses",
    credentials: {
      get providerSpecificData() {
        reads++;
        return { openaiStoreEnabled: "true" };
      },
    },
  };
  const body = { previous_response_id: "resp_prev" };
  assert.equal(applyResponsesPreviousResponseIdPolicy(body, options).body, body);
  assert.equal(reads, 1);
  assert.equal(shouldStripPreviousResponseId(options), true);
  assert.equal(reads, 2);
});

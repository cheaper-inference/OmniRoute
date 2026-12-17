import assert from "node:assert/strict";
import test from "node:test";
import { FORMATS } from "../../open-sse/translator/formats.ts";
import { projectChatToClaudeUsage } from "../../open-sse/translator/helpers/chatToClaudeUsage.ts";
import { createChatToClaudeReceipt } from "../../open-sse/utils/chatToClaudeReceipt.ts";
import { createRequestUsageBasis } from "../../open-sse/utils/usageTracking.ts";

test("Chat to Claude: keep a cache write reported after input repair", () => {
  const body = { messages: [{ role: "user", content: "Hello" }] };
  const basis = createRequestUsageBasis(body);
  const receipt = createChatToClaudeReceipt(FORMATS.OPENAI, FORMATS.CLAUDE);
  assert.ok(receipt);
  receipt.observe({ prompt_tokens: 400_000 }, body, basis);
  assert.equal(receipt.getUsage()?.usage_evidence?.input.source, "estimated");
  receipt.observe({ prompt_tokens_details: { cache_creation_input_tokens: 5 } }, body, basis);
  receipt.observe({ prompt_tokens: 100, completion_tokens: 7 }, body, basis);

  const accounting = receipt.getUsage();
  assert.ok(accounting);
  assert.equal(accounting.prompt_tokens, 100);
  assert.equal(accounting.usage_evidence?.cacheCreation.source, "reported");
  const client = projectChatToClaudeUsage(receipt.forClient(accounting));
  assert.equal(client.input_tokens, 95);
  assert.equal(client.cache_creation_input_tokens, 5);
  assert.equal(client.output_tokens, 7);
});

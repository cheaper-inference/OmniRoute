/** Sends chat requests to a provider that answers 400 with a long text, and prints the results. */
import { isRequestScoped400 } from "../../../open-sse/services/accountFallback/requestScoped400.ts";
import { isContextOverflow } from "../../../open-sse/services/errorClassifier.ts";
import { isModelScoped400 } from "../../../open-sse/services/modelAccessDenied.ts";
import { looksLikeQuotaExhausted } from "../../../src/shared/utils/classify429.ts";
import { createChatPipelineHarness } from "../_chatPipelineHarness.ts";

const LENGTH = 59_400;
const TEXTS = ["model-and-not-yet-", "function-name-", "thinkingbudgetrange"];
const long = (words: string) => words.repeat(Math.ceil(LENGTH / words.length)).slice(0, LENGTH);

const harness = await createChatPipelineHarness("long-error-text");
await harness.seedConnection("openrouter", { apiKey: "sk-or-example" });
let message = "";
let calls = 0;
globalThis.fetch = (async () => {
  calls++;
  return Response.json({ error: { message, code: 400 } }, { status: 400 });
}) as typeof fetch;

const statuses: number[] = [];
for (const [index, words] of TEXTS.entries()) {
  message = long(words);
  const body = {
    model: `openrouter/example/chat-${index}`,
    messages: [{ role: "user", content: "hi" }],
  };
  const response = await harness.handleChat(harness.buildRequest({ body }));
  await response.text();
  statuses.push(response.status);
}
// The other lists, called with the whole text.
const matches = [
  isModelScoped400(long("access-denied-")),
  isModelScoped400(long("model-access-")),
  isRequestScoped400(400, long("invalid-message-")),
  isRequestScoped400(400, long("tool_call-name-")),
  looksLikeQuotaExhausted(long("limited to 1 call ")),
  looksLikeQuotaExhausted(long("daily ")),
  isContextOverflow(long("exceeds ")),
];
process.stdout.write(`\nRESULT ${JSON.stringify({ statuses, calls, matches })}\n`);
process.exit(0);

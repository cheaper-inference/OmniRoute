import { getProviderModel } from "../../config/providerModels.ts";
import { clampTopLevelMaxTokens } from "../../services/learnedMaxTokensCaps.ts";
import { extractTextContent } from "../../translator/helpers/geminiHelper.ts";
import { readBodyReasoningEffort } from "../base/reasoningEffort.ts";

const KIMI_K31_PRO = "moonshotai/kimi-k3.1-pro";
const COMMON_FIELDS = ["model", "messages", "tools", "max_tokens", "seed", "stream"];

// These endpoints reject undeclared top-level fields. Each model has its own schema.
const ALLOWED_FIELDS = new Map<string, ReadonlySet<string>>([
  [KIMI_K31_PRO, new Set([...COMMON_FIELDS, "stream_options", "reasoning_effort"])],
  [
    "stepfun-ai/step-5-preview",
    new Set([
      ...COMMON_FIELDS,
      "tool_choice",
      "temperature",
      "top_p",
      "stop",
      "frequency_penalty",
      "presence_penalty",
      "chat_template_kwargs",
    ]),
  ],
]);

function flattenKimiHistoryMessage(message: unknown): unknown {
  if (!message || typeof message !== "object" || Array.isArray(message)) return message;
  const record = message as Record<string, unknown>;
  if (record.role !== "system" && record.role !== "assistant") return message;
  if (!Array.isArray(record.content)) return message;
  return { ...record, content: extractTextContent(record.content) };
}

function applyKimiChatFields(body: Record<string, unknown>): void {
  if (Array.isArray(body.messages)) body.messages = body.messages.map(flattenKimiHistoryMessage);

  // Preserve effort from alternate client formats before filtering. The base executor
  // clamps the canonical field against the NVIDIA model's declared effort tiers.
  const effort = readBodyReasoningEffort(body);
  if (effort === null) delete body.reasoning_effort;
  else body.reasoning_effort = effort.toLowerCase();

  const cap = getProviderModel("nvidia", KIMI_K31_PRO)?.maxOutputTokens;
  if (cap !== undefined) clampTopLevelMaxTokens(body, cap);
}

export function applyNvidiaNimChatContract(
  provider: string,
  model: string,
  body: Record<string, unknown>
): void {
  if (provider !== "nvidia") return;
  const allowed = ALLOWED_FIELDS.get(model);
  if (!allowed) return;

  if (body.max_tokens === undefined && typeof body.max_completion_tokens === "number") {
    body.max_tokens = body.max_completion_tokens;
  }
  if (model === KIMI_K31_PRO) applyKimiChatFields(body);

  for (const field of Object.keys(body)) {
    if (!allowed.has(field)) delete body[field];
  }
}

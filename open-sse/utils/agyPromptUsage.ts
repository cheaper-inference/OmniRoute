import { readUsageEvidence, usableTokenCounter, type FieldUsageEvidence } from "./usageEvidence.ts";

export const AGY_PROMPT_USAGE_SOURCE = "acp.prompt_response";

function record(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function count(value: unknown): number | undefined {
  return usableTokenCounter(value) ? value : undefined;
}

function evidence(value: number | undefined): FieldUsageEvidence {
  return { source: value === undefined ? "unknown" : "reported", method: AGY_PROMPT_USAGE_SOURCE };
}

/** ACP reports fields independently, unlike totals implied by a Gemini usage snapshot. */
export function readAgyPromptUsage(payload: unknown) {
  const response = record(record(payload).response);
  if (response.usageSource !== AGY_PROMPT_USAGE_SOURCE) return null;
  const metadata = record(response.usageMetadata);
  const input = count(metadata.promptTokenCount);
  const candidates = count(metadata.candidatesTokenCount);
  const thoughts = count(metadata.thoughtsTokenCount);
  const total = count(metadata.totalTokenCount);
  const read = count(metadata.cachedContentTokenCount);
  const write = count(metadata.cache_creation_input_tokens);
  return {
    ...(input !== undefined && { prompt_tokens: input }),
    ...(candidates !== undefined && { completion_tokens: candidates + (thoughts ?? 0) }),
    ...(thoughts !== undefined && { reasoning_tokens: thoughts }),
    ...(total !== undefined && { total_tokens: total }),
    ...(read !== undefined && { cache_read_input_tokens: read }),
    ...(write !== undefined && { cache_creation_input_tokens: write }),
    usage_evidence: {
      input: evidence(input),
      output: evidence(candidates),
      cacheRead: evidence(read),
      cacheCreation: evidence(write),
    },
  };
}

export function isAgyPromptUsage(usage: unknown): boolean {
  return readUsageEvidence(usage)?.input.method === AGY_PROMPT_USAGE_SOURCE;
}

export function agyClaudeUsage(
  usage: NonNullable<ReturnType<typeof readAgyPromptUsage>>,
  stream: boolean
) {
  const {
    prompt_tokens: input,
    completion_tokens: output,
    cache_read_input_tokens: read,
    cache_creation_input_tokens: write,
  } = usage;
  // Claude requires output on a delta and both counters on a complete message.
  return {
    ...(!stream || input !== undefined
      ? { input_tokens: Math.max(0, (input ?? 0) - (read ?? 0)) }
      : {}),
    output_tokens: output ?? 0,
    ...(read !== undefined && { cache_read_input_tokens: read }),
    ...(write !== undefined && { cache_creation_input_tokens: write }),
  };
}

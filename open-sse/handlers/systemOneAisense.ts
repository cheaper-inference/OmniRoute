/**
 * The documented limits of AI SENSE's model mode. They are checked before the call, so a request
 * that is too big is the caller's 400 and not a provider failure.
 */
const MAX_BODY_BYTES = 8 * 1024;
const MAX_TEV1_BODY_BYTES = 3 * 1024;
const MAX_QUESTIONS = 4;
const MAX_OPTIONS = 8;
const MAX_INSTRUCTIONS_BYTES = 1024;
const MAX_CRITERION_BYTES = 512;

function byteLength(value: unknown): number {
  const text = typeof value === "string" ? value : (JSON.stringify(value) ?? "");
  return Buffer.byteLength(text, "utf8");
}

function questionLimit(question: unknown): string | null {
  const { instructions, criteria } = (question ?? {}) as Record<string, unknown>;
  const options = criteria && typeof criteria === "object" ? Object.values(criteria) : [criteria];
  if (options.length > MAX_OPTIONS) return `${MAX_OPTIONS} options per question`;
  if (byteLength(instructions) > MAX_INSTRUCTIONS_BYTES) return "1,024 bytes of instructions";
  const isTooLong = (option: unknown) => byteLength(option) > MAX_CRITERION_BYTES;
  return options.some(isTooLong) ? `${MAX_CRITERION_BYTES} bytes per criterion` : null;
}

/** The limit that the request breaks, or null when it fits. */
export function aisenseLimitError(request: Record<string, unknown>): string | null {
  const questions = Object.values(request.questions ?? {});
  const maxBytes = request.model === "tev1" ? MAX_TEV1_BODY_BYTES : MAX_BODY_BYTES;
  const limit =
    (questions.length > MAX_QUESTIONS && `${MAX_QUESTIONS} questions`) ||
    questions.map(questionLimit).find(Boolean) ||
    (byteLength(request) > maxBytes && `${maxBytes.toLocaleString("en-US")} bytes per request`);
  return limit ? `AI SENSE ${request.model} takes at most ${limit}` : null;
}

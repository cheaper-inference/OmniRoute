type JsonRecord = Record<string, unknown>;

export type ResponsesFailureOutputStringField = "id" | "text" | "refusal";

export type ResponsesFailureOutputStringProjector = (
  field: ResponsesFailureOutputStringField,
  value: string
) => string;

function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function projectContent(
  value: unknown,
  projectString: ResponsesFailureOutputStringProjector
): JsonRecord[] {
  if (!isUnknownArray(value)) return [];

  const content: JsonRecord[] = [];
  for (const contentPart of value) {
    if (!isRecord(contentPart)) continue;
    if (contentPart.phase === "commentary") continue;
    if (contentPart.type === "output_text" && typeof contentPart.text === "string") {
      content.push({
        type: "output_text",
        text: projectString("text", contentPart.text),
        // Preserve the required Responses schema without forwarding any
        // untrusted citation/file metadata supplied by the provider.
        annotations: [],
      });
    } else if (contentPart.type === "refusal" && typeof contentPart.refusal === "string") {
      content.push({
        type: "refusal",
        refusal: projectString("refusal", contentPart.refusal),
      });
    }
  }
  return content;
}

/**
 * Retain only public assistant text/refusal output from a failed Responses payload.
 * Failure envelopes may contain reasoning, tool arguments, annotations, commentary,
 * or provider diagnostics, so every retained field is reconstructed explicitly.
 */
export function projectResponsesFailureOutput(
  value: unknown,
  projectString: ResponsesFailureOutputStringProjector
): JsonRecord[] {
  if (!isUnknownArray(value)) return [];

  const output: JsonRecord[] = [];
  for (const record of value) {
    if (!isRecord(record)) continue;
    if (record.type !== "message" || record.role !== "assistant" || record.phase === "commentary") {
      continue;
    }

    const projected: JsonRecord = {
      type: "message",
      role: "assistant",
      content: projectContent(record.content, projectString),
    };
    if (typeof record.id === "string") projected.id = projectString("id", record.id);
    if (
      record.status === "in_progress" ||
      record.status === "completed" ||
      record.status === "incomplete"
    ) {
      projected.status = record.status;
    }
    output.push(projected);
  }
  return output;
}

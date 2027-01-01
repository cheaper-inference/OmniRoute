/**
 * Wire identity of a Responses-API `output_text` content part. Strict Responses clients
 * correlate `response.output_text.delta` events by these fields, so a delta OmniRoute
 * synthesizes later (a held-back tail, a recovery suffix) must reuse the identity of the
 * upstream part it extends instead of inventing one (#20257).
 */
export interface ResponsesTextPart {
  item_id?: string;
  output_index?: number;
  content_index?: number;
}

/** Copy only the well-typed identity fields of a Responses text event. */
export function pickResponsesTextPart(event: unknown): ResponsesTextPart {
  const part: ResponsesTextPart = {};
  if (!event || typeof event !== "object") return part;

  const itemId = "item_id" in event ? event.item_id : undefined;
  const outputIndex = "output_index" in event ? event.output_index : undefined;
  const contentIndex = "content_index" in event ? event.content_index : undefined;
  if (typeof itemId === "string" && itemId) part.item_id = itemId;
  if (typeof outputIndex === "number") part.output_index = outputIndex;
  if (typeof contentIndex === "number") part.content_index = contentIndex;
  return part;
}

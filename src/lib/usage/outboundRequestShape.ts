import { z } from "zod";

const arrayCount = z.number().int().min(0).max(0xffffffff).optional();
const outboundRequestShapeSchema = z.strictObject({
  messages: arrayCount,
  inputItems: arrayCount,
  contents: arrayCount,
  tools: arrayCount,
  outputLimit: z.boolean(),
  streamOptions: z.boolean(),
  reasoningOptions: z.boolean(),
});

export type OutboundRequestShape = z.infer<typeof outboundRequestShapeSchema>;

export function parseOutboundRequestShape(value: unknown): OutboundRequestShape | null {
  const parsed = outboundRequestShapeSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

function ownArrayLength(body: object, key: string): number | undefined {
  // Do not read accessor properties or array elements, only the length of the JSON list.
  const value: unknown = Object.getOwnPropertyDescriptor(body, key)?.value;
  return Array.isArray(value) ? value.length : undefined;
}

function hasAny(body: object, keys: string[]): boolean {
  return keys.some((key) => Object.hasOwn(body, key));
}

/** Structural scalars only; never inspect or serialize outbound request values. */
export function projectOutboundRequestShape(body: unknown): OutboundRequestShape | null {
  try {
    if (!body || typeof body !== "object" || Array.isArray(body)) return null;
    return summarizeRequest(body);
  } catch {
    // Diagnostics must not interrupt logging the original provider failure.
    return null;
  }
}

function summarizeRequest(body: object): OutboundRequestShape | null {
  const shape: OutboundRequestShape = {
    messages: ownArrayLength(body, "messages"),
    inputItems: ownArrayLength(body, "input"),
    contents: ownArrayLength(body, "contents"),
    tools: ownArrayLength(body, "tools"),
    outputLimit: hasAny(body, ["max_tokens", "max_completion_tokens", "max_output_tokens"]),
    streamOptions: Object.hasOwn(body, "stream_options"),
    reasoningOptions: hasAny(body, ["reasoning", "reasoning_effort", "thinking"]),
  };
  return Object.values(shape).some((value) => value !== undefined && value !== false)
    ? shape
    : null;
}

export function appendOutboundRequestShape(error: unknown, value: unknown): unknown {
  if (typeof error !== "string" || !error) return error;
  const shape = parseOutboundRequestShape(value);
  if (!shape) return error;
  const shapes: Array<[string, number | boolean | undefined]> = [
    ["messages", shape.messages],
    ["input items", shape.inputItems],
    ["contents", shape.contents],
    ["tools", shape.tools],
    ["output token limit", shape.outputLimit],
    ["stream options", shape.streamOptions],
    ["reasoning options", shape.reasoningOptions],
  ];
  const facts = shapes.flatMap(([label, value]) => {
    if (typeof value === "number") return [`${label}=${value}`];
    return value === true ? [`${label}=present`] : [];
  });
  return facts.length
    ? `${error}
Outbound request shape: ${facts.join(", ")}`
    : error;
}

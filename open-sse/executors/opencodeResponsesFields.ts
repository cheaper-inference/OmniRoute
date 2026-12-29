/**
 * Field normalizers for the OpenCode Responses API body.
 */
import { randomUUID } from "crypto";
import {
  normalizeResponsesToolChoice,
  toArray,
  toRecord,
  toString,
  type JsonRecord,
} from "../translator/request/openai-responses/helpers.ts";

export const MAX_TOOL_NAME_LEN = 128;

function resolveToolParameters(tool: JsonRecord, nested: JsonRecord): JsonRecord {
  const schema = [tool.parameters, nested.parameters].find(
    (value): value is JsonRecord => !!value && typeof value === "object" && !Array.isArray(value)
  ) ?? { type: "object", properties: {} };
  return schema.type === "object" && !schema.properties ? { ...schema, properties: {} } : schema;
}

function functionKey(namespace: string, name: string): string {
  return JSON.stringify([namespace, name]);
}

/** Normalize flat and nested function declarations to the OpenCode wire shape. */
function normalizeResponsesToolEntry(
  value: unknown,
  wireNames: Map<string, string>
): JsonRecord | null {
  const tool = toRecord(value);
  if (tool.type === "namespace") return tool;

  const nested = toRecord(tool.function);
  const name = toString(tool.name, toString(nested.name)).trim();
  if (!name) return null;

  const wireName = name.slice(0, MAX_TOOL_NAME_LEN);
  const namespace = toString(tool.namespace);
  // Check the original name as well as the wire name so an undeclared long name
  // cannot select a different tool that shares its truncated prefix.
  wireNames.set(functionKey(namespace, name), wireName);
  wireNames.set(functionKey(namespace, wireName), wireName);
  const description = toString(tool.description, toString(nested.description));
  return {
    type: "function",
    name: wireName,
    ...(namespace && { namespace }),
    ...(description && { description }),
    parameters: resolveToolParameters(tool, nested),
  };
}

function hasNamespaceFunction(tools: JsonRecord[], namespace: string, name: string): boolean {
  return tools.some((tool) => {
    if (tool.type !== "namespace" || tool.name !== namespace) return false;
    return toArray(tool.tools).some((value) => {
      const child = toRecord(value);
      return child.name === name && (child.type ?? "function") === "function";
    });
  });
}

export function normalizeResponsesTools(body: JsonRecord): void {
  const choice = normalizeResponsesToolChoice(body.tool_choice);
  if (choice !== body.tool_choice) body.tool_choice = choice;
  if (!Array.isArray(body.tools)) return;

  const wireNames = new Map<string, string>();
  const tools = body.tools
    .map((tool: unknown) => normalizeResponsesToolEntry(tool, wireNames))
    .filter((tool): tool is JsonRecord => tool !== null);
  body.tools = tools;

  const reference = toRecord(choice);
  if (reference.type !== "function") return;
  const name = toString(reference.name).trim();
  const namespace = toString(reference.namespace);
  const wireName =
    wireNames.get(functionKey(namespace, name)) ??
    (name && hasNamespaceFunction(tools, namespace || "functions", name) ? name : undefined);
  if (!wireName) delete body.tool_choice;
  else if (wireName !== reference.name) body.tool_choice = { ...reference, name: wireName };
}

export function clampResponsesCallId(callId: unknown): string {
  const s = String(callId || "").trim();
  return s || `call_${randomUUID().replace(/-/g, "").slice(0, 16)}`;
}

export function coerceResponsesArguments(args: unknown): string {
  if (typeof args === "string") return args;
  if (args && typeof args === "object") {
    try {
      return JSON.stringify(args);
    } catch {
      return "{}";
    }
  }
  return "{}";
}

export function coerceResponsesOutput(output: unknown): string {
  if (typeof output === "string") return output;
  if (output && typeof output === "object") {
    try {
      return JSON.stringify(output);
    } catch {
      return "";
    }
  }
  return String(output ?? "");
}

/**
 * Move a legacy max_tokens/max_completion_tokens value to the Responses API's
 * max_output_tokens field, in place. Extracted from sanitizeResponsesBody to
 * keep that function under the max-lines-per-function ratchet.
 */
export function normalizeResponsesTokenFields(body: Record<string, unknown>): void {
  if (body.max_output_tokens === undefined) {
    if (body.max_completion_tokens !== undefined) {
      body.max_output_tokens = body.max_completion_tokens;
    } else if (body.max_tokens !== undefined) {
      body.max_output_tokens = body.max_tokens;
    }
  }
  delete body.max_tokens;
  delete body.max_completion_tokens;
}

/**
 * Fold a legacy reasoning_effort field into the Responses API's reasoning
 * object, in place. Extracted from sanitizeResponsesBody (see above).
 */
export function normalizeResponsesReasoningField(body: Record<string, unknown>): void {
  if (body.reasoning_effort !== undefined && body.reasoning === undefined) {
    body.reasoning = { effort: body.reasoning_effort, summary: "auto" };
  }
  if (body.reasoning && typeof body.reasoning === "object" && !Array.isArray(body.reasoning)) {
    const r = body.reasoning as Record<string, unknown>;
    if (!r.summary) r.summary = "auto";
  }
  delete body.reasoning_effort;
}

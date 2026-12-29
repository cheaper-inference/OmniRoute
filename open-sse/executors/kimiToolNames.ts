type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isUnknownArray(value: unknown): value is unknown[] {
  return Array.isArray(value);
}

// ponytail: Kimi K3 (Moonshot) enforces a stricter tool-message contract than most
// OpenAI-compatible APIs: every role:"tool" message must carry a `name` field matching
// the function that issued the tool_call_id. When requests arrive through combo routing
// or format translation, the `name` field is frequently stripped, causing a 400.
// This builds a tool_call_id -> function.name lookup from assistant tool_calls and
// backfills missing names. Shared by KimiExecutor and DefaultExecutor (for BYOK providers).
// Upgrade path: if Moonshot relaxes this requirement, this function becomes a no-op.
export function ensureToolMessageNames(record: JsonRecord): JsonRecord {
  if (!isUnknownArray(record.messages)) return record;

  const callIdToName = new Map<string, string>();
  for (const msg of record.messages) {
    if (!isRecord(msg) || msg.role !== "assistant" || !isUnknownArray(msg.tool_calls)) continue;
    for (const call of msg.tool_calls) {
      if (!isRecord(call) || !call.id || !isRecord(call.function)) continue;
      const name = call.function.name;
      if (typeof name === "string") callIdToName.set(String(call.id), name);
    }
  }

  if (callIdToName.size === 0) return record;

  let modified = false;
  const messages = record.messages.map((msg) => {
    if (!isRecord(msg) || msg.role !== "tool" || typeof msg.name === "string") return msg;
    const callId = String(msg.tool_call_id ?? "");
    const resolvedName = callIdToName.get(callId);
    if (!resolvedName) return msg;
    modified = true;
    return { ...msg, name: resolvedName };
  });

  return modified ? { ...record, messages } : record;
}

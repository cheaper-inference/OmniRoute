// Log probabilities repeat the reply one token at a time, so they do not line up with a reply that
// response masking rewrites. With masking on, the field goes out empty: null in Chat Completions,
// [] in the Responses API. A leaf module: the stream transform and both guardrails read it.

type JsonRecord = Record<string, unknown>;

const asRecord = (value: unknown): JsonRecord | null =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : null;

/** Same object when nothing changes, so the callers can tell an untouched payload by identity. */
function withField(record: JsonRecord, key: string, value: unknown): JsonRecord {
  return value === record[key] ? record : { ...record, [key]: value };
}

function mapList(list: unknown, map: (entry: unknown) => unknown): unknown {
  if (!Array.isArray(list)) return list;
  const next = list.map(map);
  return next.some((entry, index) => entry !== list[index]) ? next : list;
}

function emptyLogprobs(value: unknown, empty: null | []): unknown {
  const record = asRecord(value);
  const logprobs = record?.logprobs;
  // A request asks for the field with `true` or a number: that is not a list of tokens.
  if (!record || !logprobs || typeof logprobs !== "object") return value;
  if (Array.isArray(logprobs) && logprobs.length === 0) return value;
  return { ...record, logprobs: empty };
}

const emptyPart = (part: unknown) => emptyLogprobs(part, []);

function emptyItem(item: unknown): unknown {
  const record = asRecord(item);
  return record ? withField(record, "content", mapList(record.content, emptyPart)) : item;
}

function emptyResponse(response: unknown): unknown {
  const record = asRecord(response);
  return record ? withField(record, "output", mapList(record.output, emptyItem)) : response;
}

/**
 * Empty the logprobs of a reply or of one stream event: Chat Completions choices, and the text
 * parts of a Responses object or event. Only these places are read, so a tool input that has a
 * field with the same name keeps it. Never changes the value it receives.
 */
export function withoutLogprobs<T>(payload: T): T {
  const record = asRecord(payload);
  if (!record) return payload;
  let next = withField(
    record,
    "choices",
    mapList(record.choices, (choice) => emptyLogprobs(choice, null))
  );
  next = emptyPart(next) as JsonRecord;
  next = withField(next, "part", emptyPart(next.part));
  next = withField(next, "item", emptyItem(next.item));
  next = withField(next, "response", emptyResponse(next.response));
  return emptyResponse(next) as T;
}

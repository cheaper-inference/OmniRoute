type JsonRecord = Record<string, unknown>;

export interface ChatGptWebEncodedEvent {
  event: string;
  data: string;
  json?: unknown;
  done: boolean;
}

export interface ChatGptWebDeltaV1IngestResult {
  events: ChatGptWebEncodedEvent[];
  changed: boolean;
  done: boolean;
}

type DeltaOperation = "add" | "append" | "patch" | "remove" | "replace" | "truncate";

interface DeltaV1Payload {
  /** Cursor: which of the interleaved documents this delta changes. */
  c?: unknown;
  p?: unknown;
  o?: unknown;
  v?: unknown;
}

const DELTA_OPERATIONS: ReadonlySet<string> = new Set([
  "add",
  "append",
  "patch",
  "remove",
  "replace",
  "truncate",
]);
const UNSAFE_POINTER_SEGMENTS: ReadonlySet<string> = new Set([
  "__proto__",
  "constructor",
  "prototype",
]);

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function cloneValue<T>(value: T): T {
  return structuredClone(value);
}

function assertSafeValue(value: unknown): void {
  if (Array.isArray(value)) {
    for (const item of value) assertSafeValue(item);
    return;
  }
  if (!isRecord(value)) return;
  for (const [key, item] of Object.entries(value)) {
    if (UNSAFE_POINTER_SEGMENTS.has(key)) {
      throw new Error(`Unsafe object key in ChatGPT Web delta: ${key}`);
    }
    assertSafeValue(item);
  }
}

function parseJson(data: string): { parsed: true; value: unknown } | { parsed: false } {
  try {
    return { parsed: true, value: JSON.parse(data) };
  } catch {
    return { parsed: false };
  }
}

/** Parse one plain-text `encoded_item` into its SSE-compatible frames. */
export function parseChatGptWebEncodedItem(encodedItem: string): ChatGptWebEncodedEvent[] {
  const events: ChatGptWebEncodedEvent[] = [];
  const lines = encodedItem.replace(/\r\n?/g, "\n").split("\n");
  let eventName = "message";
  let dataLines: string[] = [];
  let hasData = false;

  const dispatch = () => {
    if (!hasData) {
      eventName = "message";
      dataLines = [];
      return;
    }
    const data = dataLines.join("\n");
    const parsed = data === "[DONE]" ? { parsed: false as const } : parseJson(data);
    events.push({
      event: eventName,
      data,
      ...(parsed.parsed ? { json: parsed.value } : {}),
      done: data === "[DONE]",
    });
    eventName = "message";
    dataLines = [];
    hasData = false;
  };

  for (const line of lines) {
    if (line === "") {
      dispatch();
      continue;
    }
    if (line.startsWith(":")) continue;

    const colon = line.indexOf(":");
    const field = colon >= 0 ? line.slice(0, colon) : line;
    let value = colon >= 0 ? line.slice(colon + 1) : "";
    if (value.startsWith(" ")) value = value.slice(1);

    if (field === "event") {
      eventName = value || "message";
    } else if (field === "data") {
      dataLines.push(value);
      hasData = true;
    }
  }
  dispatch();
  return events;
}

function pointerSegments(pointer: string): string[] {
  if (pointer === "") return [];
  if (!pointer.startsWith("/")) {
    throw new Error(`Invalid ChatGPT Web JSON Pointer: ${pointer}`);
  }
  return pointer
    .slice(1)
    .split("/")
    .map((segment) => {
      const decoded = segment.replace(/~1/g, "/").replace(/~0/g, "~");
      if (UNSAFE_POINTER_SEGMENTS.has(decoded)) {
        throw new Error(`Unsafe JSON Pointer segment: ${decoded}`);
      }
      return decoded;
    });
}

function arrayIndex(segment: string, length: number, allowEnd: boolean): number {
  if (allowEnd && segment === "-") return length;
  if (!/^(?:0|[1-9]\d*)$/.test(segment)) {
    throw new Error(`Invalid ChatGPT Web array index: ${segment}`);
  }
  const index = Number(segment);
  const upperBound = allowEnd ? length : length - 1;
  if (!Number.isSafeInteger(index) || index < 0 || index > upperBound) {
    throw new Error(`ChatGPT Web array index is out of bounds: ${segment}`);
  }
  return index;
}

function appendValue(current: unknown, incoming: unknown): unknown {
  assertSafeValue(incoming);
  if (current === undefined || current === null) return cloneValue(incoming);
  if (typeof current === "string" && typeof incoming === "string") return current + incoming;
  if (Array.isArray(current)) {
    const result = cloneValue(current);
    if (Array.isArray(incoming)) result.push(...cloneValue(incoming));
    else result.push(cloneValue(incoming));
    return result;
  }
  if (isRecord(current) && isRecord(incoming)) {
    return { ...cloneValue(current), ...cloneValue(incoming) };
  }
  throw new Error(`Cannot append ChatGPT Web delta values (${typeof current}, ${typeof incoming})`);
}

function requireOperation(value: unknown): DeltaOperation {
  if (typeof value !== "string" || !DELTA_OPERATIONS.has(value)) {
    throw new Error(`Unsupported delta operation: ${String(value)}`);
  }
  return value as DeltaOperation;
}

function truncateValue(current: unknown, length: unknown): unknown {
  if (typeof length !== "number" || !Number.isSafeInteger(length) || length < 0) {
    throw new Error(`Invalid ChatGPT Web truncate length: ${String(length)}`);
  }
  if (typeof current === "string" || Array.isArray(current)) return current.slice(0, length);
  throw new Error(`Cannot truncate a ChatGPT Web delta value (${typeof current})`);
}

/** The new value of an existing target for the operations that rewrite it in place. */
function rewriteValue(operation: DeltaOperation, current: unknown, value: unknown): unknown {
  if (operation === "append") return appendValue(current, value);
  if (operation === "truncate") return truncateValue(current, value);
  return cloneValue(value);
}

/** Stateful decoder for the compact `delta_encoding: v1` document stream. */
export class ChatGptWebDeltaV1Decoder {
  private readonly documents = new Map<number, unknown>();
  private cursor = 0;
  private lastPath: string | null = null;
  private lastOperation: DeltaOperation | null = null;
  private streamDone = false;

  private get document(): unknown {
    return this.documents.get(this.cursor) ?? null;
  }

  private set document(value: unknown) {
    this.documents.set(this.cursor, value);
  }

  /** The document the latest delta changed. */
  snapshot(): unknown {
    return cloneValue(this.document);
  }

  /** Every document of the stream, in the order it was opened. */
  snapshots(): unknown[] {
    return [...this.documents.values()].map((document) => cloneValue(document));
  }

  ingest(encodedItem: string): ChatGptWebDeltaV1IngestResult {
    const events = parseChatGptWebEncodedItem(encodedItem);
    let changed = false;

    for (const event of events) {
      if (event.event === "delta_encoding") {
        if (event.json !== "v1") {
          throw new Error(`Unsupported ChatGPT Web delta encoding: ${String(event.json)}`);
        }
        this.documents.clear();
        this.cursor = 0;
        this.lastPath = null;
        this.lastOperation = null;
        this.streamDone = false;
        continue;
      }
      if (event.event === "delta") {
        this.applyDelta(event.json);
        changed = true;
      }
      if (event.done) this.streamDone = true;
    }

    return { events, changed, done: this.streamDone };
  }

  private applyDelta(value: unknown): void {
    if (!isRecord(value)) throw new Error("ChatGPT Web delta payload must be an object");
    const delta = value as DeltaV1Payload;
    const path = delta.p === undefined ? this.lastPath : delta.p;
    const operation = delta.o === undefined ? this.lastOperation : requireOperation(delta.o);
    if (typeof path !== "string" || operation === null) {
      throw new Error("ChatGPT Web delta requires a current or inherited path and operation");
    }
    if (typeof delta.c === "number") this.cursor = delta.c;
    this.lastPath = path;
    this.lastOperation = operation;
    this.applyAt(path, operation, delta.v);
  }

  private applyAt(path: string, operation: DeltaOperation, value: unknown): void {
    assertSafeValue(value);
    const segments = pointerSegments(path);
    if (segments.length === 0) {
      this.applyAtRoot(operation, value);
      return;
    }

    let parent = this.document;
    for (const segment of segments.slice(0, -1)) {
      if (Array.isArray(parent)) {
        parent = parent[arrayIndex(segment, parent.length, false)];
      } else if (isRecord(parent) && Object.hasOwn(parent, segment)) {
        parent = parent[segment];
      } else {
        throw new Error(`ChatGPT Web delta path does not exist: ${path}`);
      }
    }

    const key = segments[segments.length - 1];
    if (Array.isArray(parent)) {
      this.applyToArray(parent, key, operation, value);
      return;
    }
    if (!isRecord(parent)) throw new Error(`ChatGPT Web delta path is not mutable: ${path}`);
    this.applyToObject(parent, key, operation, value);
  }

  private applyAtRoot(operation: DeltaOperation, value: unknown): void {
    if (operation === "add" || operation === "replace") {
      this.document = cloneValue(value);
      return;
    }
    if (operation === "append") {
      this.document = appendValue(this.document, value);
      return;
    }
    if (operation !== "patch") throw new Error(`Unsupported delta operation at root: ${operation}`);
    if (!Array.isArray(value)) throw new Error("ChatGPT Web patch value must be an array");
    for (const entry of value) {
      if (!isRecord(entry) || typeof entry.p !== "string") {
        throw new Error("ChatGPT Web patch entry requires an explicit path and operation");
      }
      this.applyAt(entry.p, requireOperation(entry.o), entry.v);
    }
  }

  private applyToArray(
    target: unknown[],
    key: string,
    operation: DeltaOperation,
    value: unknown
  ): void {
    if (operation === "patch") throw new Error("Nested ChatGPT Web patch is unsupported");
    if (operation === "add") {
      target.splice(arrayIndex(key, target.length, true), 0, cloneValue(value));
      return;
    }
    const index = arrayIndex(key, target.length, false);
    if (operation === "remove") target.splice(index, 1);
    else target[index] = rewriteValue(operation, target[index], value);
  }

  private applyToObject(
    target: JsonRecord,
    key: string,
    operation: DeltaOperation,
    value: unknown
  ): void {
    if (operation === "patch") throw new Error("Nested ChatGPT Web patch is unsupported");
    if (operation !== "add" && !Object.hasOwn(target, key)) {
      throw new Error(`ChatGPT Web delta target does not exist: ${key}`);
    }
    if (operation === "remove") delete target[key];
    else target[key] = rewriteValue(operation, target[key], value);
  }
}

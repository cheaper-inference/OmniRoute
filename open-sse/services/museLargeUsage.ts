import { none } from "stream-chain/defs.js";
import { jsonParser, type Token } from "stream-json/core/parser.js";

// Large events are inspected provisionally. Only a completely valid, bounded JSON document can
// supply a reading. Unknown values are validated but never assembled into an object.
const MAX_DEPTH = 64;
const MAX_SCALAR = 4096;
const allowed: Record<string, Set<string>> = {
  root: new Set(["type", "subscription"]),
  subscription: new Set(["tier", "window", "weekly"]),
  window: new Set(["used_percent", "resets_at", "window_duration_mins"]),
  weekly: new Set(["used_percent", "resets_at", "window_duration_mins"]),
};

type Frame = { target: Record<string, unknown> | null; kind: string; key: string };

export const INDETERMINATE = Symbol("indeterminate usage observation");
export function largeUsageObserver(): { write: (text: string) => void; finish: () => unknown } {
  const parser = jsonParser({ packValues: false, maxDepth: MAX_DEPTH });
  const root: Record<string, unknown> = {};
  const stack: Frame[] = [];
  let scalar = "";
  let scalarOverflow = false;
  let inKey = false;
  let eventName: string | null = null;
  let linePrefix = "";
  let lineKind: "pending" | "data" | "event" | "other" = "pending";
  let eventText = "";
  let eventInvalid = false;
  let dataStart = true;
  let hasData = false;
  let trailingCR = false;
  let failed = false;
  let rootObject = false;

  function assign(value: unknown): void {
    const frame = stack[stack.length - 1];
    if (frame?.target && allowed[frame.kind]?.has(frame.key)) frame.target[frame.key] = value;
  }
  function token(t: Token): void {
    switch (t.name) {
      case "startObject": {
        const parent = stack[stack.length - 1];
        if (!parent && !rootObject) {
          rootObject = true;
          stack.push({ target: root, kind: "root", key: "" });
          break;
        }
        const kind = parent?.key;
        const keep =
          !!parent?.target &&
          ((parent.kind === "root" && kind === "subscription") ||
            (parent.kind === "subscription" && (kind === "window" || kind === "weekly")));
        const target = keep ? {} : null;
        assign(target);
        stack.push({ target, kind: kind || "", key: "" });
        break;
      }
      case "startArray":
        assign(null);
        stack.push({ target: null, kind: "", key: "" });
        break;
      case "endObject":
      case "endArray":
        stack.pop();
        break;
      case "startKey":
      case "startString":
      case "startNumber":
        inKey = t.name === "startKey";
        scalar = "";
        scalarOverflow = false;
        break;
      case "stringChunk":
      case "numberChunk":
        if (!scalarOverflow) {
          if (scalar.length + t.value.length > MAX_SCALAR) {
            scalar = "";
            scalarOverflow = true;
          } else scalar += t.value;
        }
        break;
      case "endKey":
        if (stack.length) stack[stack.length - 1].key = scalarOverflow ? "" : scalar;
        inKey = false;
        break;
      case "endString":
        if (!inKey) assign(scalarOverflow ? null : scalar);
        break;
      case "endNumber":
        assign(scalarOverflow ? null : Number(scalar));
        break;
      case "trueValue":
      case "falseValue":
      case "nullValue":
        assign(t.value);
        break;
    }
  }
  function feed(text: string): void {
    if (failed || !text) return;
    try {
      for (let i = 0; i < text.length; i += 4096) {
        const result = parser(text.slice(i, i + 4096));
        if (result !== none) for (const t of result.values) token(t);
      }
    } catch {
      // Malformed or over-depth events are not quota evidence.
      failed = true;
    }
  }
  function content(text: string): void {
    if (lineKind === "event") {
      if (!eventInvalid) {
        const name = "response.subscription_usage";
        for (const char of text) {
          if (!eventText && !char.trim()) continue;
          if (eventText.length < name.length) {
            eventText += char;
            if (!name.startsWith(eventText)) eventInvalid = true;
          } else if (char.trim()) {
            eventInvalid = true;
          }
        }
      }
    } else if (lineKind === "data") {
      if (dataStart) {
        text = text.trimStart();
        if (!text) return;
        dataStart = false;
      }
      feed(text);
    }
  }
  function lineEnd(): void {
    if (lineKind === "event") eventName = eventInvalid ? "" : eventText;
    else if (lineKind === "data") {
      hasData = true;
    }
    linePrefix = "";
    lineKind = "pending";
    eventText = "";
    eventInvalid = false;
    dataStart = true;
  }
  function write(text: string): void {
    if (trailingCR) {
      text = `\r${text}`;
      trailingCR = false;
    }
    if (text.endsWith("\r")) {
      trailingCR = true;
      text = text.slice(0, -1);
    }
    for (let pos = 0; pos < text.length;) {
      const end = text.indexOf("\n", pos);
      let part = text.slice(pos, end < 0 ? text.length : end);
      if (end >= 0 && part.endsWith("\r")) part = part.slice(0, -1);
      if (lineKind === "pending") {
        const take = Math.min(6 - linePrefix.length, part.length);
        linePrefix += part.slice(0, take);
        part = part.slice(take);
        if (linePrefix.startsWith("data:")) {
          lineKind = "data";
          if (hasData) feed("\n");
          content(linePrefix.slice(5));
        } else if (linePrefix.startsWith("event:")) {
          lineKind = "event";
        } else if (linePrefix.length === 6) lineKind = "other";
      }
      content(part);
      if (end < 0) break;
      lineEnd();
      pos = end + 1;
    }
  }
  return {
    write,
    finish() {
      if (lineKind === "event") eventName = eventInvalid ? "" : eventText;
      if (eventName !== null && eventName !== "response.subscription_usage") return null;
      if (failed) return INDETERMINATE;
      try {
        const result = (parser as (value: string | typeof none) => ReturnType<typeof parser>)(none);
        if (result !== none) for (const t of result.values) token(t);
        return rootObject ? root : null;
      } catch {
        return INDETERMINATE;
      }
    },
  };
}

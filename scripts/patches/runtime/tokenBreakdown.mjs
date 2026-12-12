import { Worker, isMainThread, parentPort } from "node:worker_threads";
import { createRequire } from "node:module";

const MAX_BODY = 8 * 1024 * 1024;
const CATEGORIES = [
  "instructions",
  "toolDefinitions",
  "userMessages",
  "assistantMessages",
  "toolCalls",
  "toolOutputs",
  "other",
];
const OUTPUT_SOURCES = [
  "fileReads",
  "localSearch",
  "shellCommands",
  "mcpResults",
  "otherOrUnknown",
];
const STATES = new Set([
  "invalid_json",
  "unsupported_body",
  "tokenizer_unavailable",
  "count_failed",
]);
const safeNumber = (x) => Number.isSafeInteger(x) && x >= 0;

// A single worker/no queue keeps diagnostic CPU and retained prompt memory bounded.
// No request contents, model-supplied names or exception messages cross back to the sink.
export function createTokenBreakdownObserver({ emit, timeoutMs = 5000, cooldownMs = 1000 } = {}) {
  let worker = null,
    current = null,
    timer = null,
    stopped = false,
    terminating = false,
    retryAt = 0,
    termination = Promise.resolve();
  const send = (row) => {
    try {
      emit?.({ phase: "token_breakdown", ...row });
    } catch {
      /* observation only */
    }
  };
  const fail = (state) => {
    if (current !== null) send({ id: current, state });
    current = null;
    clearTimeout(timer);
    timer = null;
    stopped =
      state === "stopped" || state === "tokenizer_unavailable" || state === "invalid_result";
    if (!stopped) retryAt = Date.now() + cooldownMs;
    if (worker) {
      const failed = worker;
      worker = null;
      terminating = true;
      termination = failed
        .terminate()
        .catch(() => {})
        .finally(() => {
          terminating = false;
        });
    }
  };
  const start = () => {
    worker = new Worker(new URL(import.meta.url), {
      execArgv: [],
      env: {},
      stdout: true,
      stderr: true,
      resourceLimits: { maxOldGenerationSizeMb: 128, maxYoungGenerationSizeMb: 16 },
    });
    worker.stdout.resume();
    worker.stderr.resume();
    const active = worker;
    worker.on("error", () => {
      if (worker === active) fail("worker_error");
    });
    worker.on("exit", () => {
      if (!stopped && worker === active) fail("worker_exit");
    });
    worker.on("message", (row) => {
      if (current === null) return;
      const id = current;
      if (row?.state !== "estimated") {
        fail(STATES.has(row?.state) ? row.state : "invalid_result");
        return;
      }
      const categories = {};
      for (const name of CATEGORIES) {
        const v = row.categories?.[name];
        if (!v || !["tokens", "bytes", "parts"].every((k) => safeNumber(v[k]))) {
          fail("invalid_result");
          return;
        }
        categories[name] = { tokens: v.tokens, bytes: v.bytes, parts: v.parts };
      }
      const toolOutputSources = {};
      for (const name of OUTPUT_SOURCES) {
        const v = row.toolOutputSources?.[name];
        if (!v || !["tokens", "bytes", "parts"].every((k) => safeNumber(v[k]))) {
          fail("invalid_result");
          return;
        }
        toolOutputSources[name] = { tokens: v.tokens, bytes: v.bytes, parts: v.parts };
      }
      if (
        ["tokens", "bytes", "parts"].some(
          (k) =>
            Object.values(toolOutputSources).reduce((n, v) => n + v[k], 0) !==
            categories.toolOutputs[k]
        )
      ) {
        fail("invalid_result");
        return;
      }
      if (
        ![
          row.omittedMediaParts,
          row.chunkedParts,
          row.durationMs,
          row.heuristicChars,
          row.exactTokenizedChars,
        ].every(safeNumber)
      ) {
        fail("invalid_result");
        return;
      }
      clearTimeout(timer);
      timer = null;
      current = null;
      // Captured worker stdout/stderr can keep a MessagePort alive despite unref.
      // Reap after every job instead of keeping an idle prompt-bearing worker.
      const finished = worker;
      worker = null;
      terminating = true;
      termination = finished
        .terminate()
        .catch(() => {})
        .finally(() => {
          terminating = false;
        });
      send({
        id,
        state: "estimated",
        encoding: "o200k_base",
        exactProviderCount: false,
        method: row.heuristicChars ? "bounded_mixed_estimate" : "chunked_visible_fields",
        categories,
        toolOutputSources,
        heuristicChars: row.heuristicChars,
        exactTokenizedChars: row.exactTokenizedChars,
        estimatedTokens: Object.values(categories).reduce((n, v) => n + v.tokens, 0),
        omittedMediaParts: row.omittedMediaParts,
        chunkedParts: row.chunkedParts,
        durationMs: row.durationMs,
      });
    });
  };
  return {
    submit(id, buffer) {
      if (stopped) {
        send({ id, state: "disabled" });
        return false;
      }
      if (!(buffer instanceof Uint8Array) || buffer.byteLength > MAX_BODY) {
        send({ id, state: "oversized" });
        return false;
      }
      if (current !== null || terminating) {
        send({ id, state: "busy" });
        return false;
      }
      if (Date.now() < retryAt) {
        send({ id, state: "cooldown" });
        return false;
      }
      current = id;
      try {
        if (!worker) start();
        worker.ref();
        timer = setTimeout(() => fail("timeout"), timeoutMs);
        // Copy only this bounded body; never transfer Undici-owned or pooled buffers.
        const data = Uint8Array.from(buffer);
        worker.postMessage(data, [data.buffer]);
        return true;
      } catch {
        fail("worker_error");
        return false;
      }
    },
    async stop() {
      if (!stopped) fail("stopped");
      await termination;
    },
  };
}

export function getToolDefinitions(body) {
  const tools = Array.isArray(body?.tools) ? body.tools.slice() : [];
  for (const item of Array.isArray(body?.input) ? body.input : []) {
    if (item?.type !== "additional_tools" || !Array.isArray(item.tools)) continue;
    for (const tool of item.tools) tools.push(tool);
  }
  return tools;
}

function countBody(body, encoder) {
  const categories = Object.fromEntries(
    CATEGORIES.map((k) => [k, { tokens: 0, bytes: 0, parts: 0 }])
  );
  const toolOutputSources = Object.fromEntries(
    OUTPUT_SOURCES.map((k) => [k, { tokens: 0, bytes: 0, parts: 0 }])
  );
  const calls = new Map();
  const validId = (id) => typeof id === "string" && id.length > 0 && id.length <= 512;
  const sourceOf = (name) => {
    if (typeof name !== "string" || name.length > 256) return "otherOrUnknown";
    const n = name.startsWith("functions.") ? name.slice(10) : name;
    if (/^mcp__[A-Za-z0-9_-]+__[A-Za-z0-9_-]+$/.test(n)) return "mcpResults";
    if (n === "Read") return "fileReads";
    if (n === "Grep" || n === "Glob") return "localSearch";
    return n === "Bash" ? "shellCommands" : "otherOrUnknown";
  };
  const remember = (id, name) => {
    if (!validId(id)) return;
    // Duplicate IDs are ambiguous; never overwrite one source with another.
    if (calls.has(id)) calls.set(id, "otherOrUnknown");
    else if (calls.size < 16384) calls.set(id, sourceOf(name));
  };
  const lookup = (id) => (validId(id) ? (calls.get(id) ?? "otherOrUnknown") : "otherOrUnknown");
  let omittedMediaParts = 0,
    chunkedParts = 0,
    heuristicChars = 0,
    exactTokenizedChars = 0;
  const started = Date.now();
  const count = (category, value, source = "otherOrUnknown") => {
    if (value === null || value === undefined || value === "") return;
    const raw = typeof value === "string" ? value : JSON.stringify(value);
    const text = raw.replace(/data:[^\s;,]+;base64,[A-Za-z0-9+/=]+/g, () => {
      omittedMediaParts++;
      return "";
    });
    const item = categories[category],
      beforeTokens = item.tokens;
    item.parts++;
    item.bytes += Buffer.byteLength(text);
    // Bounded BPE calls avoid quadratic time on long repeated/base64-like strings.
    // Boundary merges differ from full rendering, hence the explicit estimate label.
    if (text.length > 1024) chunkedParts++;
    for (let i = 0; i < text.length;) {
      if (exactTokenizedChars >= 262144 || Date.now() - started >= 1500) {
        const rest = text.length - i;
        heuristicChars += rest;
        item.tokens += Math.ceil(rest / 4);
        break;
      }
      let end = Math.min(i + 1024, text.length, i + 262144 - exactTokenizedChars);
      if (end < text.length && /[\uD800-\uDBFF]/.test(text[end - 1])) end--;
      if (end === i) {
        const rest = text.length - i;
        heuristicChars += rest;
        item.tokens += Math.ceil(rest / 4);
        break;
      }
      item.tokens += encoder.encode(text.slice(i, end), [], []).length;
      exactTokenizedChars += end - i;
      i = end;
    }
    if (category === "toolOutputs") {
      const target = toolOutputSources[source];
      target.tokens += item.tokens - beforeTokens;
      target.bytes += Buffer.byteLength(text);
      target.parts++;
    }
  };
  const content = (category, value, source = "otherOrUnknown") => {
    if (typeof value === "string") {
      count(category, value, source);
      return;
    }
    if (!Array.isArray(value)) {
      if (value != null) omittedMediaParts++;
      return;
    }
    for (const part of value) {
      if (typeof part === "string") count(category, part, source);
      else if (
        part &&
        ["text", "input_text", "output_text", "summary_text", "reasoning_text"].includes(
          part.type
        ) &&
        typeof part.text === "string"
      )
        count(category, part.text, source);
      else if (part?.type === "tool_use") {
        remember(part.id, part.name);
        count("toolCalls", { name: part.name, input: part.input });
      } else if (part?.type === "tool_result")
        content("toolOutputs", part.content, lookup(part.tool_use_id));
      else omittedMediaParts++;
    }
  };
  content("instructions", body.instructions);
  for (const tool of getToolDefinitions(body)) count("toolDefinitions", tool);
  const items = Array.isArray(body.input)
    ? body.input
    : Array.isArray(body.messages)
      ? body.messages
      : [];
  if (typeof body.input === "string") content("userMessages", body.input);
  for (const item of items) {
    if (typeof item === "string") {
      content("userMessages", item);
      continue;
    }
    if (!item || typeof item !== "object") continue;
    if (["function_call", "custom_tool_call"].includes(item.type)) {
      remember(item.call_id, item.name);
      count("toolCalls", { name: item.name, arguments: item.arguments, input: item.input });
    } else if (["function_call_output", "custom_tool_call_output"].includes(item.type)) {
      content("toolOutputs", item.output, lookup(item.call_id));
    } else if (item.type === "reasoning") {
      content("assistantMessages", item.content);
      content("assistantMessages", item.summary);
      if (item.encrypted_content) omittedMediaParts++;
    } else {
      const category = ["system", "developer"].includes(item.role)
        ? "instructions"
        : ["tool", "function"].includes(item.role)
          ? "toolOutputs"
          : item.role === "user"
            ? "userMessages"
            : item.role === "assistant"
              ? "assistantMessages"
              : "other";
      content(
        category,
        item.content,
        category === "toolOutputs" ? lookup(item.tool_call_id) : "otherOrUnknown"
      );
      for (const call of Array.isArray(item.tool_calls) ? item.tool_calls : []) {
        if (!call || typeof call !== "object") continue;
        remember(call.id, call.function?.name ?? call.name);
        count("toolCalls", call.function ?? call);
      }
      if (item.function_call) count("toolCalls", item.function_call);
    }
  }
  return {
    categories,
    toolOutputSources,
    omittedMediaParts,
    chunkedParts,
    heuristicChars,
    exactTokenizedChars,
  };
}

if (!isMainThread && parentPort) {
  let encoder;
  parentPort.on("message", (bytes) => {
    const started = Date.now();
    try {
      if (!(bytes instanceof Uint8Array) || bytes.byteLength > MAX_BODY) {
        parentPort.postMessage({ state: "unsupported_body" });
        return;
      }
      let body;
      try {
        body = JSON.parse(Buffer.from(bytes).toString("utf8"));
      } catch {
        parentPort.postMessage({ state: "invalid_json" });
        return;
      }
      if (!body || typeof body !== "object" || Array.isArray(body)) {
        parentPort.postMessage({ state: "unsupported_body" });
        return;
      }
      if (!encoder) {
        try {
          encoder = createRequire(import.meta.url)("tiktoken").get_encoding("o200k_base");
        } catch {
          parentPort.postMessage({ state: "tokenizer_unavailable" });
          return;
        }
      }
      parentPort.postMessage({
        state: "estimated",
        ...countBody(body, encoder),
        durationMs: Date.now() - started,
      });
    } catch {
      parentPort.postMessage({ state: "count_failed" });
    } finally {
      bytes.fill(0);
    }
  });
  parentPort.on("close", () => encoder?.free());
}

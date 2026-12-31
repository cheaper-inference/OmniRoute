import { packedEntries } from "../../services/compression/engines/appendPreservingCcr/packedIndex.ts";
import { createHash } from "node:crypto";

import type { Decision, Result } from "@/lib/db/rolloverReport";

import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Optional local Strata tokenizer for accounting only. Never derive a path from
// a request. Unknown models and non-text messages keep the gateway estimator.
type TextCount = (s: string) => number;
let configured: { provider: string; model: string; count: TextCount } | null | undefined;
export function modelCounter(scope: unknown[] | null): TextCount | undefined {
  if (!scope || !process.env.DATA_DIR) return;
  if (configured === undefined) {
    configured = null;
    try {
      const cfg = JSON.parse(
        readFileSync(join(process.env.DATA_DIR, "grevcaching-tokenizer.json"), "utf8")
      );
      if (
        typeof cfg.provider !== "string" ||
        typeof cfg.model !== "string" ||
        typeof cfg.directory !== "string"
      )
        return;
      const read = (file: string) => readFileSync(join(cfg.directory, file), "utf8");
      const spec = JSON.parse(read("tokenizer.json"));
      if (spec.model !== "gpt2" || typeof spec.pre_pattern !== "string") return;
      const vocab = JSON.parse(read("vocab.json"));
      const merges = read("merges.txt")
        .trim()
        .split(/\r?\n/)
        .map((line) => line.split(" "));
      if (merges.length !== spec.n_merges || Object.keys(vocab).length !== spec.vocab_size) return;
      const { Tokenizer } = createRequire(import.meta.url)("@huggingface/tokenizers");
      const tokenizer = new Tokenizer(
        {
          decoder: { type: "ByteLevel" },
          normalizer: null,
          post_processor: null,
          added_tokens: [],
          model: { type: "BPE", vocab, merges, ignore_merges: spec.ignore_merges === true },
          pre_tokenizer: {
            type: "Sequence",
            pretokenizers: [
              {
                type: "Split",
                pattern: { Regex: spec.pre_pattern },
                behavior: "Isolated",
                invert: false,
              },
              { type: "ByteLevel", add_prefix_space: false, use_regex: false },
            ],
          },
        },
        {}
      );
      const counts = new Map<string, number>();
      configured = {
        provider: cfg.provider,
        model: cfg.model,
        count: (s: string) => {
          const digest = createHash("sha256").update(s).digest("hex");
          const cached = counts.get(digest);
          if (cached != null) return cached;
          const n = tokenizer.encode(s).ids.length;
          if (counts.size >= 4096) counts.delete(counts.keys().next().value!);
          counts.set(digest, n);
          return n;
        },
      };
    } catch {
      /* Optional configuration or tokenizer unavailable. */
    }
  }
  if (configured && scope[1] === configured.provider && scope[2] === configured.model)
    return configured.count;
}
type Obj = Record<string, unknown>;
const record = (v: unknown): Obj => (v && typeof v === "object" ? (v as Obj) : {});
const list = (v: unknown): Obj[] => (Array.isArray(v) ? v.map(record) : []);
const number = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 ? Math.round(v) : null;
function parts(m: Obj) {
  return [
    ...list(m.tool_calls),
    ...list(m.content).filter((c) => c.type === "tool_use"),
    ...(m.function_call ? [m.function_call] : []),
  ];
}
function fetchTool(calls: unknown[]) {
  return calls
    .map(record)
    .some((c) => (record(c.function).name ?? c.name) === "grevcaching_retrieve");
}
export function priorFetch(body: Obj) {
  const history = list(body.messages ?? body.input);
  for (let i = history.length - 1; i >= 0; i--) {
    const m = history[i];
    if (m.role === "user" && !list(m.content).some((c) => c.type === "tool_result")) break;
    if (fetchTool(parts(m)) || (m.type === "function_call" && fetchTool([m]))) return true;
  }
  return false;
}
export function markerCount(body: Obj) {
  let n = 0;
  for (const m of list(body.messages ?? body.input)) {
    const c = m.content;
    if (m.role !== "assistant") continue;
    const packed = packedEntries(
      typeof c === "string"
        ? c
        : list(c)
            .map((p) => p.text)
            .join("")
    );
    if (packed.length) {
      n += packed.length;
      continue;
    }
    if (
      typeof c === "string"
        ? c.startsWith("[CCR retrieve hash=")
        : list(c).some(
            (p) => typeof p.text === "string" && p.text.startsWith("[CCR retrieve hash=")
          )
    )
      n++;
  }
  return n;
}
function text(v: unknown): boolean {
  return typeof v === "string"
    ? !!v.trim()
    : list(v).some(
        (x) =>
          (x.type === "text" || x.type === "output_text") &&
          typeof x.text === "string" &&
          !!x.text.trim()
      );
}
function isDirectOutput(outputs: Obj[]) {
  return (
    outputs.every((o) => o.type === "message" || o.type === "reasoning") &&
    outputs.some((o) => o.type === "message" && text(o.content))
  );
}
function classify(value: unknown): Decision {
  const r = record(value),
    choices = list(r.choices),
    first = choices[0],
    msg = record(first?.message);
  const outputs = list(r.output);
  const calls = [
    ...choices.flatMap((c) => parts(record(c.message))),
    ...parts(r),
    ...outputs.filter((o) => o.type === "function_call"),
  ];
  if (fetchTool(calls)) return "fetch";
  if (calls.length || first?.finish_reason === "tool_calls" || r.stop_reason === "tool_use")
    return "other";
  if (choices.length === 1 && first.finish_reason === "stop" && text(msg.content) && !msg.refusal)
    return "direct";
  if (r.stop_reason === "end_turn" && text(r.content)) return "direct";
  if (r.status === "completed" && isDirectOutput(outputs)) return "direct";
  return "unknown";
}
function usageData(u: Obj, internal: boolean, failed: boolean) {
  return {
    completion:
      internal || failed || u.estimated === true
        ? null
        : number(u.completion_tokens ?? u.output_tokens),
    prompt: internal || u.estimated === true ? null : number(u.prompt_tokens ?? u.input_tokens),
    cache:
      internal || u.estimated === true
        ? null
        : number(
            u.cache_read_input_tokens ??
              u.cached_tokens ??
              record(u.prompt_tokens_details).cached_tokens ??
              record(u.input_tokens_details).cached_tokens
          ),
  };
}
export function observation(
  body: unknown,
  usage: unknown,
  ttft: unknown,
  failed = false,
  followup = false,
  internal = false
): Result {
  const u = record(usage),
    outcome = classify(body);
  return {
    outcome: failed
      ? "failed"
      : followup
        ? "followup"
        : internal && outcome !== "fetch"
          ? "unknown"
          : outcome,
    ...usageData(u, internal, failed),
    ttft: number(ttft),
  };
}

// Link only successive requests within one principal, conversation, provider and model.
// Keep identifiers and marker identities in memory only. An overlapping request has no baseline.
type Previous = {
  markers: string[];
  sizes: number[];
  retainedAtCut?: number;
  window: number | null;
  waiting: boolean;
  overlap: boolean;
};
const histories = new Map<string, Previous>();
export function resetWindowHistory() {
  histories.clear();
}

type Measure = (m: Obj) => number;
function markerContent(m: Obj) {
  return typeof m.content === "string"
    ? m.content
    : list(m.content)
        .map((p) => p.text)
        .join("");
}
function recordPacked(
  packed: ReturnType<typeof packedEntries>,
  cost: number,
  markers: string[],
  weights: number[]
) {
  let originalChars = 0;
  for (const [i, entry] of packed.entries()) {
    markers.push(entry.hash);
    originalChars += entry.chars;
    weights.push(i === 0 ? cost : 0);
  }
  return originalChars;
}
function readMarkers(body: Obj, measure: Measure) {
  const markers: string[] = [],
    weights: number[] = [];
  let referenceChars = 0,
    packedReferences = 0;
  const packedSizes: number[] = [];
  let originalChars = 0,
    instruction = 0;
  for (const m of list(body.messages ?? body.input)) {
    const c = markerContent(m);
    if (m.role === "system" && c.startsWith("[CCR context rollover]")) {
      instruction += measure(m);
      referenceChars += c.length;
    }
    const packed = m.role === "assistant" ? packedEntries(c) : [];
    if (packed.length) {
      referenceChars += c.length;
      const cost = measure(m);
      originalChars += recordPacked(packed, cost, markers, weights);
      packedSizes.push(packed.length);
      packedReferences += packed.length;
      continue;
    }
    const match = m.role === "assistant" && /^\[CCR retrieve hash=([^ \]]+) chars=(\d+)\]/.exec(c);
    if (!match) continue;
    markers.push(match[1]);
    referenceChars += c.length;
    weights.push(measure(m));
    originalChars += Number(match[2]);
  }

  return {
    markers,
    weights,
    referenceChars,
    originalChars,
    packedReferences,
    packedSizes,
    instruction,
  };
}
function markerChanges(last: Previous | undefined, markers: string[]) {
  // Repeated markers are still present in the current prompt. Group only newly appended
  // references as the next rollover, never count the same old batch twice.
  const extendsLast =
    !!last &&
    last.markers.length <= markers.length &&
    last.markers.every((m, i) => m === markers[i]);
  // A front trim can hide the first tags for one request. Only carry the
  // original boundaries forward if every visible hash matches the exact suffix.
  // Never put a missing tag back into the prompt or count it as currently visible.
  const gap = last ? last.markers.length - markers.length : 0;
  const missing =
    last && gap > 0 && markers.length > 0 && markers.every((m, i) => m === last.markers[gap + i])
      ? gap
      : 0;
  const sizes = last && (extendsLast || missing) ? [...last.sizes] : [];
  const added = missing ? 0 : markers.length - (extendsLast ? last.markers.length : 0);
  if (added) sizes.push(added);

  return { sizes, extendsLast, missing, added };
}
function groupWeights(
  sizes: number[],
  missing: number,
  { packedReferences, packedSizes, weights, instruction }: ReturnType<typeof readMarkers>
) {
  // The ledger still tracks every leaf hash. Only the display boundaries fold.
  if (packedReferences && !missing) {
    let remaining = packedReferences;
    const tail: number[] = [];
    for (const size of sizes) {
      if (size > remaining) tail.push(size - remaining);
      remaining = Math.max(0, remaining - size);
    }
    sizes.splice(0, sizes.length, ...packedSizes, ...tail);
  }
  if (weights.length) weights[0] += instruction;
  let offset = -missing;
  const rolloverGroups: number[] = [];
  for (const n of sizes) {
    const start = Math.max(0, offset);
    offset += n;
    if (offset > start)
      rolloverGroups.push(weights.slice(start, offset).reduce((a, b) => a + b, 0));
  }

  return rolloverGroups;
}
function retained(body: Obj, measure: Measure) {
  const messages = list(body.messages);
  const current = messages.findLastIndex((m) => m.role === "user");
  if (current >= 0) {
    const history = messages
      .slice(0, current)
      .filter(
        (m) =>
          m.role !== "system" &&
          m.role !== "developer" &&
          !(
            m.role === "assistant" &&
            typeof m.content === "string" &&
            (m.content.startsWith("[CCR retrieve hash=") ||
              m.content.startsWith("[CCR packed index]"))
          )
      );
    return history.reduce((n, m) => n + measure(m), 0);
  }
}
function finishWindow(key: string | null, state: Previous, last: Previous | undefined, r: Result) {
  if (!state.waiting) return;
  state.waiting = false;
  if (
    r.outcome === "failed" &&
    key &&
    histories.get(key) === state &&
    last &&
    !last.waiting &&
    !state.overlap
  ) {
    histories.set(key, last);
    return;
  }
  if (!state.overlap && r.outcome !== "failed" && r.prompt && r.completion != null)
    state.window = r.prompt + r.completion;
}
function rememberWindow(key: string, state: Previous) {
  histories.delete(key);
  histories.set(key, state);
  if (histories.size > 512) histories.delete(histories.keys().next().value!);
}
function compareHistory(
  last: Previous | undefined,
  markers: string[],
  body: Obj,
  measure: Measure
) {
  const { extendsLast, missing, sizes, added } = markerChanges(last, markers);
  const comparable = last && !last.waiting && (extendsLast || missing) && !added;
  const priorWindow = comparable ? last.window : null;
  // Use the direct messages themselves. The difference between provider
  // usage and the tag estimate also includes tools, instructions and tokenization error.
  let retainedAtCut = extendsLast || missing ? last?.retainedAtCut : undefined;

  if (added) retainedAtCut = retained(body, measure);
  const state: Previous = {
    retainedAtCut,
    markers: last && missing ? last.markers : markers,
    sizes,
    window: null,
    waiting: true,
    overlap: !!last?.waiting,
  };
  return { sizes, missing, added, priorWindow, state };
}
export function startWindow(
  scope: unknown[] | null,
  body: Obj,
  estimate: (v: unknown) => number,
  count?: TextCount
) {
  const key = scope ? createHash("sha256").update(JSON.stringify(scope)).digest("hex") : null;
  const last = key ? histories.get(key) : undefined;

  const measure = (m: Obj) => {
    count ??= modelCounter(scope);
    if (count && typeof m.content === "string" && !m.tool_calls && !m.function_call) {
      try {
        // Approximate role and message delimiters separately from the text.
        return count(m.content) + 5;
      } catch {
        /* A malformed input must not break the report. */
      }
    }
    return estimate([m]);
  };

  const batch = readMarkers(body, measure);
  const { markers, referenceChars, originalChars, packedReferences, packedSizes } = batch;
  const { sizes, missing, added, priorWindow, state } = compareHistory(
    last,
    markers,
    body,
    measure
  );
  const { retainedAtCut } = state;
  const rolloverGroups = groupWeights(sizes, missing, batch);
  if (key) rememberWindow(key, state);
  return {
    snapshot: {
      ...(key ? { chatKey: key.slice(0, 32) } : {}),
      rolloverGroups,
      ...(retainedAtCut != null && markers.length ? { retainedAtCut } : {}),
      ...(packedReferences ? { packedReferences, packedGroups: packedSizes.length } : {}),
      originalChars,
      referenceChars,
      newReferences: added,
      priorWindow,
    },
    finish(r: Result) {
      finishWindow(key, state, last, r);
    },
  };
}

/**
 * Opt-in (GEMINI_CONTINUATION_RESEND_ENABLED, default off) resend for Gemini 4 long answers.
 *
 * A streamed Gemini 4 request that reaches its per-request output cap with budget left ends with
 * finishReason CONTINUATION and a candidate `continuationToken`. The client must resend the same
 * body with that token or the answer is cut (Gemini API long decode; OpenCode 2.4.5
 * `packages/ai/src/protocols/gemini.ts`). This wrapper holds that terminal, resends once per
 * segment through the same executor and connection, and splices the segments into one stream with
 * one final finishReason. Usage: prompt counts stay the first segment's, output counts add up.
 * A missing token, a failed resend or the segment cap ends the answer with that segment's own
 * terminal frame (its finishReason stays CONTINUATION); once an earlier segment was held, the
 * usage of all segments is merged into that frame. A first segment that is not resumed is
 * delivered byte for byte.
 * shortcut: no resume of a dropped stream from its checkpoint token and no non-streaming
 * resend; extend when a measured failure needs either.
 */
import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";
import { encodeEvent, parseEvent, takeEvents } from "./streamLengthContinuation.ts";
import { isGemini4PlusModel } from "./thinkingBudget.ts";

export const GEMINI_CONTINUATION_FLAG = "GEMINI_CONTINUATION_RESEND_ENABLED";
export const GEMINI_MAX_CONTINUATIONS = 8;

type Json = Record<string, unknown>;

const isRecord = (v: unknown): v is Json => !!v && typeof v === "object" && !Array.isArray(v);
const num = (v: unknown) => (typeof v === "number" ? v : 0);

function firstCandidate(json: Json | null): Json | null {
  const first = Array.isArray(json?.candidates) ? json.candidates[0] : null;
  return isRecord(first) ? first : null;
}

function mergeUsage(first: Json, later: Json): Json {
  const out: Json = { ...first };
  for (const key of ["candidatesTokenCount", "thoughtsTokenCount"]) {
    if (key in later) out[key] = num(first[key]) + num(later[key]);
  }
  if (typeof first.totalTokenCount === "number") {
    out.totalTokenCount =
      first.totalTokenCount + num(later.candidatesTokenCount) + num(later.thoughtsTokenCount);
  }
  return out;
}

type Reopen = (body: Json, signal: AbortSignal) => Promise<ReadableStream<Uint8Array> | null>;

type Segment = { candidate: Json; json: Json; token: string; finish: string; usage: Json };

function readSegment(raw: string): Segment | null {
  const { json } = parseEvent(raw);
  const candidate = firstCandidate(json);
  if (!json || !candidate) return null;
  const token = typeof candidate.continuationToken === "string" ? candidate.continuationToken : "";
  const finish =
    typeof candidate.finishReason === "string" ? candidate.finishReason.toUpperCase() : "";
  return {
    candidate,
    json,
    token,
    finish,
    usage: isRecord(json.usageMetadata) ? json.usageMetadata : {},
  };
}

/** The held CONTINUATION frame without its finish reason, token and usage. */
function heldFrame({ candidate, json }: Segment): string {
  const { finishReason: _f, continuationToken: _t, ...kept } = candidate;
  const { usageMetadata: _u, ...rest } = json;
  return encodeEvent({ ...rest, candidates: [kept] });
}

export function wrapGeminiContinuation(
  source: ReadableStream<Uint8Array>,
  upstreamBody: Json,
  options: { signal: AbortSignal; reopen: Reopen }
): ReadableStream<Uint8Array> {
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let reader = source.getReader();
  let buffer = "";
  let hops = 0;
  let heldUsage: Json | null = null;

  /** One event of the current segment: its bytes for the client, or a switch to the next segment. */
  async function handle(raw: string): Promise<{ out: string; switched: boolean }> {
    const segment = readSegment(raw);
    if (segment?.finish === "CONTINUATION" && segment.token && hops < GEMINI_MAX_CONTINUATIONS) {
      const next = await options.reopen(
        { ...upstreamBody, continuationToken: segment.token },
        options.signal
      );
      if (next) {
        hops++;
        heldUsage = heldUsage ? mergeUsage(heldUsage, segment.usage) : segment.usage;
        void reader.cancel().catch(() => {});
        reader = next.getReader();
        buffer = "";
        return { out: heldFrame(segment), switched: true };
      }
    }
    // A segment that ends the answer and is not resumed (STOP, or CONTINUATION at the cap, with no
    // token, or after a failed resend): the usage of the held segments joins its terminal frame.
    // With nothing held (a first segment) the frame goes on as it came, byte for byte.
    if (segment && segment.finish && heldUsage) {
      const usageMetadata = mergeUsage(heldUsage, segment.usage);
      heldUsage = null;
      return { out: encodeEvent({ ...segment.json, usageMetadata }), switched: false };
    }
    return { out: raw, switched: false };
  }

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) {
          if (buffer) controller.enqueue(encoder.encode(buffer));
          controller.close();
          return;
        }
        buffer += decoder.decode(value, { stream: true });
        const taken = takeEvents(buffer);
        buffer = taken.rest;
        let out = "";
        for (const raw of taken.events) {
          const step = await handle(raw);
          out += step.out;
          if (step.switched) break;
        }
        if (out) {
          controller.enqueue(encoder.encode(out));
          return;
        }
      }
    },
    cancel(reason) {
      return reader.cancel(reason);
    },
  });
}

export function maybeWrapGeminiContinuation(args: {
  stream: ReadableStream<Uint8Array>;
  targetFormat: string;
  provider: string;
  model: string;
  upstreamBody: unknown;
  signal: AbortSignal;
  reopen: Reopen;
}): ReadableStream<Uint8Array> {
  const { stream, targetFormat, provider, model, upstreamBody, signal, reopen } = args;
  if (targetFormat !== "gemini" || (provider !== "gemini" && provider !== "vertex")) return stream;
  if (!isGemini4PlusModel(model) || !isRecord(upstreamBody)) return stream;
  if (!isRegisteredFeatureFlagEnabled(GEMINI_CONTINUATION_FLAG)) return stream;
  return wrapGeminiContinuation(stream, upstreamBody, { signal, reopen });
}

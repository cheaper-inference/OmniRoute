import { Buffer } from "node:buffer";
import { StringDecoder } from "node:string_decoder";

import { ChatGptWebDeltaV1Decoder } from "./chatgptWebDeltaV1.ts";

type JsonRecord = Record<string, unknown>;
type Page = import("playwright").Page;
type CDPSession = import("playwright").CDPSession;

const CONVERSATION_PATH = /^\/backend-(?:api|anon)\/f\/conversation$/;
// ChatGPT sends whole metadata fields again as an answer grows, so the stream grows with the square
// of the answer: 103 MB for 97,000 characters. This only stops a stream that does not end.
const MAX_ANSWER_STREAM_BYTES = 1024 * 1024 * 1024;
// Beside the decoded answer, only the event still arriving is held.
const MAX_PENDING_EVENT_CHARS = 16 * 1024 * 1024;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function record(value: unknown): JsonRecord {
  return isRecord(value) ? value : {};
}

/** Text of an assistant message meant for the reader; null for drafts, reasoning and tool calls. */
function visibleText(message: JsonRecord): string | null {
  const content = record(message.content);
  const isVisible =
    record(message.author).role === "assistant" &&
    content.content_type === "text" &&
    (message.recipient === undefined || message.recipient === "all") &&
    // ChatGPT keeps hidden drafts whose text is repeated in the visible answer.
    record(message.metadata).is_visually_hidden_from_conversation !== true;
  if (!isVisible) return null;
  const parts = Array.isArray(content.parts) ? content.parts : [];
  return parts.filter((part): part is string => typeof part === "string").join("");
}

/** The Markdown rendition ChatGPT sends beside an answer; empty when there is none. */
function markdownRendition(message: JsonRecord): string {
  const markdown = record(record(message.metadata).model_dil_v2).fallbackMarkdown;
  return typeof markdown === "string" ? markdown : "";
}

/** True when the stream holds an answer that ChatGPT started and did not finish. */
function holdsUnfinishedAnswer(documents: unknown[]): boolean {
  return documents.some((document) => {
    const message = record(record(document).message);
    return message.status !== "finished_successfully" && Boolean(visibleText(message)?.trim());
  });
}

interface AnswerSegment {
  kind: "prose" | "code" | "literal";
  text: string;
}

const ESCAPE_OPEN = "<escape>";
const ESCAPE_CLOSE = "</escape>";

/** End of the marker run that closes the region opened at `start`, or -1 when none does. */
function closingRunEnd(text: string, start: number, run: string, isFence: boolean): number {
  let at = text.indexOf(run, start + run.length);
  while (at >= 0) {
    let end = at + run.length;
    while (text[end] === run[0]) end += 1;
    // A code span closes on a run of the same length; a fence on one at least as long.
    if (end - at === run.length || (isFence && text[at - 1] === "\n")) return end;
    at = text.indexOf(run, end);
  }
  return -1;
}

/** End of the code region opened by the marker run at `start`, or -1 when it is plain text. */
function codeRegionEnd(text: string, start: number, run: string, unclosed: Set<string>): number {
  // A fence starts its line, indented by at most three spaces.
  const before = start < 4 ? `\n${text.slice(0, start)}` : text.slice(start - 4, start);
  const isFence = run.length >= 3 && /\n {0,3}$/.test(before);
  if (!isFence && run[0] === "~") return -1;
  if (unclosed.has(run)) return isFence ? text.length : -1;
  const end = closingRunEnd(text, start, run, isFence);
  if (end >= 0) return end;
  // Remembered so that each marker length searches the rest of the text at most once.
  unclosed.add(run);
  return isFence ? text.length : -1;
}

/** End of the `<escape>` literal whose content starts at `from`, or -1 when it is never closed. */
function escapeRegionEnd(text: string, from: number, unclosed: Set<string>): number {
  const close = unclosed.has(ESCAPE_OPEN) ? -1 : text.indexOf(ESCAPE_CLOSE, from);
  if (close >= 0) return close + ESCAPE_CLOSE.length;
  unclosed.add(ESCAPE_OPEN);
  return -1;
}

/** Split an answer into prose, code and `<escape>` literals in one pass. */
function splitAnswer(text: string): AnswerSegment[] {
  const segments: AnswerSegment[] = [];
  const unclosed = new Set<string>();
  const marker = /`+|~{3,}|<escape>/g;
  let proseStart = 0;
  for (let match = marker.exec(text); match; match = marker.exec(text)) {
    const start = match.index;
    const isEscape = match[0] === ESCAPE_OPEN;
    const end = isEscape
      ? escapeRegionEnd(text, marker.lastIndex, unclosed)
      : codeRegionEnd(text, start, match[0], unclosed);
    if (end < 0) continue;
    segments.push({ kind: "prose", text: text.slice(proseStart, start) });
    segments.push(
      isEscape
        ? { kind: "literal", text: text.slice(marker.lastIndex, end - ESCAPE_CLOSE.length) }
        : { kind: "code", text: text.slice(start, end) }
    );
    proseStart = end;
    marker.lastIndex = end;
  }
  segments.push({ kind: "prose", text: text.slice(proseStart) });
  return segments;
}

/** True when the text, outside code, holds the component markup only ChatGPT's page can draw. */
export function hasChatGptWebWidgetMarkup(text: string): boolean {
  return splitAnswer(text).some(
    ({ kind, text: prose }) =>
      kind === "prose" &&
      /<(?:box|row|col|svg|Cite|Link|Chart)[\s>/]|\{[#@:/][a-z]+[\s}]/.test(prose)
  );
}

/** One `name, field, field…` reference: keep links and widget data, drop citation marks. */
function renderInlineReference(name: string, fields: string[]): string {
  if (name === "url" && /^https?:\/\//.test(fields[1] ?? "")) return `[${fields[0]}](${fields[1]})`;
  if (name === "genui" && fields[0]) return `\n\`\`\`json\n${fields[0]}\n\`\`\`\n`;
  return "";
}

/** References are delimited by private-use characters: E200 name E202 field E202 field E201. */
function replaceInlineReferences(text: string): string {
  return text.replace(/([^]*)/g, (_match, body: string) => {
    const [name, ...fields] = body.split("");
    return renderInlineReference(name, fields);
  });
}

/** ChatGPT wraps literal text in `<escape>` so its page does not read it as markup. */
function unwrapEscapedText(text: string): string {
  return splitAnswer(text)
    .map((segment) => segment.text)
    .join("");
}

function hasToolEnvelope(text: string): boolean {
  return /<tool(?:_call)?>/i.test(text) && /<\/tool(?:_call)?>/i.test(text);
}

/** Drop only the wrapper around an envelope: its arguments must reach the client unchanged. */
function unwrapToolEnvelope(text: string): string {
  return text
    .replace(/<escape>(\s*<tool(?:_call)?>)/gi, "$1")
    .replace(/(<\/tool(?:_call)?>\s*)<\/escape>/gi, "$1");
}

function renderAnswer(text: string, isRendition: boolean): string {
  return replaceInlineReferences(isRendition ? text : unwrapEscapedText(text)).trim();
}

function finalAnswer(documents: unknown[]): string | null {
  let answer: string | null = null;
  for (const document of documents) {
    const message = record(record(document).message);
    const raw = visibleText(message);
    if (!raw?.trim() || message.status !== "finished_successfully" || message.end_turn !== true) {
      continue;
    }
    if (hasToolEnvelope(raw)) {
      answer = unwrapToolEnvelope(raw).trim();
      continue;
    }
    const rendition = markdownRendition(message);
    const useRendition = rendition.trim() !== "" && hasChatGptWebWidgetMarkup(raw);
    answer = renderAnswer(useRendition ? rendition : raw, useRendition);
  }
  return answer;
}

/**
 * Markdown of the final answer in a complete `/f/conversation` event stream, or null when the
 * stream does not hold one. Plain answers keep the model's exact text, which client tool envelopes
 * depend on; answers with page widgets use the Markdown rendition ChatGPT sends beside them.
 */
export function readChatGptWebAnswerMarkdown(sseText: string): string | null {
  const decoder = new ChatGptWebDeltaV1Decoder();
  decoder.ingest(sseText);
  return finalAnswer(decoder.snapshots());
}

/** The finished paragraphs of a growing text. ChatGPT may still revise the last one. */
function settledParagraphs(text: string): string {
  const openReference = text.lastIndexOf("\uE200");
  const closed = openReference > text.lastIndexOf("\uE201") ? text.slice(0, openReference) : text;
  return closed.slice(0, Math.max(0, closed.lastIndexOf("\n\n"))).trimEnd();
}

export interface ChatGptWebPartialAnswer {
  /** Finished paragraphs, safe to pass on. */
  settled: string;
  /** Everything received so far; the end may still change. */
  text: string;
  /** ChatGPT finished the answer: `text` is final. */
  complete: boolean;
}

/**
 * The visible answer while it is being written. It always follows the Markdown rendition when
 * there is one: whether an answer will contain widgets is not known until they arrive.
 */
function partialAnswer(documents: unknown[]): ChatGptWebPartialAnswer | null {
  for (const document of [...documents].reverse()) {
    const message = record(record(document).message);
    const raw = visibleText(message);
    if (!raw?.trim()) continue;
    // Exact replies (JSON, tool envelopes, code) are only passed on complete.
    if (/^\s*(?:[[{<`]|<escape>)/.test(raw) || /<tool/i.test(raw)) return null;
    // The rendition stands in for the answer only once it holds a widget, as in the final answer.
    const rendition = markdownRendition(message);
    const useRendition = rendition.trim() !== "" && hasChatGptWebWidgetMarkup(raw);
    const text = useRendition ? rendition : raw;
    return {
      settled: renderAnswer(settledParagraphs(text), useRendition),
      text: renderAnswer(text, useRendition),
      complete: message.status === "finished_successfully" && message.end_turn === true,
    };
  }
  return null;
}

/**
 * Reads the answer stream the page itself requested, through the browser's debugging protocol.
 * The page still signs and sends its own request; this only observes the response body.
 */
export class ChatGptWebAnswerStream {
  private readonly decoder = new ChatGptWebDeltaV1Decoder();
  private readonly utf8 = new StringDecoder("utf8");
  private requestId: string | null = null;
  /** Data events that arrive before the bytes buffered ahead of them; null once those are read. */
  private early: Buffer[] | null = [];
  private pending = "";
  private byteLength = 0;
  private ended = false;
  private failed = false;
  private lost: string | null = null;

  private constructor(private readonly cdp: CDPSession) {}

  /** Start observing, or return null where the browser engine offers no debugging session. */
  static async attach(page: Page): Promise<ChatGptWebAnswerStream | null> {
    try {
      const cdp = await page.context().newCDPSession(page);
      const stream = new ChatGptWebAnswerStream(cdp);
      stream.listen();
      await cdp.send("Network.enable");
      return stream;
    } catch {
      return null;
    }
  }

  /** The page is still receiving its answer, whatever its controls look like. */
  isOpen(): boolean {
    return this.requestId !== null && !this.ended && !this.failed;
  }

  /** Bytes received so far: a change means the turn is alive. */
  received(): number {
    return this.byteLength;
  }

  /** The answer so far, or null when nothing can be shown before the end. */
  partial(): ChatGptWebPartialAnswer | null {
    return this.failed ? null : partialAnswer(this.decoder.snapshots());
  }

  /** Why the text on the page is not the whole answer, or null when reading the page is safe. */
  lostAnswer(): string | null {
    return this.lost;
  }

  /** The complete answer once the stream has ended; null while open or when it holds none. */
  answer(): string | null {
    if (!this.ended || this.failed) return null;
    const documents = this.decoder.snapshots();
    const answer = finalAnswer(documents);
    if (answer) return answer;
    if (holdsUnfinishedAnswer(documents)) this.lost = "ended before ChatGPT finished it";
    this.fail(`ended without an answer (${this.byteLength} bytes)`);
    return null;
  }

  async detach(): Promise<void> {
    await this.cdp.detach().catch(() => {});
  }

  private fail(reason: string): void {
    if (this.failed) return;
    this.failed = true;
    const next = this.lost ? "" : ", reading the page";
    console.warn(`[chatgpt-web] answer stream ${reason}${next}`);
  }

  private outgrow(): void {
    this.lost = "outgrew the stream limit";
    this.fail("is too large");
  }

  private listen(): void {
    this.cdp.on("Network.responseReceived", ({ requestId, response }) => {
      if (this.requestId !== null || !CONVERSATION_PATH.test(new URL(response.url).pathname)) {
        return;
      }
      if (response.mimeType !== "text/event-stream") return;
      this.requestId = requestId;
      void this.cdp
        .send("Network.streamResourceContent", { requestId })
        .then(({ bufferedData }) => {
          const early = this.early ?? [];
          this.early = null;
          for (const chunk of [Buffer.from(bufferedData, "base64"), ...early]) this.ingest(chunk);
        })
        .catch(() => this.fail("could not be observed"));
    });
    this.cdp.on("Network.dataReceived", ({ requestId, data }) => {
      if (requestId !== this.requestId || !data) return;
      const chunk = Buffer.from(data, "base64");
      if (this.early) this.early.push(chunk);
      else this.ingest(chunk);
    });
    const finish = ({ requestId }: { requestId: string }): void => {
      if (requestId === this.requestId) this.ended = true;
    };
    this.cdp.on("Network.loadingFinished", finish);
    // The page aborts the request itself once it has read the terminal marker.
    this.cdp.on("Network.loadingFailed", finish);
  }

  /** Decode every complete event; the rest waits for more bytes. */
  private ingest(chunk: Buffer): void {
    if (this.failed) return;
    this.byteLength += chunk.length;
    if (this.byteLength > MAX_ANSWER_STREAM_BYTES) {
      this.outgrow();
      return;
    }
    this.pending += this.utf8.write(chunk);
    const boundary = this.pending.lastIndexOf("\n\n");
    if (boundary < 0) {
      if (this.pending.length > MAX_PENDING_EVENT_CHARS) this.outgrow();
      return;
    }
    const events = this.pending.slice(0, boundary + 2);
    this.pending = this.pending.slice(boundary + 2);
    try {
      if (this.decoder.ingest(events).done) this.ended = true;
    } catch (error) {
      this.fail(`not decoded (${error instanceof Error ? error.message : "unknown error"})`);
    }
  }
}

import { Buffer } from "node:buffer";

import { ChatGptWebDeltaV1Decoder } from "./chatgptWebDeltaV1.ts";

type JsonRecord = Record<string, unknown>;
type Page = import("playwright").Page;
type CDPSession = import("playwright").CDPSession;

const CONVERSATION_PATH = /^\/backend-(?:api|anon)\/f\/conversation$/;
const MAX_ANSWER_STREAM_BYTES = 64 * 1024 * 1024;
// Raw line breaks cannot occur inside a JSON payload, so an answer quoting the marker is safe.
const DONE_MARKER = "\ndata: [DONE]\n";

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

/** Raw text of a visible, finished, turn-ending assistant message; null for anything else. */
function finalAnswerText(message: JsonRecord): string | null {
  if (message.status !== "finished_successfully" || message.end_turn !== true) return null;
  return visibleText(message);
}

/** True when the stream holds an answer that ChatGPT started and did not finish. */
export function hasUnfinishedChatGptWebAnswer(sseText: string): boolean {
  const decoder = new ChatGptWebDeltaV1Decoder();
  decoder.ingest(sseText);
  return decoder.snapshots().some((document) => {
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

/**
 * Markdown of the final answer in a complete `/f/conversation` event stream, or null when the
 * stream does not hold one. Plain answers keep the model's exact text, which client tool envelopes
 * depend on; answers with page widgets use the Markdown rendition ChatGPT sends beside them.
 */
export function readChatGptWebAnswerMarkdown(sseText: string): string | null {
  const decoder = new ChatGptWebDeltaV1Decoder();
  decoder.ingest(sseText);
  let answer: string | null = null;
  for (const document of decoder.snapshots()) {
    const message = record(record(document).message);
    const raw = finalAnswerText(message);
    if (raw === null || !raw.trim()) continue;
    if (hasToolEnvelope(raw)) {
      answer = unwrapToolEnvelope(raw).trim();
      continue;
    }
    const fallback = record(record(message.metadata).model_dil_v2).fallbackMarkdown;
    const useFallback =
      typeof fallback === "string" && fallback.trim() !== "" && hasChatGptWebWidgetMarkup(raw);
    answer = replaceInlineReferences(
      useFallback ? (fallback as string) : unwrapEscapedText(raw)
    ).trim();
  }
  return answer;
}

/**
 * Reads the answer stream the page itself requested, through the browser's debugging protocol.
 * The page still signs and sends its own request; this only observes the response body.
 */
export class ChatGptWebAnswerStream {
  private requestId: string | null = null;
  private chunks: Buffer[] = [];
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

  /** Why the text on the page is not the whole answer, or null when reading the page is safe. */
  lostAnswer(): string | null {
    return this.lost;
  }

  /** The complete answer once the stream has ended; null while open or when it holds none. */
  answer(): string | null {
    if (!this.ended || this.failed) return null;
    try {
      const sseText = Buffer.concat(this.chunks).toString("utf8");
      const answer = readChatGptWebAnswerMarkdown(sseText);
      if (answer) return answer;
      this.failed = true;
      if (hasUnfinishedChatGptWebAnswer(sseText)) {
        this.lost = "ended before ChatGPT finished it";
      }
      console.warn(
        `[chatgpt-web] answer stream ended without an answer (${this.byteLength} bytes), reading the page`
      );
      return null;
    } catch (error) {
      this.failed = true;
      const reason = error instanceof Error ? error.message : "unknown error";
      console.warn(`[chatgpt-web] answer stream not decoded, reading the page: ${reason}`);
      return null;
    }
  }

  async detach(): Promise<void> {
    await this.cdp.detach().catch(() => {});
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
        // Bytes buffered before streaming was enabled precede every later data event.
        .then(({ bufferedData }) => this.addChunk(bufferedData, true))
        .catch(() => {
          this.failed = true;
        });
    });
    this.cdp.on("Network.dataReceived", ({ requestId, data }) => {
      if (requestId === this.requestId && data) this.addChunk(data, false);
    });
    const finish = ({ requestId }: { requestId: string }): void => {
      if (requestId === this.requestId) this.ended = true;
    };
    this.cdp.on("Network.loadingFinished", finish);
    // The page aborts the request itself once it has read the terminal marker.
    this.cdp.on("Network.loadingFailed", finish);
  }

  private addChunk(base64: string, first: boolean): void {
    const chunk = Buffer.from(base64, "base64");
    this.byteLength += chunk.length;
    if (this.byteLength > MAX_ANSWER_STREAM_BYTES) {
      this.failed = true;
      this.chunks = [];
      this.lost = "outgrew the stream limit";
      console.warn(`[chatgpt-web] answer ${this.lost}`);
      return;
    }
    if (first) this.chunks.unshift(chunk);
    else this.chunks.push(chunk);
    const tail = Buffer.concat(this.chunks.slice(-3)).toString("latin1").slice(-64);
    if (tail.includes(DONE_MARKER)) this.ended = true;
  }
}

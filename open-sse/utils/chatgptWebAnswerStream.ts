import { Buffer } from "node:buffer";
import { StringDecoder } from "node:string_decoder";

import { ChatGptWebDeltaV1Decoder } from "./chatgptWebDeltaV1.ts";

type JsonRecord = Record<string, unknown>;
type Page = import("playwright").Page;
type CDPSession = import("playwright").CDPSession;

const CONVERSATION_PATH = /^\/backend-(?:api|anon)\/f\/conversation$/;
const MAX_ANSWER_STREAM_BYTES = 64 * 1024 * 1024;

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

/** True when the text, outside code, holds the component markup only ChatGPT's page can draw. */
export function hasChatGptWebWidgetMarkup(text: string): boolean {
  const prose = text
    .replace(/<escape>[\s\S]*?<\/escape>/g, "")
    .replace(/```[\s\S]*?(?:```|$)/g, "")
    .replace(/`[^`\n]*`/g, "");
  return /<(?:box|row|col|svg|Cite|Link|Chart)[\s>/]|\{[#@:/][a-z]+[\s}]/.test(prose);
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
  return text.replace(
    /<escape>([\s\S]*?)<\/escape>|```[\s\S]*?```|`[^`\n]*`/g,
    (match, literal: string | undefined) => literal ?? match
  );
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
    const rendition = markdownRendition(message);
    const useRendition =
      rendition.trim() !== "" && !/<tool>/i.test(raw) && hasChatGptWebWidgetMarkup(raw);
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
    const rendition = markdownRendition(message);
    // Exact replies (JSON, tool envelopes, code) are only passed on complete.
    if (!rendition.trim() || /^\s*(?:[[{<`]|<escape>)/.test(raw) || /<tool/i.test(raw)) return null;
    return {
      settled: renderAnswer(settledParagraphs(rendition), true),
      text: renderAnswer(rendition, true),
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

  /** The complete answer once the stream has ended; null while open or when it holds none. */
  answer(): string | null {
    if (!this.ended || this.failed) return null;
    const answer = finalAnswer(this.decoder.snapshots());
    if (!answer) this.fail(`ended without an answer (${this.byteLength} bytes)`);
    return answer;
  }

  async detach(): Promise<void> {
    await this.cdp.detach().catch(() => {});
  }

  private fail(reason: string): void {
    if (this.failed) return;
    this.failed = true;
    console.warn(`[chatgpt-web] answer stream ${reason}, reading the page`);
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
      this.fail("is too large");
      return;
    }
    this.pending += this.utf8.write(chunk);
    const boundary = this.pending.lastIndexOf("\n\n");
    if (boundary < 0) return;
    const events = this.pending.slice(0, boundary + 2);
    this.pending = this.pending.slice(boundary + 2);
    try {
      if (this.decoder.ingest(events).done) this.ended = true;
    } catch (error) {
      this.fail(`not decoded (${error instanceof Error ? error.message : "unknown error"})`);
    }
  }
}

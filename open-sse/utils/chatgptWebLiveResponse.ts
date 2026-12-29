import type { ChatGptWebPartialAnswer } from "./chatgptWebAnswerStream.ts";

/** Length of the start two strings share. */
function sharedPrefixLength(a: string, b: string): number {
  const limit = Math.min(a.length, b.length);
  let at = 0;
  while (at < limit && a[at] === b[at]) at += 1;
  return at;
}

export interface ChatGptWebChunkIdentity {
  id: string;
  created: number;
  model: string;
}

/** One OpenAI `chat.completion.chunk` as a server-sent event. */
export function chatGptWebChunk(
  { id, created, model }: ChatGptWebChunkIdentity,
  delta: Record<string, unknown>,
  finishReason: string | null = null
): string {
  return `data: ${JSON.stringify({
    id,
    object: "chat.completion.chunk",
    created,
    model,
    choices: [{ index: 0, delta, finish_reason: finishReason }],
  })}\n\n`;
}

export interface ChatGptWebLiveResponseOptions {
  identity: ChatGptWebChunkIdentity;
  headers?: () => Record<string, string>;
  /** Whether the answer so far may be shown. Once text is out, the turn can no longer be retried. */
  mayStart: (text: string) => boolean;
  /** The client went away. */
  onCancel: () => void;
}

/**
 * A streaming reply that opens with the first text that is safe to show. Until then the turn can
 * still fail with a normal error response, or be retried.
 */
export class ChatGptWebLiveResponse {
  /** Resolves with the open response; stays pending when the turn ends before any text. */
  readonly opened: Promise<Response>;
  private open: (response: Response) => void = () => {};
  private controller: ReadableStreamDefaultController<Uint8Array> | null = null;
  private readonly encoder = new TextEncoder();
  private sent = "";
  private complete: string | null = null;

  constructor(private readonly options: ChatGptWebLiveResponseOptions) {
    this.opened = new Promise((resolve) => {
      this.open = resolve;
    });
  }

  get started(): boolean {
    return this.sent !== "";
  }

  push({ settled, text, complete }: ChatGptWebPartialAnswer): void {
    if (complete) this.complete = text;
    // A revision of text that is already out cannot be taken back; the end is reconciled later.
    if (settled.length <= this.sent.length || !settled.startsWith(this.sent)) return;
    if (!this.started) {
      if (!this.options.mayStart(settled)) return;
      this.start();
    }
    this.sendText(settled.slice(this.sent.length));
    this.sent = settled;
  }

  /** Send what is left of the final text, then any tool calls, and close. */
  finish(text: string, toolCalls: unknown[]): void {
    // A turn with tool calls reports its prose alone; a turn without them reports the text that
    // was marked complete, which is the one the streamed paragraphs came from.
    this.sendText(this.remainder(toolCalls.length === 0 ? (this.complete ?? text) : text));
    if (toolCalls.length > 0) {
      this.write(
        chatGptWebChunk(this.options.identity, {
          tool_calls: toolCalls.map((call, index) => ({ ...(call as object), index })),
        })
      );
    }
    this.write(
      chatGptWebChunk(this.options.identity, {}, toolCalls.length > 0 ? "tool_calls" : "stop")
    );
    this.write("data: [DONE]\n\n");
    this.close();
  }

  /** The turn broke after text was sent: say so instead of ending as if it were complete. */
  fail(message: string): void {
    this.write(`data: ${JSON.stringify({ error: { message, type: "upstream_error" } })}\n\n`);
    this.close();
  }

  /**
   * The part of the final text the client has not been sent. Text that is already out cannot be
   * taken back, so the revised part stays as it was sent and the rest follows it.
   */
  private remainder(text: string): string {
    if (text.startsWith(this.sent)) return text.slice(this.sent.length);
    console.warn("[chatgpt-web] the final answer revised text that was already streamed");
    const shared = sharedPrefixLength(this.sent, text);
    // Continue after the last sent paragraph, at its first occurrence after the texts part: a
    // second occurrence later in the answer must not cut out the paragraphs before it.
    const lastParagraph = this.sent.slice(this.sent.lastIndexOf("\n\n") + 2);
    const at = lastParagraph ? text.indexOf(lastParagraph, shared) : -1;
    if (at >= 0) return text.slice(at + lastParagraph.length);
    // That paragraph was replaced. Continue from the last paragraph boundary the two share; the
    // answer is never sent again from its start.
    const boundary = text.lastIndexOf("\n\n", shared - 1);
    return boundary >= 0 ? `\n\n${text.slice(boundary + 2)}` : text.slice(shared);
  }

  private start(): void {
    const body = new ReadableStream<Uint8Array>({
      start: (controller) => {
        this.controller = controller;
      },
      cancel: () => {
        this.controller = null;
        this.options.onCancel();
      },
    });
    this.write(chatGptWebChunk(this.options.identity, { role: "assistant" }));
    this.open(
      new Response(body, {
        headers: {
          "Content-Type": "text/event-stream; charset=utf-8",
          ...this.options.headers?.(),
        },
      })
    );
  }

  private sendText(content: string): void {
    if (content) this.write(chatGptWebChunk(this.options.identity, { content }));
  }

  private write(event: string): void {
    this.controller?.enqueue(this.encoder.encode(event));
  }

  private close(): void {
    this.controller?.close();
    this.controller = null;
  }
}

import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { describe, test } from "node:test";

import {
  ChatGptWebAnswerStream,
  hasChatGptWebWidgetMarkup,
  readChatGptWebAnswerMarkdown,
} from "../../open-sse/utils/chatgptWebAnswerStream.ts";
import { PlaywrightChatGptWebBrowserSession } from "../../open-sse/utils/chatgptWebBrowserSession.ts";
import { ChatGptWebDeltaV1Decoder } from "../../open-sse/utils/chatgptWebDeltaV1.ts";

type Page = import("playwright").Page;

const delta = (value: unknown): string => `event: delta\ndata: ${JSON.stringify(value)}\n\n`;
const START = 'event: delta_encoding\ndata: "v1"\n\n';
const DONE = "data: [DONE]\n\n";

function assistant(text: string, metadata: Record<string, unknown> = {}, extra = {}) {
  return {
    message: {
      author: { role: "assistant" },
      recipient: "all",
      channel: "final",
      content: { content_type: "text", parts: [text] },
      status: "in_progress",
      end_turn: null,
      metadata,
      ...extra,
    },
  };
}

const finish = [
  { p: "/message/status", o: "replace", v: "finished_successfully" },
  { p: "/message/end_turn", o: "replace", v: true },
];

// The shape of a live answer that searches the web midway: a hidden draft, the visible answer, a
// second hidden draft, with deltas for the drafts and the answer interleaved by cursor.
const SEARCHED_ANSWER =
  START +
  delta({
    p: "",
    o: "add",
    c: 1,
    v: assistant("", { is_visually_hidden_from_conversation: true }),
  }) +
  delta({ p: "", o: "add", c: 2, v: assistant("", { model_dil_v2: { fallbackMarkdown: "" } }) }) +
  delta({ p: "/message/content/parts/0", o: "append", c: 1, v: "## One\n" }) +
  delta({ c: 2, v: "## One\n<box>|A|</box>\n" }) +
  delta({
    p: "",
    o: "add",
    c: 3,
    v: assistant("", { is_visually_hidden_from_conversation: true }),
  }) +
  delta({ p: "/message/content/parts/0", o: "append", c: 3, v: "## Two é" }) +
  delta({ c: 2, v: "## Two é" }) +
  delta({ p: "", o: "patch", c: 3, v: finish }) +
  delta({
    p: "",
    o: "patch",
    c: 2,
    v: [
      {
        p: "/message/metadata/model_dil_v2/fallbackMarkdown",
        o: "replace",
        v: "## One\n\n|A|\n\n## Two é",
      },
      { p: "/message/metadata/model_dil_v2/diagnostics", o: "add", v: ["a", "b"] },
      { p: "/message/metadata/model_dil_v2/diagnostics", o: "truncate", v: 1 },
      { p: "/message/metadata/model_dil_v2/diagnostics", o: "remove" },
      ...finish,
    ],
  }) +
  DONE;

const answerWith = (text: string, metadata = {}): string =>
  START +
  delta({ p: "", o: "add", c: 0, v: assistant(text, metadata) }) +
  delta({ p: "", o: "patch", v: finish }) +
  DONE;

class FakeCdp extends EventEmitter {
  detached = false;
  constructor(private readonly buffered = "") {
    super();
  }
  async send(method: string) {
    return method === "Network.streamResourceContent"
      ? { bufferedData: Buffer.from(this.buffered).toString("base64") }
      : {};
  }
  async detach() {
    this.detached = true;
  }
  respond(path = "/backend-api/f/conversation") {
    this.emit("Network.responseReceived", {
      requestId: path,
      response: { url: `https://chatgpt.com${path}`, mimeType: "text/event-stream" },
    });
  }
  data(bytes: Buffer, requestId = "/backend-api/f/conversation") {
    this.emit("Network.dataReceived", { requestId, data: bytes.toString("base64") });
  }
}

const pageWith = (cdp: FakeCdp, overrides = {}): Page =>
  ({ context: () => ({ newCDPSession: async () => cdp }), ...overrides }) as unknown as Page;

const settle = () => new Promise((resolve) => setImmediate(resolve));

describe("ChatGPT Web answer stream", () => {
  test("applies remove and truncate, and keeps interleaved documents apart", () => {
    const decoder = new ChatGptWebDeltaV1Decoder();
    decoder.ingest(SEARCHED_ANSWER);
    const documents = decoder.snapshots() as Array<ReturnType<typeof assistant>>;
    assert.deepEqual(
      documents.map(({ message }) => message.content.parts[0]),
      ["## One\n", "## One\n<box>|A|</box>\n## Two é", "## Two é"]
    );
    assert.equal(
      "diagnostics" in (documents[1].message.metadata.model_dil_v2 as Record<string, unknown>),
      false
    );
  });

  test("returns the visible answer once, in the Markdown sent beside its widgets", () => {
    assert.equal(readChatGptWebAnswerMarkdown(SEARCHED_ANSWER), "## One\n\n|A|\n\n## Two é");
  });

  test("keeps the exact text of plain answers and client tool envelopes", () => {
    const metadata = { model_dil_v2: { fallbackMarkdown: "ESCAPED\\:" } };
    for (const text of [
      '{"a": 1}',
      "Use `<svg>` here:\n```html\n<svg></svg>\n```",
      '<tool>{"name":"write","arguments":{"text":"<svg></svg>"}}</tool>',
    ]) {
      assert.equal(readChatGptWebAnswerMarkdown(answerWith(text, metadata)), text);
    }
  });

  test("keeps widget data and drops citation marks", () => {
    const text = 'Growth citeturn0search1genui{"x":1}end';
    assert.equal(
      readChatGptWebAnswerMarkdown(answerWith(text)),
      'Growth \n```json\n{"x":1}\n```\nend'
    );
  });

  test("keeps named links and unwraps literal text", () => {
    const link = "See \uE200url\uE202the docs\uE202https://example.com/a\uE201.";
    assert.equal(
      readChatGptWebAnswerMarkdown(answerWith(link)),
      "See [the docs](https://example.com/a)."
    );
    const envelope = '<tool>{"name":"write","arguments":{"text":"<svg></svg>"}}</tool>';
    for (const [raw, expected] of [
      [`<escape>${envelope}</escape>`, envelope],
      ["Literal `<escape>x</escape>` stays", "Literal `<escape>x</escape>` stays"],
    ]) {
      assert.equal(readChatGptWebAnswerMarkdown(answerWith(raw)), expected);
    }
  });

  test("leaves code with any delimiter alone", () => {
    for (const text of [
      "Span ``<escape>x</escape>`` stays",
      "~~~html\n<escape>x</escape>\n~~~",
      "````md\n```\n<escape>x</escape>\n```\n````",
    ]) {
      assert.equal(readChatGptWebAnswerMarkdown(answerWith(text)), text);
      assert.equal(hasChatGptWebWidgetMarkup(text.replaceAll("escape", "box")), false);
    }
    assert.equal(
      readChatGptWebAnswerMarkdown(answerWith("A ` tick, then <escape>*x*</escape>")),
      "A ` tick, then *x*"
    );
  });

  test("passes tool arguments through unchanged", () => {
    const text = "citeturn0search1 <escape>x</escape>";
    const envelope = `<tool>${JSON.stringify({ name: "write", arguments: { text } })}</tool>`;
    assert.equal(readChatGptWebAnswerMarkdown(answerWith(envelope)), envelope);
    assert.equal(
      readChatGptWebAnswerMarkdown(answerWith(`<escape>${envelope}</escape>`)),
      envelope
    );
  });

  test("scans unmatched markers in linear time", () => {
    const started = performance.now();
    for (const marker of ["<escape>", "` `` ", "``` "]) {
      hasChatGptWebWidgetMarkup(marker.repeat(200_000));
    }
    assert.ok(performance.now() - started < 2_000);
  });

  test("returns null when the stream holds no finished answer", () => {
    const unfinished = START + delta({ p: "", o: "add", v: assistant("partial") });
    assert.equal(readChatGptWebAnswerMarkdown(unfinished), null);
  });

  test("detects widget markup only outside code", () => {
    assert.equal(hasChatGptWebWidgetMarkup("{#each [1] as x}"), true);
    assert.equal(hasChatGptWebWidgetMarkup("a < b and `<box>`"), false);
  });

  test("reads only the conversation response, across split characters", async () => {
    const body = Buffer.from(SEARCHED_ANSWER);
    const cut = body.indexOf(0xc3) + 1;
    const cdp = new FakeCdp();
    const stream = await ChatGptWebAnswerStream.attach(pageWith(cdp));
    assert.ok(stream);
    cdp.respond("/backend-api/f/conversation/prepare");
    assert.equal(stream.isOpen(), false);
    cdp.respond();
    await settle();
    cdp.data(body.subarray(0, cut));
    assert.equal(stream.isOpen(), true);
    assert.equal(stream.answer(), null);
    cdp.data(body.subarray(cut));
    assert.equal(stream.isOpen(), false);
    assert.equal(stream.answer(), "## One\n\n|A|\n\n## Two é");
  });

  test("an answer that quotes the end marker does not end the stream", async () => {
    const cdp = new FakeCdp();
    const stream = await ChatGptWebAnswerStream.attach(pageWith(cdp));
    cdp.respond();
    await settle();
    const body = answerWith("Streams end with\ndata: [DONE]\n");
    const cut = body.indexOf("[DONE]") + 8;
    cdp.data(Buffer.from(body.slice(0, cut)));
    assert.equal(stream?.isOpen(), true);
    cdp.data(Buffer.from(body.slice(cut)));
    assert.equal(stream?.answer(), "Streams end with\ndata: [DONE]");
  });

  test("falls back when the browser has no debugging session or the stream is unreadable", async () => {
    assert.equal(await ChatGptWebAnswerStream.attach({} as Page), null);
    const cdp = new FakeCdp(START + delta({ p: "/x", o: "explode", v: 1 }) + DONE);
    const stream = await ChatGptWebAnswerStream.attach(pageWith(cdp));
    cdp.respond();
    await settle();
    assert.equal(stream?.answer(), null);
    assert.equal(stream?.isOpen(), false);
  });
});

describe("ChatGPT Web rendered wait", () => {
  test("a pause in the page does not end an answer that is still streaming", async () => {
    const cdp = new FakeCdp();
    let polls = 0;
    const page = pageWith(cdp, {
      url: () => "https://chatgpt.com/?temporary-chat=true",
      async waitForTimeout() {
        polls += 1;
        if (polls === 1) cdp.respond();
        if (polls === 20) cdp.data(Buffer.from(SEARCHED_ANSWER));
        await settle();
      },
      async evaluate() {
        return {
          count: polls ? 1 : 0,
          text: polls ? "One A" : "",
          streaming: false,
          emptyNode: false,
        };
      },
    });
    const session = new PlaywrightChatGptWebBrowserSession(page);
    (session as unknown as { answerStream: unknown }).answerStream =
      await ChatGptWebAnswerStream.attach(page);
    assert.equal(await session.awaitRenderedAssistantText(60_000), "## One\n\n|A|\n\n## Two é");
    assert.ok(polls >= 20);
  });

  test("an answer still arriving at the deadline fails instead of looking complete", async () => {
    const cdp = new FakeCdp();
    const page = pageWith(cdp, {
      waitForTimeout: () => new Promise((resolve) => setTimeout(resolve, 5)),
      evaluate: async () => ({ count: 1, text: "Half an", streaming: true, emptyNode: false }),
    });
    const session = new PlaywrightChatGptWebBrowserSession(page);
    const stream = await ChatGptWebAnswerStream.attach(page);
    (session as unknown as { answerStream: unknown }).answerStream = stream;
    cdp.respond();
    await assert.rejects(session.awaitRenderedAssistantText(60), /did not finish in time/);
  });

  // A page that shows `text()` from the first poll on, as a finished or a growing answer would.
  const sessionShowing = async (cdp: FakeCdp, text: () => string, streaming = false) => {
    let polls = 0;
    const page = pageWith(cdp, {
      url: () => "https://chatgpt.com/?temporary-chat=true",
      async waitForTimeout() {
        polls += 1;
        await new Promise((resolve) => setTimeout(resolve, 1));
      },
      evaluate: async () => ({
        count: polls ? 1 : 0,
        text: polls ? text() : "",
        streaming,
        emptyNode: false,
      }),
    });
    const session = new PlaywrightChatGptWebBrowserSession(page);
    (session as unknown as { answerStream: unknown }).answerStream =
      await ChatGptWebAnswerStream.attach(page);
    return session;
  };

  test("an answer that outgrows the stream limit fails instead of becoming page text", async () => {
    const cdp = new FakeCdp();
    const session = await sessionShowing(cdp, () => "Half an answer");
    cdp.respond();
    await settle();
    // One event that never ends.
    cdp.data(Buffer.alloc(16 * 1024 * 1024 + 1, " "));
    await assert.rejects(session.awaitRenderedAssistantText(60_000), /outgrew the stream limit/);
  });

  test("a stream that ends before the answer is finished fails", async () => {
    const cdp = new FakeCdp(
      START + delta({ p: "", o: "add", v: assistant("Half an answer") }) + DONE
    );
    const session = await sessionShowing(cdp, () => "Half an answer");
    cdp.respond();
    await settle();
    await assert.rejects(
      session.awaitRenderedAssistantText(60_000),
      /ended before ChatGPT finished it/
    );
  });

  test("a stream that holds no answer leaves the page to give it", async () => {
    const cdp = new FakeCdp(START + DONE);
    const session = await sessionShowing(cdp, () => "From the page");
    cdp.respond();
    await settle();
    assert.equal(await session.awaitRenderedAssistantText(60_000), "From the page");
  });

  test("page text that stops growing while still being written is not returned", async () => {
    const session = await sessionShowing(new FakeCdp(), () => "Half an answer", true);
    await assert.rejects(session.awaitRenderedAssistantText(40), /did not finish in time/);
  });

  test("page text that is still growing keeps the read going", async () => {
    let written = "";
    let reads = 0;
    const session = await sessionShowing(new FakeCdp(), () =>
      (reads += 1) <= 40 ? (written += "more ") : written
    );
    const started = Date.now();
    assert.equal(await session.awaitRenderedAssistantText(40), written);
    assert.equal(reads > 40 && Date.now() - started > 40, true);
  });

  // ChatGPT sends the whole of a growing metadata field again with each change.
  test("reads an answer whose stream is far larger than the answer", async () => {
    const cdp = new FakeCdp();
    const stream = await ChatGptWebAnswerStream.attach(pageWith(cdp));
    cdp.respond();
    await settle();
    const metadata = { model_dil_v2: { fallbackMarkdown: "", code: "" } };
    cdp.data(Buffer.from(START + delta({ p: "", o: "add", v: assistant("Long", metadata) })));
    const resent = Buffer.from(
      delta({
        p: "/message/metadata/model_dil_v2/code",
        o: "replace",
        v: "x".repeat(4 * 1024 * 1024),
      })
    );
    for (let sent = 0; sent <= 80 * 1024 * 1024; sent += resent.length) cdp.data(resent);
    cdp.data(Buffer.from(delta({ p: "", o: "patch", v: finish }) + DONE));
    assert.equal(stream?.answer(), "Long");
  });

  test("recognises a stop button that has a label but no test id", async () => {
    let asked = "";
    const page = {
      async evaluate(callback: (argument: unknown) => unknown, argument: unknown) {
        const globals = globalThis as { document?: unknown };
        const previous = globals.document;
        globals.document = {
          querySelectorAll: () => [{ textContent: "partial", querySelector: () => null }],
          querySelector: (selector: string) => ((asked = selector), {}),
        };
        try {
          return callback(argument);
        } finally {
          globals.document = previous;
        }
      },
    } as unknown as Page;
    const session = new PlaywrightChatGptWebBrowserSession(page) as unknown as {
      readAssistantState(): Promise<{ streaming: boolean }>;
    };
    assert.equal((await session.readAssistantState()).streaming, true);
    assert.match(asked, /button\[aria-label\^="Stop"\]/);
  });
});

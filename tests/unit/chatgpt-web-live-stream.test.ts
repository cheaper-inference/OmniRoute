import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { describe, test } from "node:test";

import {
  ChatGptWebAnswerStream,
  type ChatGptWebPartialAnswer,
} from "../../open-sse/utils/chatgptWebAnswerStream.ts";
import {
  PlaywrightChatGptWebBrowserSession,
  type ChatGptWebBrowserTurnRequest,
} from "../../open-sse/utils/chatgptWebBrowserSession.ts";
import { executeChatGptWebCleanRoom } from "../../open-sse/utils/chatgptWebExecutorAdapter.ts";

type Page = import("playwright").Page;
type Turn = (request: ChatGptWebBrowserTurnRequest, attempt: number) => Promise<string>;

const TOOLS = [
  { type: "function", function: { name: "write_file", parameters: { type: "object" } } },
];
const tick = () => new Promise((resolve) => setImmediate(resolve));
const partial = (settled: string, text = settled, complete = false): ChatGptWebPartialAnswer => ({
  settled,
  text,
  complete,
});

function execute(turn: Turn, { tools, signal }: { tools?: unknown[]; signal?: AbortSignal } = {}) {
  let attempt = 0;
  return executeChatGptWebCleanRoom(
    {
      model: "gpt-6",
      stream: true,
      signal,
      body: { messages: [{ role: "user", content: "Explain" }], ...(tools ? { tools } : {}) },
      credentials: {
        connectionId: "live-stream-test",
        apiKey: JSON.stringify({
          cookies: [
            {
              name: "__Secure-next-auth.session-token",
              value: "x",
              domain: "chatgpt.com",
              path: "/",
              expires: -1,
              httpOnly: true,
              secure: true,
              sameSite: "Lax",
            },
          ],
          origins: [],
        }),
      },
    } as unknown as Parameters<typeof executeChatGptWebCleanRoom>[0],
    {
      createSession: async () => ({}) as never,
      runTurn: async (_session, request) => ({
        conversationId: "",
        turnExchangeId: "",
        status: "finished_successfully",
        endTurn: true,
        text: await turn(request, (attempt += 1)),
      }),
    }
  );
}

async function readEvents(response: Response) {
  const events = (await response.text())
    .split("\n\n")
    .filter((line) => line.startsWith("data: {"))
    .map((line) => JSON.parse(line.slice(6)));
  const deltas = events.flatMap((event) => event.choices ?? []);
  return {
    text: deltas.map((choice) => choice.delta.content ?? "").join(""),
    calls: deltas.flatMap((choice) => choice.delta.tool_calls ?? []),
    finish: deltas.at(-1)?.finish_reason,
    error: events.find((event) => event.error)?.error,
    ids: new Set(events.filter((event) => event.id).map((event) => event.id)),
  };
}

describe("ChatGPT Web live streaming", () => {
  test("responds with the first paragraph while the turn is still running", async () => {
    let finishTurn: () => void = () => {};
    const response = await execute(async ({ onPartial }) => {
      onPartial?.(partial("One"));
      await new Promise<void>((resolve) => (finishTurn = resolve));
      onPartial?.(partial("One\n\nTwo", "One\n\nTwo\n\nThree\\:", true));
      return "One\n\nTwo\n\nThree:";
    });
    const reader = response.body!.getReader();
    await reader.read();
    assert.match(new TextDecoder().decode((await reader.read()).value), /"content":"One"/);
    finishTurn();
    let rest = "";
    for (let part = await reader.read(); !part.done; part = await reader.read()) {
      rest += new TextDecoder().decode(part.value);
    }
    assert.match(rest, /"content":"\\n\\nTwo".*"content":"\\n\\nThree\\\\:"/s);
    assert.match(rest, /"finish_reason":"stop".*data: \[DONE\]\n\n$/s);
  });

  test("keeps the ordinary response when nothing could be shown early", async () => {
    const events = await readEvents(await execute(async () => '{"a":1}'));
    assert.equal(events.text, '{"a":1}');
    assert.equal(events.finish, "stop");
    assert.equal(events.ids.size, 1);
  });

  test("an error before any text is still a rejected turn", async () => {
    await assert.rejects(
      execute(async () => {
        throw new Error("storage state rejected");
      }),
      /storage state rejected/
    );
  });

  test("an error after text is reported in the stream and never retried", async () => {
    let attempts = 0;
    const events = await readEvents(
      await execute(async ({ onPartial }, attempt) => {
        attempts = attempt;
        onPartial?.(partial("One"));
        throw new Error("ChatGPT Web browser turn timed out");
      })
    );
    assert.equal(events.text, "One");
    assert.match(events.error.message, /timed out/);
    assert.equal(attempts, 1);
  });

  test("client tools: short prose is held, so a missed tool call can be corrected", async () => {
    const envelope = '<tool>{"name":"write_file","arguments":{"path":"a"}}</tool>';
    const events = await readEvents(
      await execute(
        async ({ onPartial }, attempt) => {
          if (attempt > 1) return envelope;
          onPartial?.(partial("Done. I created the file.", undefined, true));
          return "Done. I created the file.";
        },
        { tools: TOOLS }
      )
    );
    assert.equal(events.text, "");
    assert.equal(events.calls[0].function.name, "write_file");
    assert.equal(events.finish, "tool_calls");
  });

  test("client tools: a long answer streams, and a tool call after it still works", async () => {
    const prose = "The river bends. ".repeat(80).trim();
    const events = await readEvents(
      await execute(
        async ({ onPartial }) => {
          onPartial?.(partial(prose));
          return `${prose}\n\n<tool>{"name":"write_file","arguments":{"path":"a"}}</tool>`;
        },
        { tools: TOOLS }
      )
    );
    assert.equal(events.text.trim(), prose);
    assert.equal(events.calls.length, 1);
    assert.equal(events.finish, "tool_calls");
  });

  test("a client that disconnects stops the turn", async () => {
    let aborted = false;
    const response = await execute(async ({ onPartial, signal }) => {
      onPartial?.(partial("One"));
      await new Promise<void>((resolve) => signal?.addEventListener("abort", () => resolve()));
      aborted = true;
      throw new Error("ChatGPT Web browser turn aborted");
    });
    await response.body!.cancel();
    await tick();
    assert.equal(aborted, true);
  });

  test("revised text is not sent twice", async () => {
    const events = await readEvents(
      await execute(async ({ onPartial }) => {
        onPartial?.(partial("Intro\n\nBody"));
        onPartial?.(partial("Intro!\n\nBody\n\nEnd", undefined, true));
        return "Intro!\n\nBody\n\nEnd";
      })
    );
    assert.equal(events.text, "Intro\n\nBody\n\nEnd");
  });

  test("revised text whose last sent paragraph is gone is continued, not sent again in full", async () => {
    const events = await readEvents(
      await execute(async ({ onPartial }) => {
        onPartial?.(partial("Intro\n\nDraft paragraph"));
        onPartial?.(partial("Intro\n\nAnother paragraph\n\nEnd", undefined, true));
        return "Intro\n\nAnother paragraph\n\nEnd";
      })
    );
    assert.equal(events.text, "Intro\n\nDraft paragraph\n\nAnother paragraph\n\nEnd");
  });

  test("revised text is continued after the first of two identical paragraphs", async () => {
    const events = await readEvents(
      await execute(async ({ onPartial }) => {
        onPartial?.(partial("Intro\n\nBody"));
        onPartial?.(partial("Intro!\n\nBody\n\nMiddle\n\nBody\n\nEnd", undefined, true));
        return "Intro!\n\nBody\n\nMiddle\n\nBody\n\nEnd";
      })
    );
    assert.equal(events.text, "Intro\n\nBody\n\nMiddle\n\nBody\n\nEnd");
  });

  test("client tools: the rest of the final prose is kept when it differs from the streamed text", async () => {
    const prose = "The river bends. ".repeat(80).trim();
    const streamed = `${prose}\n\n| value |`;
    const events = await readEvents(
      await execute(
        async ({ onPartial }) => {
          onPartial?.(partial(streamed));
          return `${prose}\n\n<box>value</box>\n\nTail line.\n\n<tool>{"name":"write_file","arguments":{"path":"a"}}</tool>`;
        },
        { tools: TOOLS }
      )
    );
    assert.ok(events.text.startsWith(streamed), events.text.slice(-40));
    assert.ok(events.text.endsWith("\n\n<box>value</box>\n\nTail line."), events.text.slice(-60));
    assert.equal(events.calls.length, 1);
    assert.equal(events.finish, "tool_calls");
  });
});

describe("ChatGPT Web partial answers", () => {
  const delta = (value: unknown) => `event: delta\ndata: ${JSON.stringify(value)}\n\n`;
  const message = (parts: string, fallbackMarkdown: string, metadata = {}) => ({
    message: {
      author: { role: "assistant" },
      recipient: "all",
      content: { content_type: "text", parts: [parts] },
      status: "in_progress",
      metadata: { model_dil_v2: { fallbackMarkdown }, ...metadata },
    },
  });

  async function streamOf(...events: string[]) {
    const cdp = Object.assign(new EventEmitter(), {
      send: async () => ({ bufferedData: "" }),
      detach: async () => {},
    });
    const page = { context: () => ({ newCDPSession: async () => cdp }) } as unknown as Page;
    const stream = (await ChatGptWebAnswerStream.attach(page))!;
    const url = "https://chatgpt.com/backend-api/f/conversation";
    cdp.emit("Network.responseReceived", {
      requestId: "1",
      response: { url, mimeType: "text/event-stream" },
    });
    const send = (text: string) =>
      cdp.emit("Network.dataReceived", {
        requestId: "1",
        data: Buffer.from(text).toString("base64"),
      });
    // Sent before the buffered bytes are known: order must hold.
    send('event: delta_encoding\ndata: "v1"\n\n');
    events.forEach(send);
    await tick();
    return { stream, send, page };
  }

  test("holds back the unfinished paragraph and hidden drafts", async () => {
    const hidden = message("draft", "draft\n\nx", { is_visually_hidden_from_conversation: true });
    const { stream } = await streamOf(
      delta({
        p: "",
        o: "add",
        c: 0,
        v: message("Has <box>|A|</box> a widget", "One\n\nTwo\n\n**Thr"),
      }),
      delta({ p: "", o: "add", c: 1, v: hidden })
    );
    assert.deepEqual(stream.partial(), {
      settled: "One\n\nTwo",
      text: "One\n\nTwo\n\n**Thr",
      complete: false,
    });
  });

  test("a plain answer is shown as written, without the rendition ChatGPT sends beside it", async () => {
    const { stream } = await streamOf(
      delta({
        p: "",
        o: "add",
        c: 0,
        v: message("One\n\nTwo\n\n**Thr", "**One**\n\n**Two**\n\n**Thr"),
      })
    );
    assert.deepEqual(stream.partial(), {
      settled: "One\n\nTwo",
      text: "One\n\nTwo\n\n**Thr",
      complete: false,
    });
  });

  test("shows nothing early for exact replies", async () => {
    for (const raw of ['{"a":1}\n\n', "<tool>{}", "```js\nx\n```\n\n", "Sure.\n\n<tool>{"]) {
      const { stream } = await streamOf(delta({ p: "", o: "add", v: message(raw, raw) }));
      assert.equal(stream.partial(), null, raw);
    }
  });

  test("a long answer outlives the turn budget; silence fails it", async (t) => {
    t.mock.timers.enable({ apis: ["Date"] });
    const { stream, send, page } = await streamOf(
      delta({ p: "", o: "add", v: message("Start", "Start") })
    );
    let polls = 0;
    Object.assign(page, {
      url: () => "https://chatgpt.com/?temporary-chat=true",
      evaluate: async () => ({ count: 0, text: "", streaming: false, emptyNode: false }),
      waitForTimeout: async () => {
        polls += 1;
        t.mock.timers.tick(4_000);
        if (polls <= 20) {
          send(delta({ p: "/message/content/parts/0", o: "append", v: ` ${polls}` }));
        }
      },
    });
    const session = new PlaywrightChatGptWebBrowserSession(page);
    (session as unknown as { answerStream: unknown }).answerStream = stream;
    let seen = "";
    await assert.rejects(
      session.awaitRenderedAssistantText(10_000, (progress) => {
        seen = progress?.text ?? seen;
      }),
      /did not finish in time/
    );
    assert.match(seen, /^Start 1 .* 20$/);
    assert.ok(polls <= 25);
  });
});

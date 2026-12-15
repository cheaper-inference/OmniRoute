// @vitest-environment jsdom
import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { expect, it, vi, afterEach } from "vitest";
import { DEFAULT_PARAMS } from "@/app/(dashboard)/dashboard/playground/components/ParamSliders";
import { createChatThread, queueConfiguration } from "@/lib/playground/chatThread";
import { createLibrary, serializeLibrary, restoreLibrary } from "@/lib/playground/threadArchive";
import ChatTab from "@/app/(dashboard)/dashboard/playground/components/tabs/ChatTab";

vi.mock("@/lib/playground/types", () => ({ getModelPricing: () => null }));
const config = {
  endpoint: "chat.completions" as const,
  model: "cx/gpt-6.2",
  baseUrl: "http://localhost",
  params: DEFAULT_PARAMS,
  systemPrompt: "",
};
Element.prototype.scrollIntoView = () => {};
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it("keeps the composer usable on HTTP while a stream runs and explains unavailable steering", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(() => new Promise(() => {}))
  );
  render(<ChatTab configState={config} />);
  const field = screen.getByRole("textbox") as HTMLTextAreaElement;
  fireEvent.change(field, { target: { value: "First question" } });
  fireEvent.click(screen.getByText("Send"));
  await screen.findByText("Stop");
  expect(field.disabled).toBe(false);
  fireEvent.change(field, { target: { value: "اصلاح\nhttps://example.org" } });
  fireEvent.keyDown(field, { key: "Enter", isComposing: true });
  expect(field.value).toBe("اصلاح\nhttps://example.org");
  expect(screen.getByRole("button", { name: "Steer" }).hasAttribute("disabled")).toBe(true);
  expect(screen.getByText(/HTTP/)).toBeTruthy();
  expect(screen.getByText("Queue")).toBeTruthy();
});

const account = { name: "Work", connectionId: "choice", accountId: "epoch", available: true };
async function start() {
  const thread = createChatThread();
  let binding = "epoch";
  const calls: RequestInit[] = [];
  const streams: ReadableStreamDefaultController<Uint8Array>[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init: RequestInit) => {
      if (url.includes("queue-scope"))
        return Response.json({
          ownerId: "owner",
          provider: "codex",
          accounts: [{ ...account, accountId: binding }],
        });
      calls.push(init);
      return new Response(
        new ReadableStream<Uint8Array>({
          start(ctrl) {
            streams.push(ctrl);
            init.signal?.addEventListener("abort", () =>
              ctrl.error(new DOMException("Stopped", "AbortError"))
            );
          },
        })
      );
    })
  );
  const mounted = render(<ChatTab thread={thread} configState={config} />);
  fireEvent.click(screen.getByText("Choose account"));
  fireEvent.change(await screen.findByRole("combobox"), { target: { value: "choice" } });
  function submit(text: string, button = "Queue") {
    fireEvent.change(screen.getByRole("textbox"), { target: { value: text } });
    fireEvent.click(screen.getByRole("button", { name: button }));
  }
  submit("first", "Send");
  await waitFor(() => expect(streams).toHaveLength(1));
  const finish = (index: number) => {
    streams[index].enqueue(
      new TextEncoder().encode(
        'data: {"choices":[{"delta":{"content":"finished"}}]}\n\ndata: [DONE]\n\n'
      )
    );
    streams[index].close();
  };
  return {
    thread,
    calls,
    submit,
    finish,
    streams,
    mounted,
    replace: () => {
      binding = "replaced";
    },
  };
}
it("keeps queue, order, links, and one sender through a remount and compaction", async () => {
  const { thread, submit, mounted, finish, calls } = await start();
  submit("later");
  submit("نام پرونده\nhttps://example.org");
  fireEvent.click(screen.getAllByText("Move up")[1]);
  mounted.unmount();
  finish(0);
  await waitFor(() => expect(thread.getSnapshot().loading).toBe(false));
  expect(calls.length).toBe(1);
  render(<ChatTab thread={thread} configState={config} />);
  await waitFor(() => expect(calls.length).toBe(2));
  expect(JSON.parse(String(calls[1].body)).messages.at(-1).content).toBe(
    "نام پرونده\nhttps://example.org"
  );
  expect((calls[1].headers as Record<string, string>)["X-OmniRoute-Connection"]).toBe("choice");
  expect((calls[1].headers as Record<string, string>)["X-OmniRoute-Playground-Account"]).toBe(
    "epoch"
  );
  finish(1);
  await waitFor(() => expect(calls.length).toBe(3));
  expect(JSON.parse(String(calls[2].body)).messages.at(-1).content).toBe("later");
  finish(2);
  await waitFor(() => expect(thread.getSnapshot().queue).toHaveLength(0));
  expect(calls.length).toBe(3);
});
it("stops without losing the next message and resumes only on request", async () => {
  const { thread, submit, finish, calls } = await start();
  submit("after stop");
  fireEvent.click(screen.getByText("Stop"));
  await waitFor(() => expect(thread.getSnapshot().loading).toBe(false));
  expect(calls.length).toBe(1);
  fireEvent.click(screen.getByText("Continue queue"));
  await waitFor(() => expect(calls.length).toBe(2));
  finish(1);
  await waitFor(() => expect(thread.getSnapshot().queue).toHaveLength(0));
});
it("suspends after an owner change before dispatch", async () => {
  const { thread, calls, submit, finish, replace } = await start();
  submit("sensitive correction");
  replace();
  finish(0);
  await waitFor(() => expect(thread.getSnapshot().suspended).toBe(true));
  expect(calls.length).toBe(1);
  expect(thread.getSnapshot().queue[0].text).toBe("sensitive correction");
});
it("does not retry a dropped reply or release a later correction", async () => {
  const { thread, calls, submit, finish, streams } = await start();
  submit("first correction");
  submit("second correction");
  finish(0);
  await waitFor(() => expect(calls.length).toBe(2));
  streams[1].close();
  await waitFor(() => expect(thread.getSnapshot().queue[0].status).toBe("unknown"));
  expect(calls.length).toBe(2);
  expect((screen.getByText("Continue queue") as HTMLButtonElement).disabled).toBe(true);
});

it("holds a correction when the selected model changes before the boundary", async () => {
  const { thread, submit, finish, calls, mounted } = await start();
  submit("Keep this");
  mounted.rerender(<ChatTab thread={thread} configState={{ ...config, model: "cx/other" }} />);
  finish(0);
  await waitFor(() => expect(thread.getSnapshot().suspended).toBe(true));
  expect(thread.getSnapshot().queue[0].status).toBe("unsent");
  expect(calls.length).toBe(1);
});

it("saves an edit over a tab remount before resuming a suspended queue", async () => {
  const { thread, submit, finish, calls, mounted } = await start();
  submit("old");
  fireEvent.click(screen.getByText("Edit"));
  fireEvent.change(screen.getByRole("textbox", { name: "Follow-up 1" }), {
    target: { value: "updated" },
  });
  mounted.unmount();
  render(<ChatTab thread={thread} configState={config} />);
  expect((screen.getByRole("textbox", { name: "Follow-up 1" }) as HTMLTextAreaElement).value).toBe(
    "updated"
  );
  finish(0);
  await waitFor(() => expect(thread.getSnapshot().loading).toBe(false));
  expect((screen.getByText("Continue queue") as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(screen.getByText("Save"));
  fireEvent.click(screen.getByText("Continue queue"));
  await waitFor(() => expect(calls.length).toBe(2));
  expect(JSON.parse(String(calls[1].body)).messages.at(-1).content).toBe("updated");
  finish(1);
  await waitFor(() => expect(thread.getSnapshot().queue).toHaveLength(0));
});
it("keeps saved accounts bound when clearing and lets an ordinary chat unpin", () => {
  const selection = {
    ownerId: "one",
    accountId: "a",
    connectionId: "local",
    provider: "codex",
    profileId: "playground",
    projectId: "test",
    context: "v1",
  };
  for (const libraryBound of [true, false]) {
    const thread = createChatThread({
      selection,
      libraryBound,
      messages: [{ id: "first", role: "user", content: "Visible text" }],
    });
    const mounted = render(<ChatTab thread={thread} configState={config} />);
    fireEvent.click(screen.getByRole("button", { name: "Clear chat" }));
    expect(thread.getSnapshot().messages).toHaveLength(0);
    expect(thread.getSnapshot().selection).toEqual(libraryBound ? selection : undefined);
    mounted.unmount();
  }
});
it.each([false, true])(
  "restores and resumes an unchanged follow-up after reasoning metadata loads (thinking %s)",
  async (show) => {
    const selection = {
      ownerId: "owner",
      provider: "codex",
      accountId: "epoch",
      connectionId: "choice",
      projectId: "project",
      profileId: "playground",
      context: "initial",
    };
    const initial = {
      ...config,
      params: { ...config.params, thinking: show },
      reasoning: show ? { show, effortOptions: ["high"] } : undefined,
    };
    const library = createLibrary(initial, "Conversation", selection);
    const original = library.entries[0].thread;
    original.observeConfiguration(queueConfiguration(initial));
    original.enqueue("next turn", { ...selection, context: original.context() });
    const restored = restoreLibrary(serializeLibrary(library, config), config, selection)
      .entries[0];
    const calls: RequestInit[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string, init: RequestInit) => {
        if (url.includes("queue-scope"))
          return Response.json({ ownerId: "owner", provider: "codex", accounts: [account] });
        calls.push(init);
        return new Response('data: {"choices":[{"delta":{"content":"Done"}}]}\n\ndata: [DONE]\n\n');
      })
    );
    const component = render(
      <ChatTab
        thread={restored.thread}
        configState={{ ...restored.config, reasoning: { show: false, effortOptions: [] } }}
      />
    );
    component.rerender(
      <ChatTab
        thread={restored.thread}
        configState={{ ...restored.config, reasoning: { show, effortOptions: ["high"] } }}
      />
    );
    fireEvent.click(screen.getByText("Continue queue"));
    await waitFor(() => expect(calls).toHaveLength(1));
    expect(JSON.parse(String(calls[0].body)).messages.at(-1).content).toBe("next turn");
  }
);

it("pins a canonical provider after looking up a model using its short alias", async () => {
  const thread = createChatThread();
  const request = vi.fn(async () =>
    Response.json({ ownerId: "owner", provider: "github", accounts: [account] })
  );
  vi.stubGlobal("fetch", request);
  render(<ChatTab thread={thread} configState={{ ...config, model: "gh/example" }} />);
  fireEvent.click(screen.getByText("Choose account"));
  fireEvent.change(await screen.findByRole("combobox"), { target: { value: "choice" } });
  expect(thread.getSnapshot().selection).toMatchObject({
    provider: "github",
    connectionId: "choice",
    accountId: "epoch",
  });
  expect(request).toHaveBeenCalledOnce();
});

it("lets the user refresh account availability after a cooldown", async () => {
  const thread = createChatThread();
  let available = false;
  const request = vi.fn(async () =>
    Response.json({ ownerId: "owner", provider: "codex", accounts: [{ ...account, available }] })
  );
  vi.stubGlobal("fetch", request);
  render(<ChatTab thread={thread} configState={config} />);
  const choose = () => fireEvent.click(screen.getByRole("button", { name: "Choose account" }));
  choose();
  await screen.findByRole("alert");
  expect(thread.getSnapshot().selection).toBeUndefined();
  available = true;
  choose();
  fireEvent.change(await screen.findByRole("combobox"), { target: { value: "choice" } });
  expect(thread.getSnapshot().selection?.accountId).toBe("epoch");
  expect(request).toHaveBeenCalledTimes(2);
});

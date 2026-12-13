// @vitest-environment jsdom
import { useSyncExternalStore } from "react";
import {
  act,
  cleanup,
  fireEvent,
  render,
  renderHook,
  screen,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DEFAULT_PARAMS } from "@/app/(dashboard)/dashboard/playground/components/ParamSliders";
import ChatTab from "@/app/(dashboard)/dashboard/playground/components/tabs/ChatTab";
import FollowUpQueue from "@/app/(dashboard)/dashboard/playground/components/tabs/FollowUpQueue";
import { useFollowUps } from "@/app/(dashboard)/dashboard/playground/hooks/useFollowUps";
import { useChatLibrary } from "@/app/(dashboard)/dashboard/playground/hooks/useChatLibrary";
import { createChatThread, type ChatThread, type ChatMessage } from "@/lib/playground/chatThread";

vi.mock("@/lib/playground/types", () => ({ getModelPricing: () => null }));
const config = {
  endpoint: "chat.completions" as const,
  model: "cx/gpt-6.3-astra",
  baseUrl: "http://localhost",
  params: DEFAULT_PARAMS,
  systemPrompt: "",
};
const selection = {
  accountId: "epoch",
  connectionId: "choice",
  ownerId: "owner",
  provider: "codex",
  projectId: "project",
  profileId: "playground",
  context: "initial",
};
const accounts = () =>
  Response.json({
    ownerId: "owner",
    provider: "codex",
    accounts: [{ ...selection, name: "Work", available: true }],
  });
const prior: ChatMessage[] = [
  { id: "question", role: "user", content: "First" },
  { id: "answer", role: "assistant", content: "Previous answer" },
];
const text = "  لطفاً\nKeep this message  ";
function conversation() {
  return createChatThread({
    draft: text,
    selection,
    messages: prior,
    responseStatus: 200,
    responseDuration: 42,
  });
}
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
Element.prototype.scrollIntoView = () => {};

// Power sender contract v1. Exercise the real queue and composer with a
// separately shipped sender that may already have shown a placeholder.
function Preview({
  thread,
  recheck,
  infer,
}: {
  thread: ChatThread;
  recheck: (signal: AbortSignal) => Promise<boolean>;
  infer: () => void;
}) {
  const state = useSyncExternalStore(thread.subscribe, thread.getSnapshot);
  const actions = useFollowUps(thread, state, config, async (messages, controller) => {
    thread.update({
      pendingReply: "placeholder",
      messages: [...messages, { id: "placeholder", role: "assistant", content: "" }],
    });
    if (!(await recheck(controller.signal))) return "unsent";
    infer();
    return "unknown";
  });
  return (
    <>
      <button onClick={() => actions.regenerate(1)}>Regenerate</button>
      <FollowUpQueue state={state} thread={thread} actions={actions} />
    </>
  );
}

it.each(["stale revision", "rejected tier", "aborted preflight", "regeneration", "newer edit"])(
  "restores the editable composer and completed transcript for an unsent Power turn (%s)",
  async (scenario) => {
    const thread = conversation();
    const infer = vi.fn();
    vi.stubGlobal("fetch", vi.fn(accounts));
    const preview = Promise.withResolvers<boolean>();
    const recheck = vi.fn((signal: AbortSignal) => {
      signal.addEventListener("abort", () => preview.resolve(false));
      return preview.promise;
    });
    render(<Preview thread={thread} recheck={recheck} infer={infer} />);
    fireEvent.click(screen.getByText(scenario === "regeneration" ? "Regenerate" : "Send"));
    await waitFor(() => expect(recheck).toHaveBeenCalledOnce());
    if (scenario === "newer edit")
      fireEvent.change(screen.getByRole("textbox"), { target: { value: "Later text" } });
    if (scenario === "aborted preflight") fireEvent.click(screen.getByText("Stop"));
    else preview.resolve(false);
    await waitFor(() => expect(thread.getSnapshot().loading).toBe(false));
    expect(infer).not.toHaveBeenCalled();
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
      scenario === "newer edit" ? "Later text" : text
    );
    expect(thread.getSnapshot()).toMatchObject({
      messages: prior,
      pendingReply: undefined,
      responseStatus: 200,
      responseDuration: 42,
      suspended: true,
    });
  }
);

it("a stale queued Power turn remains editable and preserves the next file reference", async () => {
  vi.stubGlobal("fetch", vi.fn(accounts));
  const thread = conversation();
  const infer = vi.fn();
  const recheck = vi.fn(async () => false);
  render(<Preview thread={thread} recheck={recheck} infer={infer} />);
  const grant = crypto.randomUUID();
  act(() => {
    const scope = { ...selection, context: thread.context() };
    thread.enqueue(text, scope);
    thread.enqueue("Needs file", scope, [grant]);
  });
  await waitFor(() => expect(thread.getSnapshot().suspended).toBe(true));
  expect(recheck).toHaveBeenCalledOnce();
  expect(infer).not.toHaveBeenCalled();
  expect(thread.getSnapshot().queue).toMatchObject([
    { status: "unsent", text },
    { attachmentIds: [grant], status: "unsent" },
  ]);
  expect(thread.getSnapshot().messages).toEqual(prior);
  fireEvent.click(screen.getAllByText("Edit")[0]);
  expect((screen.getByLabelText("Follow-up 1") as HTMLTextAreaElement).value).toBe(text);
});

it("a file grant without verification pauses before inference and survives editing", async () => {
  const thread = conversation();
  const infer = vi.fn();
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => {
      if (url.includes("queue-scope")) return accounts();
      infer();
      return new Response();
    })
  );
  render(<ChatTab thread={thread} configState={config} />);
  const grant = crypto.randomUUID();
  act(() => {
    thread.enqueue(text, { ...selection, context: thread.context() }, [grant]);
  });
  await waitFor(() => expect(thread.getSnapshot().suspended).toBe(true));
  fireEvent.click(screen.getByText("Edit"));
  fireEvent.change(screen.getByLabelText("Follow-up 1"), { target: { value: "Updated" } });
  fireEvent.click(screen.getByText("Save"));
  expect(thread.getSnapshot().queue[0]).toMatchObject({
    status: "unsent",
    attachmentIds: [grant],
    text: "Updated",
  });
  expect(thread.getSnapshot().messages).toEqual(prior);
  expect(infer).not.toHaveBeenCalled();
});

it("an account change during preflight keeps queued text and skips inference", async () => {
  const thread = conversation();
  const pending = Promise.withResolvers<Response>();
  const network = vi.fn(() => pending.promise);
  vi.stubGlobal("fetch", network);
  render(<ChatTab thread={thread} configState={config} />);
  act(() => {
    thread.enqueue(text, { ...selection, context: thread.context() });
  });
  await waitFor(() => expect(network).toHaveBeenCalledOnce());
  act(() => thread.update({ selection: { ...selection, accountId: "new" } }));
  pending.resolve(accounts());
  await waitFor(() => expect(thread.getSnapshot().suspended).toBe(true));
  expect(network).toHaveBeenCalledOnce();
  expect(thread.getSnapshot().messages).toEqual(prior);
  expect(thread.getSnapshot().queue[0]).toMatchObject({ text, status: "unsent" });
});

it("supplies only the active pinned account to the preview and clears it on unpin", async () => {
  const { result } = renderHook(() => useChatLibrary(config));
  const thread = result.current.active.thread;
  act(() => thread.update({ selection }));
  expect(result.current.active.config).toMatchObject({
    chatConnectionId: "choice",
    chatAccountId: "epoch",
  });
  act(() => thread.update({ selection: undefined }));
  expect(result.current.active.config).not.toHaveProperty("chatAccountId");
  expect(result.current.active.config).not.toHaveProperty("chatConnectionId");
});

it("a post-send disconnect suspends an unknown turn without restoring a retry", async () => {
  const thread = conversation();
  const infer = vi.fn(async () => {
    throw Error("socket closed");
  });
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => (url.includes("queue-scope") ? accounts() : infer()))
  );
  render(<ChatTab thread={thread} configState={config} />);
  fireEvent.click(screen.getByText("Send"));
  await waitFor(() => expect(thread.getSnapshot().loading).toBe(false));
  expect(infer).toHaveBeenCalledOnce();
  expect(thread.getSnapshot().draft).toBe("");
  expect(thread.getSnapshot().suspended).toBe(true);
  expect(thread.getSnapshot().messages.at(-1)).toMatchObject({
    delivery: "unknown",
    content: text,
  });
});

it("does not overwrite a newer edit that was deliberately cleared during preflight", async () => {
  const thread = conversation();
  const preview = Promise.withResolvers<boolean>();
  const recheck = vi.fn(() => preview.promise);
  vi.stubGlobal("fetch", vi.fn(accounts));
  render(<Preview thread={thread} recheck={recheck} infer={vi.fn()} />);
  fireEvent.click(screen.getByText("Send"));
  await waitFor(() => expect(recheck).toHaveBeenCalledOnce());
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "Discard this draft" } });
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "" } });
  preview.resolve(false);
  await waitFor(() => expect(thread.getSnapshot().loading).toBe(false));
  expect(thread.getSnapshot().draft).toBe("");
  expect(thread.getSnapshot().messages).toEqual(prior);
});

it("keeps the queued text and a newer edit if a Power revision changes during admission", async () => {
  const thread = conversation();
  const current = {
    ...config,
    power: {
      model: config.model,
      live: true,
      efforts: ["max"],
      defaultEffort: null,
      speeds: ["default"],
      configured: null,
      ceiling: null,
      effective: null,
      reserve: 0,
      inputLimit: null,
      policyTier: null,
      policyEffort: null,
      plan: null,
      revision: "first",
    },
  };
  const pending = Promise.withResolvers<Response>();
  const requests = vi.fn(() => pending.promise);
  vi.stubGlobal("fetch", requests);
  const view = render(<ChatTab thread={thread} configState={current} />);
  act(() => {
    thread.enqueue("My follow-up", { ...selection, context: thread.context() });
  });
  await waitFor(() => expect(requests).toHaveBeenCalledOnce());
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "New draft" } });
  const updated = { ...current, power: { ...current.power, revision: "second" } };
  view.rerender(<ChatTab thread={thread} configState={updated} />);
  pending.resolve(accounts());
  await waitFor(() => expect(thread.getSnapshot().loading).toBe(false));
  expect(requests).toHaveBeenCalledOnce();
  expect(thread.getSnapshot()).toMatchObject({
    draft: "New draft",
    messages: prior,
    suspended: true,
    queue: [{ text: "My follow-up", status: "unsent" }],
  });
  fireEvent.click(screen.getByText("Edit"));
  expect((screen.getByLabelText("Follow-up 1") as HTMLTextAreaElement).value).toBe("My follow-up");
});

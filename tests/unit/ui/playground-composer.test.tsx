// @vitest-environment jsdom
import { render, screen, fireEvent, waitFor, cleanup, act } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ChatTab from "@/app/(dashboard)/dashboard/playground/components/tabs/ChatTab";
import MarkdownMessage from "@/app/(dashboard)/dashboard/playground/components/MarkdownMessage";
import StudioTopBar from "@/app/(dashboard)/dashboard/playground/components/StudioTopBar";
import { DEFAULT_PARAMS } from "@/app/(dashboard)/dashboard/playground/components/ParamSliders";
import { SegmentedTabs } from "@/shared/components/SegmentedControl";
import { createChatThread, type ChatMessage } from "@/lib/playground/chatThread";
import { readerFor, scrollStrip, searchMessages } from "@/lib/playground/chatReader";
import { suggestedAction, webLink } from "@/lib/playground/composer";

vi.mock("@/lib/playground/types", () => ({ getModelPricing: () => null }));
const config = {
  endpoint: "chat.completions" as const,
  model: "cx/gpt-6.2",
  baseUrl: "http://localhost",
  params: DEFAULT_PARAMS,
  systemPrompt: "",
};
const input = () => screen.getByRole("textbox") as HTMLTextAreaElement;
const messages: ChatMessage[] = [
  { id: "question", role: "user", content: "فهرست فایل‌ها", delivery: "applied" },
  { id: "answer", role: "assistant", content: "- [ ] Review the remaining files" },
];
afterEach(() => {
  cleanup();
  window.getSelection()?.removeAllRanges();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("keeps the active match and browser selection during streaming, paging and remount", () => {
  vi.useFakeTimers();
  const older: ChatMessage[] = Array.from({ length: 140 }, (_, i) => ({
    id: "id" + i,
    role: "user",
    content: i % 12 === 0 ? "مرور متن " + i : "text " + i,
  }));
  const thread = createChatThread({ messages: [...older, ...messages], draft: "return to me" });
  const other = createChatThread({ draft: "another draft" });
  const mounted = render(<ChatTab thread={thread} configState={config} />);
  fireEvent.click(screen.getByRole("button", { name: "Find in chat" }));
  const field = screen.getByRole("searchbox");
  fireEvent.change(field, { target: { value: "مرور" } });
  expect(screen.getByText(/Searching/)).toBeTruthy();
  act(() => {
    vi.runAllTimers();
  });
  expect(screen.getByText("1 of 12 messages")).toBeTruthy();
  fireEvent.keyDown(field, { key: "Enter" });
  const selected = screen.getByText("مرور متن 12");
  const range = document.createRange();
  range.selectNodeContents(selected);
  window.getSelection()?.removeAllRanges();
  window.getSelection()?.addRange(range);
  act(() =>
    thread.update({
      loading: true,
      messages: [...older, ...messages.slice(0, 1), { ...messages[1], content: "streaming مرور" }],
    })
  );
  act(() => {
    vi.runAllTimers();
  });
  expect(screen.getByText("2 of 13 messages")).toBeTruthy();
  expect(window.getSelection()?.toString()).toBe("مرور متن 12");
  act(() =>
    thread.update({
      messages: [
        { id: "previous", role: "user", content: "مرور قبلی" },
        ...thread.getSnapshot().messages,
      ],
    })
  );
  act(() => {
    vi.runAllTimers();
  });
  expect(screen.getByText("3 of 14 messages")).toBeTruthy();
  expect(screen.getByText("streaming مرور")).toBeTruthy();
  mounted.rerender(<ChatTab thread={other} configState={config} />);
  expect(input().value).toBe("another draft");
  expect(screen.queryByRole("searchbox")).toBeNull();
  mounted.rerender(<ChatTab thread={thread} configState={config} />);
  expect(input().value).toBe("return to me");
  act(() => {
    vi.runAllTimers();
  });
  expect(screen.getByText("3 of 14 messages")).toBeTruthy();
  const search = screen.getByRole("searchbox");
  fireEvent.change(search, { target: { value: "absent" } });
  expect(screen.queryByText("No matching messages")).toBeNull();
  act(() => {
    vi.runAllTimers();
  });
  expect(screen.getByText("No matching messages")).toBeTruthy();
  fireEvent.keyDown(search, { key: "Escape" });
  expect(document.activeElement).toBe(screen.getByRole("button", { name: "Find in chat" }));
});

it("never rescans settled rows on each chunk or mutates another thread", () => {
  vi.useFakeTimers();
  let reads = 0;
  const thread = createChatThread({
    messages: [
      {
        id: "row",
        role: "user",
        get content() {
          reads++;
          return "found";
        },
      },
      ...messages,
    ],
  });
  const store = readerFor(thread, thread.getSnapshot().id);
  store.update({ query: "found", open: true });
  const stop = searchMessages(thread, store);
  vi.runAllTimers();
  const from = reads;
  for (let i = 0; i < 100; i++)
    thread.update({
      messages: [
        ...thread.getSnapshot().messages.slice(0, -1),
        { ...messages[1], content: "found " + i },
      ],
    });
  expect(reads).toBe(from);
  expect(store.getSnapshot().matches).toEqual(["row", "answer"]);
  stop?.();
});

it("holds the manual scroll position and offers a keyboard-accessible jump", () => {
  const thread = createChatThread({ messages });
  render(<ChatTab thread={thread} configState={config} />);
  const el = screen.getByRole("region", { name: "Chat history" });
  Object.defineProperties(el, { scrollHeight: { value: 900 }, clientHeight: { value: 300 } });
  el.scrollTop = 50;
  fireEvent.scroll(el);
  act(() =>
    thread.update({ messages: [...messages, { id: "more", role: "assistant", content: "next" }] })
  );
  expect(el.scrollTop).toBe(50);
  fireEvent.click(screen.getByRole("button", { name: "Jump to latest" }));
  expect(el.scrollTop).toBe(900);
});

it("escapes URL replacement with one undo and respects fenced code and IME", () => {
  const text = "name [A] متن";
  const thread = createChatThread({ draft: text });
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  render(<ChatTab thread={thread} configState={config} />);
  input().setSelectionRange(0, 8);
  fireEvent.paste(input(), { clipboardData: { getData: () => "https://example.org/a(b)" } });
  expect(input().value).toBe("[name \\[A\\]](https://example.org/a%28b%29) متن");
  fireEvent.keyDown(input(), { key: "z", ctrlKey: true });
  expect(input().value).toBe(text);
  fireEvent.compositionStart(input());
  fireEvent.keyDown(input(), { key: "Enter" });
  fireEvent.compositionEnd(input());
  expect(fetch).not.toHaveBeenCalled();
  for (const invalid of ["data:x", "https://a:b@example.org", "http://invalid url"])
    expect(webLink(text, 0, 1, invalid)).toBeUndefined();
  for (const code of ["```ts\nabc", "~~~\nabc", "`abc", "    abc"])
    expect(webLink(code, code.length - 2, code.length, "https://example.org")).toBeUndefined();
});

it("keeps suggestions local, editable and scoped to a confirmed latest turn", () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  const thread = createChatThread({ messages });
  render(<ChatTab thread={thread} configState={config} />);
  fireEvent.click(screen.getByText("Writing options"));
  fireEvent.click(screen.getByText("Check spelling"));
  expect(input().getAttribute("spellcheck")).toBe("true");
  const label = "Suggested next message · local";
  expect(screen.queryByText(label)).toBeNull();
  fireEvent.click(screen.getByText("Suggest a local follow-up for open tasks"));
  expect(screen.getByText(label)).toBeTruthy();
  fireEvent.keyDown(input(), { key: "Tab" });
  expect(input().value).toContain("Review the remaining files");
  expect(fetch).not.toHaveBeenCalled();
  fireEvent.change(input(), { target: { value: "typed" } });
  act(() =>
    thread.update({
      messages: [
        ...messages,
        { id: "next", role: "user", delivery: "applied", content: "next" },
        { ...messages[1], id: "late" },
      ],
    })
  );
  expect(input().value).toBe("typed");
  expect(suggestedAction(thread.getSnapshot())).toBeUndefined();
  expect(screen.queryByText(label)).toBeNull();
});

it("renders math beside prices and keeps rendered links, ordered lists and checks on copy", async () => {
  const { container } = render(
    <MarkdownMessage
      content={
        "$5/month and $10/month. Then $x^2 + y$.\n\n3. [Docs](https://example.org)\n4. [x] Done\n\n`$z^2$`"
      }
    />
  );
  await waitFor(() => expect(container.querySelectorAll("math")).toHaveLength(1));
  expect(container.textContent).toContain("$5/month and $10/month");
  const list = container.querySelector("ol")!;
  const range = document.createRange();
  range.selectNodeContents(list);
  window.getSelection()?.removeAllRanges();
  window.getSelection()?.addRange(range);
  const clipboard = new Map();
  fireEvent.copy(list, {
    clipboardData: { setData: (kind: string, text: string) => clipboard.set(kind, text) },
  });
  expect(clipboard.get("text/html")).toContain('href="https://example.org"');
  expect(clipboard.get("text/plain")).toContain("3. Docs (https://example.org/)");
  expect(clipboard.get("text/plain")).toContain("4. [x] Done");
});

it("preserves the rendered table as a reply streams", () => {
  const table = "| Setting | Value |\n| --- | --- |\n| Effort | High |";
  const { container, rerender } = render(<MarkdownMessage content={table} />);
  const original = container.querySelector("table");
  expect(original).toBeTruthy();
  rerender(<MarkdownMessage content={table + "\n\nNext paragraph."} />);
  expect(container.querySelector("table")).toBe(original);
  expect(container.textContent).toContain("Next paragraph.");
});

it("routes wheel movement only while the strip can move and ignores modified scroll", () => {
  const strip = document.createElement("div");
  Object.defineProperties(strip, { scrollWidth: { value: 260 }, clientWidth: { value: 100 } });
  function wheel(deltaY: number, ctrlKey = false) {
    const event = new WheelEvent("wheel", { deltaY, ctrlKey, cancelable: true });
    scrollStrip(strip, event);
    return event.defaultPrevented;
  }
  expect(wheel(-1)).toBe(false);
  expect(wheel(50)).toBe(true);
  expect(strip.scrollLeft).toBe(50);
  expect(wheel(40, true)).toBe(false);
  expect(wheel(180)).toBe(true);
  expect(wheel(30)).toBe(false);
});

it("numbered tab shortcuts are opt-in and leave editors alone", () => {
  const change = vi.fn();
  render(
    <SegmentedTabs value="chat" onChange={change}>
      <StudioTopBar
        metrics={{ ttftMs: 0, totalMs: 0, tokensIn: 0, tokensOut: 0, tps: 0, costUsd: 0 }}
      />
      <textarea />
    </SegmentedTabs>
  );
  const keys = { altKey: true, code: "Digit2", key: "2" };
  fireEvent.keyDown(window, keys);
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Numbered tab shortcuts" }));
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "alt" } });
  fireEvent.keyDown(input(), keys);
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(window, keys);
  expect(change).toHaveBeenCalledWith("compare");
});

it.each([
  "    label",
  "\tlabel",
  "  \tlabel",
  "~~~\n~~~js\nlabel",
  "~~~~\n~~~\nlabel",
  "~~~\n~~~label",
])("keeps pasted URLs literal in code %j", (text) => {
  const start = text.startsWith("~") ? text.indexOf("label") : 0;
  expect(webLink(text, start, text.length, "https://example.org")).toBeUndefined();
});
it("allows a link after a longer closing fence with trailing whitespace", () => {
  const text = "~~~md\nexample\n~~~~  \nlabel";
  expect(webLink(text, text.indexOf("label"), text.length, "https://example.org")).toBe(
    "[label](https://example.org/)"
  );
});

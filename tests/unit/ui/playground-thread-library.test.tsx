// @vitest-environment jsdom
import React from "react";
import { it, expect, afterEach, vi } from "vitest";
import { act, render, renderHook, screen, fireEvent, cleanup } from "@testing-library/react";
import { DEFAULT_PARAMS } from "@/app/(dashboard)/dashboard/playground/components/ParamSliders";
import ThreadLibrary from "@/app/(dashboard)/dashboard/playground/components/ThreadLibrary";
import { useChatLibrary } from "@/app/(dashboard)/dashboard/playground/hooks/useChatLibrary";

const config = {
  endpoint: "chat.completions" as const,
  model: "cx/gpt-6.2",
  baseUrl: "http://localhost",
  params: DEFAULT_PARAMS,
  systemPrompt: "",
};
function Harness() {
  const host = useChatLibrary(config);
  const current = host.active.thread;
  const snapshot = React.useSyncExternalStore(current.subscribe, current.getSnapshot);
  return (
    <>
      <ThreadLibrary host={host} />
      <textarea
        aria-label="Draft"
        value={snapshot.draft}
        onChange={(e) => current.update({ draft: e.target.value })}
      />
    </>
  );
}
afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});
it("keeps independent drafts when changing chats without opting into storage", async () => {
  vi.stubGlobal("fetch", vi.fn());
  render(<Harness />);
  fireEvent.change(screen.getByLabelText("Draft"), { target: { value: "working text" } });
  fireEvent.click(screen.getByText("Chats"));
  fireEvent.click(await screen.findByText("New chat"));
  expect((screen.getByLabelText("Draft") as HTMLTextAreaElement).value).toBe("");
  fireEvent.click(screen.getByText("Chats"));
  fireEvent.click(await screen.findByText("Chat 1"));
  expect((screen.getByLabelText("Draft") as HTMLTextAreaElement).value).toBe("working text");
  expect(localStorage.length).toBe(0);
  expect(fetch).not.toHaveBeenCalled();
});
it("keeps distinct projects with the same name and recovers an archived chat", async () => {
  render(<Harness />);
  fireEvent.click(screen.getByText("Chats"));
  fireEvent.change(await screen.findByLabelText("Project name"), {
    target: { value: "Playground" },
  });
  fireEvent.click(screen.getByText("Create project"));
  fireEvent.change(screen.getByLabelText("Draft"), { target: { value: "Second draft" } });
  fireEvent.click(screen.getByText("Chats"));
  fireEvent.click(await screen.findByText("Collapse all"));
  expect(screen.queryByText("Chat 1")).toBeNull();
  const groups = screen.getAllByRole("button", { name: /Playground/ });
  expect(groups).toHaveLength(2);
  fireEvent.click(groups[1]);
  fireEvent.click(screen.getByText("Archive"));
  fireEvent.click(screen.getByText("Restore"));
  fireEvent.click(screen.getByText("Chat 2"));
  expect((screen.getByLabelText("Draft") as HTMLTextAreaElement).value).toBe("Second draft");
});

it("offers an earlier Playground excerpt for a new Claude session and keeps fork histories separate", async () => {
  const { result } = renderHook(() => useChatLibrary(config));
  const parent = result.current.active.thread;
  const messages = [
    { id: "a", role: "user" as const, content: "شروع" },
    { id: "b", role: "assistant" as const, content: "Earlier reply" },
    { id: "c", role: "user" as const, content: "Excluded later request" },
  ];
  act(() => parent.update({ messages, draft: "Parent draft" }));
  render(<ThreadLibrary host={result.current} />);
  fireEvent.click(screen.getByText("Chats"));
  const through = (await screen.findByLabelText("Include messages through")) as HTMLSelectElement;
  act(() =>
    parent.update({
      messages: [...messages, { id: "d", role: "assistant", content: "Arrived during review" }],
    })
  );
  expect(through.value).toBe("c");
  fireEvent.change(through, { target: { value: "b" } });
  fireEvent.click(screen.getByText("Review an excerpt for Claude Code"));
  expect(screen.getByText(/new Claude Code session/)).toBeTruthy();
  expect(screen.getByText("Earlier reply")).toBeTruthy();
  expect(screen.queryByText("Excluded later request")).toBeNull();
  fireEvent.click(screen.getByText("Fork chat"));
  const child = result.current.active.thread;
  expect(child).not.toBe(parent);
  expect(child.getSnapshot().messages.map((m) => m.content)).toEqual(["شروع", "Earlier reply"]);
  act(() => child.update({ draft: "Child draft" }));
  expect(parent.getSnapshot().draft).toBe("Parent draft");
  expect(parent.getSnapshot().messages.at(-1)?.content).toBe("Arrived during review");
});

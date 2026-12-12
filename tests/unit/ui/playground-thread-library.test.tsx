// @vitest-environment jsdom
import React from "react";
import { it, expect, afterEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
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

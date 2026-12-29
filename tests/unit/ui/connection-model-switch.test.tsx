import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ConnectionTestModelField from "@/shared/components/ConnectionTestModelField";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([200, 503])(
  "ignores a late catalog response (%i) after switching connections",
  async (status) => {
    let finish!: (response: Response) => void;
    const previous = new Promise<Response>((resolve) => {
      finish = resolve;
    });
    const signals: AbortSignal[] = [];
    vi.stubGlobal("fetch", async (url: string, init: { signal: AbortSignal }) => {
      const old = url.includes("/previous/");
      if (old) signals.push(init.signal);
      if (url.endsWith("/test-message")) return Response.json({ modelId: old ? "old" : "current" });
      if (old) return previous;
      return Response.json({ models: [{ id: 12, name: "Invalid" }, { id: "current" }] });
    });
    const onChange = vi.fn();
    const field = (connectionId: string) => (
      <ConnectionTestModelField connectionId={connectionId} onChange={onChange} />
    );
    const { rerender } = render(field("previous"));
    rerender(field("next"));
    await screen.findByText("current");
    expect(signals).toHaveLength(2);
    expect(signals.every((signal) => signal.aborted)).toBe(true);
    await act(async () => {
      finish(Response.json({ models: [{ id: "old" }], degraded: true }, { status }));
    });
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.queryByTestId("discovery-degraded-notice")).toBeNull();
    fireEvent.click(screen.getByText("current"));
    expect(screen.getByRole("option", { name: "current" })).toBeTruthy();
    expect(screen.queryByRole("option", { name: "Invalid" })).toBeNull();
    expect(screen.queryByRole("option", { name: "old" })).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  }
);

it("keeps an empty catalog usable when both responses omit optional values", async () => {
  vi.stubGlobal("fetch", async () => Response.json({}));
  const onChange = vi.fn();
  render(<ConnectionTestModelField connectionId="empty" onChange={onChange} />);
  const trigger = await screen.findByText("Choose a model");
  fireEvent.click(trigger);
  expect(screen.getAllByRole("option")).toHaveLength(1);
  expect(onChange).not.toHaveBeenCalled();
});

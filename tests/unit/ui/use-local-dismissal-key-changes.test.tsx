import { act, cleanup, render, renderHook } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it } from "vitest";

import { useLocalDismissal } from "@/shared/hooks/useLocalDismissal";

const first = "dismissal-first";
const second = "dismissal-second";

afterEach(() => {
  cleanup();
  localStorage.removeItem(first);
  localStorage.removeItem(second);
});

it("ignores storage events for the previous key after a notice changes", () => {
  localStorage.setItem(first, "1");
  const { result, rerender } = renderHook((key: string) => useLocalDismissal(key), {
    initialProps: first,
  });
  expect(result.current.dismissed).toBe(true);
  rerender(second);
  expect(result.current.dismissed).toBe(false);

  localStorage.setItem(second, "1");
  act(() => {
    window.dispatchEvent(new StorageEvent("storage", { key: first }));
  });
  expect(result.current.dismissed).toBe(false);
  act(() => {
    window.dispatchEvent(new StorageEvent("storage", { key: second }));
  });
  expect(result.current.dismissed).toBe(true);
});

it("renders a notice on the server and applies the saved dismissal after hydration", () => {
  function Notice() {
    return useLocalDismissal(first).dismissed ? null : <p>Update available</p>;
  }
  localStorage.setItem(first, "1");
  const container = document.body.appendChild(document.createElement("div"));
  container.innerHTML = renderToString(<Notice />);
  expect(container.textContent).toBe("Update available");
  render(<Notice />, { container, hydrate: true });
  expect(container.childElementCount).toBe(0);
});

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useSelectWindow } from "@/shared/components/useSelectWindow";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function List() {
  const { ref, indexes, offsets, onScroll } = useSelectWindow(200, 0);
  return (
    <div ref={ref} role="listbox" onScroll={onScroll}>
      {indexes.map((index) => (
        <div key={index} data-option-index={index} style={{ top: offsets[index] }}>
          Row {index}
        </div>
      ))}
    </div>
  );
}

it("keeps the scroll anchor stable when overscan rows resize and ignores collapsed measurements", () => {
  type Measurement = { target: Element; borderBoxSize: { blockSize: number }[] };
  let notify!: (entries: Measurement[]) => void;
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(callback: typeof notify) {
        notify = callback;
      }
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    }
  );
  render(<List />);
  const list = screen.getByRole("listbox");
  const top = (index: number) => parseFloat(screen.getByText("Row " + index).style.top);
  const height = top(1) - top(0);
  const start = 40 * height + 5;
  fireEvent.scroll(list, { target: { scrollTop: start } });
  expect(screen.getByText("Row 0")).toBeDefined();
  expect(screen.queryByText("Row 10")).toBeNull();
  const measure = (index: number, blockSize: number) => ({
    target: screen.getByText("Row " + index),
    borderBoxSize: [{ blockSize }],
  });
  act(() => notify([measure(39, height + 20), measure(41, height + 10)]));
  expect(list.scrollTop).toBe(start + 20);
  expect(top(40) - list.scrollTop).toBe(-5);
  expect(top(42)).toBe(42 * height + 30);
  act(() => notify([measure(39, 0), measure(41, height + 10)]));
  expect(list.scrollTop).toBe(start + 20);
  expect(top(40) - list.scrollTop).toBe(-5);
});

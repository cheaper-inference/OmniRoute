import { act, cleanup, fireEvent, render, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useVirtualList } from "@/app/(dashboard)/dashboard/tools/traffic-inspector/hooks/useVirtualList";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function List({ items }: { items: string[] }) {
  const { containerRef, virtualItems, totalHeight } = useVirtualList(items, 96);
  return (
    <div ref={containerRef} data-height={totalHeight}>
      {virtualItems.map(({ index, item, top }) => (
        <div key={index} style={{ top }}>
          {item}
        </div>
      ))}
    </div>
  );
}

it("moves the rendered window on scroll while keeping absolute offsets and clears an emptied list", () => {
  const items = Array.from({ length: 1000 }, (_, i) => "row-" + i);
  const view = render(<List items={items} />);
  const list = view.container.firstElementChild!;
  expect(list.getAttribute("data-height")).toBe("48000");
  expect(list.firstElementChild?.textContent).toBe("row-0");
  fireEvent.scroll(list, { target: { scrollTop: 481 } });
  expect(list.firstElementChild?.textContent).toBe("row-5");
  expect(list.lastElementChild?.textContent).toBe("row-17");
  expect(view.getByText("row-10").style.top).toBe("480px");
  view.rerender(<List items={[]} />);
  expect(list.childElementCount).toBe(0);
  expect(list.getAttribute("data-height")).toBe("0");
});

it("uses positive measurements and disconnects replaced, detached and remaining observers", () => {
  type Measure = (entries: { contentRect: { height: number } }[]) => void;
  const observers: Observer[] = [];
  class Observer {
    observe = vi.fn();
    disconnect = vi.fn();
    constructor(readonly measure: Measure) {
      observers.push(this);
    }
  }
  vi.stubGlobal("ResizeObserver", Observer);
  const { result, unmount } = renderHook(() => useVirtualList(["a", "b", "c"], 200));
  const row = document.createElement("div");
  const attach = result.current.rowRef(0);
  attach(row);
  expect(observers[0].observe).toHaveBeenCalledWith(row);
  act(() => observers[0].measure([{ contentRect: { height: 80 } }]));
  expect(result.current.totalHeight).toBe(176);
  expect(result.current.virtualItems[1]).toEqual({ index: 1, item: "b", top: 80, height: 48 });
  act(() =>
    observers[0].measure([{ contentRect: { height: 80 } }, { contentRect: { height: 0 } }])
  );
  expect(result.current.virtualItems[0].height).toBe(80);

  attach(document.createElement("div"));
  expect(observers[0].disconnect).toHaveBeenCalledOnce();
  attach(null);
  expect(observers[1].disconnect).toHaveBeenCalledOnce();
  result.current.rowRef(1)(row);
  unmount();
  expect(observers[1].disconnect).toHaveBeenCalledOnce();
  expect(observers[2].disconnect).toHaveBeenCalledOnce();
});

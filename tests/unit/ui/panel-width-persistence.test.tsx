import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useResizablePanels } from "@/app/(dashboard)/dashboard/tools/traffic-inspector/hooks/useResizablePanels";

const key = "inspector.listWidth";

function Panel() {
  const [{ listWidth, collapsed }, { startDrag, toggleCollapse }] = useResizablePanels();
  return (
    <button
      aria-expanded={!collapsed}
      style={{ width: listWidth }}
      onMouseDown={startDrag}
      onClick={toggleCollapse}
    >
      Resize
    </button>
  );
}

afterEach(() => {
  cleanup();
  localStorage.removeItem(key);
});

it.each([
  ["invalid", 360],
  ["10", 280],
  ["900", 720],
  ["475", 475],
] as const)(
  "restores and normalizes a saved width of %s without saving the collapsed rail",
  (value, width) => {
    localStorage.setItem(key, value);
    const panel = render(<Panel />).getByRole("button");
    expect(panel.style.width).toBe(width + "px");
    fireEvent.click(panel);
    expect(panel.style.width).toBe("48px");
    expect(localStorage.getItem(key)).toBe(String(width));
    fireEvent.click(panel);
    expect(panel.style.width).toBe(width + "px");
  }
);

it.each([false, true])(
  "drags from the displayed width and stops tracking on release (collapsed %s)",
  (collapsed) => {
    const view = render(<Panel />);
    const panel = view.getByRole("button");
    if (collapsed) fireEvent.click(panel);
    const listeners = vi.spyOn(window, "addEventListener");
    try {
      fireEvent.mouseDown(panel, { clientX: 100 });
      expect(document.body.style.cursor).toBe("col-resize");
      fireEvent.mouseMove(window, { clientX: 0 });
      expect(panel.style.width).toBe("280px");
      fireEvent.mouseMove(window, { clientX: 1000 });
      expect(panel.style.width).toBe("720px");
      fireEvent.mouseMove(window, { clientX: 400 });
      fireEvent.mouseUp(window);
      expect(document.body.style.cursor).toBe("");
      expect(document.body.style.userSelect).toBe("");
      fireEvent.mouseMove(window, { clientX: 800 });
      const width = collapsed ? "348px" : "660px";
      expect(panel.style.width).toBe(width);
      expect(panel.getAttribute("aria-expanded")).toBe("true");
      view.unmount();
      expect(render(<Panel />).getByRole("button").style.width).toBe(width);
    } finally {
      for (const [type, listener] of listeners.mock.calls) {
        if (type === "mousemove" || type === "mouseup") window.removeEventListener(type, listener);
      }
      listeners.mockRestore();
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }
  }
);

// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import ConnectionRow, {
  type ConnectionRowProps,
} from "@/app/(dashboard)/dashboard/providers/[id]/components/ConnectionRow";

// The row select box is a bare kit Checkbox, which the kit renders as a <label>. A
// shift-click on it extends the page's text selection across the rows first, and
// Chromium then skips activating the label, so the box never toggles and the range
// is never selected. The box has to keep shift-mousedown from extending the selection.

const noop = () => {};

function buildProps(overrides: Partial<ConnectionRowProps> = {}): ConnectionRowProps {
  return {
    connection: { id: "conn-1", isActive: true, priority: 1 },
    isOAuth: false,
    isFirst: false,
    isLast: false,
    onMoveUp: noop,
    onMoveDown: noop,
    onToggleActive: noop,
    onToggleRateLimit: noop,
    onRetest: noop,
    onEdit: noop,
    onDelete: noop,
    ...overrides,
  } as ConnectionRowProps;
}

const roots: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

function render(node: React.ReactElement) {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  act(() => root.render(node));
  roots.push({ root, el });
  return el;
}

function mouseDown(target: Element, shiftKey: boolean) {
  const event = new MouseEvent("mousedown", { bubbles: true, cancelable: true, shiftKey });
  act(() => {
    target.dispatchEvent(event);
  });
  return event;
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  for (const { root, el } of roots.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
});

describe("ConnectionRow select box", () => {
  it("keeps a shift-mousedown on the box from extending the text selection", () => {
    const el = render(<ConnectionRow {...buildProps({ onToggleSelect: vi.fn() })} />);
    const box = el.querySelector(".ci-checkbox__box");
    expect(box).not.toBeNull();
    expect(mouseDown(box!, true).defaultPrevented).toBe(true);
    expect(mouseDown(box!, false).defaultPrevented).toBe(false);
  });

  it("reports the shift key when the box is shift-clicked", () => {
    const onToggleSelect = vi.fn();
    const el = render(<ConnectionRow {...buildProps({ onToggleSelect })} />);
    const box = el.querySelector(".ci-checkbox__box")!;
    mouseDown(box, true);
    act(() => {
      box.dispatchEvent(
        new MouseEvent("click", { bubbles: true, cancelable: true, shiftKey: true })
      );
    });
    expect(onToggleSelect).toHaveBeenCalledWith({ checked: true, shiftKey: true });
  });
});

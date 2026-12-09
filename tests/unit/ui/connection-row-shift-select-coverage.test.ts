import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { JSDOM } from "jsdom";
import { NextIntlClientProvider } from "next-intl";
import { createElement } from "react";
import ConnectionRow, {
  type ConnectionRowProps,
} from "@/app/(dashboard)/dashboard/providers/[id]/components/ConnectionRow";
import en from "@/i18n/messages/en.json" with { type: "json" };

// Node-runner twin of tests/unit/ui/connection-row-shift-select.test.tsx: the kit draws the
// row select box as a <label>, so a shift-click must not extend the text selection (Chromium
// then skips activating the label) and must still report the shift key for range selection.

test.beforeEach(() => {
  const { window } = new JSDOM();
  Object.assign(globalThis, { window, document: window.document });
});

test.afterEach(() => {
  cleanup();
  window.close();
  Reflect.deleteProperty(globalThis, "document");
  Reflect.deleteProperty(globalThis, "window");
});

const noop = () => {};

function renderRow(t: TestContext) {
  const onToggleSelect = t.mock.fn((_action: { checked: boolean; shiftKey: boolean }) => {});
  const props = {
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
    onToggleSelect,
  } as unknown as ConnectionRowProps;
  const view = render(
    createElement(
      NextIntlClientProvider,
      { locale: "en", timeZone: "UTC", messages: en },
      createElement(ConnectionRow, props)
    )
  );
  const box = view.container.querySelector(".ci-checkbox__box");
  assert.ok(box, "the row renders its select box");
  return { box, onToggleSelect };
}

test("a shift-mousedown on the row box keeps the text selection where it is", (t) => {
  const { box } = renderRow(t);
  // fireEvent returns false when a handler called preventDefault.
  assert.equal(fireEvent.mouseDown(box, { shiftKey: true }), false);
  assert.equal(fireEvent.mouseDown(box, { shiftKey: false }), true);
});

test("a shift-click on the row box reports the shift key", (t) => {
  const { box, onToggleSelect } = renderRow(t);
  fireEvent.mouseDown(box, { shiftKey: true });
  fireEvent.click(box, { shiftKey: true });
  assert.equal(onToggleSelect.mock.callCount(), 1);
  assert.deepEqual(onToggleSelect.mock.calls[0].arguments[0], { checked: true, shiftKey: true });
});

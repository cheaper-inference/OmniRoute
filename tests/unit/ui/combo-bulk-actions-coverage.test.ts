import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { act, cleanup, fireEvent, render, renderHook } from "@testing-library/react";
import { JSDOM } from "jsdom";
import { NextIntlClientProvider } from "next-intl";
import { createElement, type PropsWithChildren } from "react";
import ComboClientPresets from "@/app/(dashboard)/dashboard/combos/ComboClientPresets";
import { useComboBulkActions } from "@/app/(dashboard)/dashboard/combos/useComboBulkActions";
import en from "@/i18n/messages/en.json" with { type: "json" };
import { useNotificationStore } from "@/store/notificationStore";

const { addNotification, clearAll } = useNotificationStore.getState();

test.beforeEach(() => {
  const { window } = new JSDOM();
  Object.assign(globalThis, { window, document: window.document });
  useNotificationStore.setState({
    addNotification: (notification) => addNotification({ ...notification, duration: 0 }),
  });
});

test.afterEach(() => {
  cleanup();
  clearAll();
  useNotificationStore.setState({ addNotification });
  window.close();
  Reflect.deleteProperty(globalThis, "document");
  Reflect.deleteProperty(globalThis, "window");
});

function Translations({ children }: PropsWithChildren) {
  return createElement(
    NextIntlClientProvider,
    { locale: "en", timeZone: "UTC", messages: { combos: en.combos } },
    children
  );
}

const child = { id: "child/one", name: "Child" };
const parent = { id: "parent", name: "Parent" };
const blocked = { id: "blocked", name: "Blocked" };

function renderBulk(t: TestContext, confirmed = true) {
  const confirmDelete = t.mock.fn(async (_count: number) => confirmed);
  const refresh = t.mock.fn(async () => {});
  const { result } = renderHook(
    () => useComboBulkActions([child, parent, blocked], confirmDelete, refresh),
    { wrapper: Translations }
  );
  return { result, confirmDelete, refresh };
}

function lastNotification() {
  return useNotificationStore.getState().notifications.at(-1);
}

test("bulk actions wait for confirmation and preserve the selection when canceled", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({}));
  const { result, confirmDelete, refresh } = renderBulk(t, false);

  await act(() => result.current.run({ kind: "delete" }));
  assert.equal(confirmDelete.mock.callCount(), 0);

  act(() => result.current.toggleAll());
  assert.equal(result.current.count, 3);
  act(() => result.current.toggle(parent.id));
  assert.deepEqual([...result.current.selection], [child.id, blocked.id]);

  await act(() => result.current.run({ kind: "delete" }));
  assert.deepEqual(
    confirmDelete.mock.calls.map(({ arguments: args }) => args),
    [[2]]
  );
  assert.equal(fetchMock.mock.callCount(), 0);
  assert.equal(refresh.mock.callCount(), 0);
  assert.equal(result.current.count, 2);
  assert.equal(result.current.busy, null);

  act(() => result.current.clear());
  assert.equal(result.current.count, 0);
  act(() => result.current.toggleAll());
  act(() => result.current.toggleAll());
  assert.equal(result.current.count, 0);
});

test("bulk deletion retries references after progress and stops when the rest stay blocked", async (t) => {
  let parentDeleted = false;
  const fetchMock = t.mock.method(globalThis, "fetch", async (url: string, init?: RequestInit) => {
    assert.equal(init?.method, "DELETE");
    if (url.includes("/parent?")) parentDeleted = true;
    if (url.includes("/blocked?") || (url.includes("/child%2Fone?") && !parentDeleted)) {
      return Response.json(
        { error: { code: "COMBO_009", message: "Still referenced" } },
        { status: 409 }
      );
    }
    return Response.json({ success: true });
  });
  const { result, refresh } = renderBulk(t);
  act(() => result.current.toggleAll());

  await act(() => result.current.run({ kind: "delete" }));

  assert.deepEqual(
    fetchMock.mock.calls.map(({ arguments: [url] }) => url),
    ["child%2Fone", "parent", "blocked", "child%2Fone", "blocked", "blocked"].map(
      (id) => `/api/combos/${id}?preserveReferences=true`
    )
  );
  assert.deepEqual([...result.current.selection], [blocked.id]);
  assert.equal(refresh.mock.callCount(), 1);
  assert.equal(lastNotification()?.type, "warning");
  assert.match(
    lastNotification()?.message ?? "",
    /2 deleted.*1 failed.*Blocked.*Still referenced/s
  );
});

test("bulk strategy updates retain HTTP and network failures for retry", async (t) => {
  const fetchMock = t.mock.method(globalThis, "fetch", async (url: string) => {
    if (url.endsWith("/parent")) return new Response("Bad gateway", { status: 502 });
    if (url.endsWith("/blocked")) throw new TypeError("Network error");
    return Response.json({ success: true });
  });
  const { result, refresh } = renderBulk(t);
  act(() => result.current.toggleAll());

  await act(() => result.current.run({ kind: "strategy", strategy: "round-robin" }));

  assert.deepEqual(
    fetchMock.mock.calls.map(({ arguments: args }) => args),
    ["child%2Fone", "parent", "blocked"].map((id) => [
      `/api/combos/${id}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ strategy: "round-robin" }),
      },
    ])
  );
  assert.deepEqual([...result.current.selection], [parent.id, blocked.id]);
  assert.equal(refresh.mock.callCount(), 1);
  assert.equal(lastNotification()?.type, "warning");
  assert.match(lastNotification()?.message ?? "", /1 updated.*2 failed.*Parent.*Blocked/s);

  fetchMock.mock.mockImplementation(async () => Response.json({ success: true }));
  await act(() => result.current.run({ kind: "strategy", strategy: "round-robin" }));
  assert.equal(result.current.count, 0);
  assert.equal(lastNotification()?.type, "success");
});

test("client presets report partial failure, HTTP errors and skipped-only retries", async (t) => {
  const refresh = t.mock.fn(async () => {});
  const fetchMock = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ created: ["opus"], skipped: [], failed: ["sonnet"] })
  );
  const { getByRole } = render(createElement(ComboClientPresets, { onApplied: refresh }), {
    wrapper: Translations,
  });
  const apply = (label: string) =>
    act(async () => {
      fireEvent.click(getByRole("button", { name: label }));
    });

  await apply("Claude Default");
  assert.deepEqual(fetchMock.mock.calls[0]?.arguments, [
    "/api/combos/presets",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ preset: "claude" }),
    },
  ]);
  assert.equal(refresh.mock.callCount(), 1);
  assert.equal(lastNotification()?.type, "warning");
  assert.match(lastNotification()?.message ?? "", /1 created.*1 failed.*sonnet/s);

  fetchMock.mock.mockImplementation(async () => new Response(null, { status: 500 }));
  await apply("Cursor Default");
  assert.equal(lastNotification()?.type, "error");
  assert.equal(lastNotification()?.message, en.combos.clientPresetFailed);

  fetchMock.mock.mockImplementation(async () =>
    Response.json({ created: [], skipped: ["opus"], failed: [] })
  );
  await apply("Claude Default");
  assert.equal(refresh.mock.callCount(), 1);
  assert.equal(lastNotification()?.type, "success");
  assert.match(lastNotification()?.message ?? "", /0 created.*1 skipped/i);
});
